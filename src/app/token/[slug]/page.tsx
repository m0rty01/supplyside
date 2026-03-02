import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getRegistryEntry, ALL_SLUGS } from '@/lib/token-registry';
import { getCoinData, getCoinHistory } from '@/lib/api/coingecko';
import { buildTokenFromMarket } from '@/lib/token-builder';
import { formatSupply, formatUSD, riskLevelColor, riskLevelLabel, rolling30DayPressure, rolling90DayPressure } from '@/lib/supply-utils';
import { RiskScoreCard } from '@/components/cards/RiskScoreCard';
import { SupplyTimeline } from '@/components/charts/SupplyTimeline';
import { UnlockCalendar } from '@/components/charts/UnlockCalendar';
import { UnlockTable } from '@/components/tables/UnlockTable';
import { PriceOverlayChart } from '@/components/charts/PriceOverlayChart';
import { Calendar, TrendingDown, AlertTriangle, Database, ChevronLeft } from 'lucide-react';

export const dynamicParams = true; // Allow rendering of tokens not in static params

export async function generateStaticParams() {
    // Pre-build the top 5 tokens to keep build stable and fast
    // All other tokens will be rendered dynamically on first request
    return ALL_SLUGS.slice(0, 5).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
    const { slug } = await (params as any);
    const entry = getRegistryEntry(slug);
    if (!entry) return { title: 'Token Not Found — SupplySide' };

    return {
        title: `${entry.name} (${entry.ticker}) Supply Risk — SupplySide`,
        description: `Dilution risk, upcoming unlocks, emissions, and vesting schedule for ${entry.name}.`,
    };
}

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
    return (
        <section className="rounded-2xl border border-[#22263a] overflow-hidden" style={{ backgroundColor: '#111318' }}>
            <div className="px-6 py-4 border-b border-[#22263a] flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-[#1a1d27] flex items-center justify-center text-slate-400">
                    {icon}
                </div>
                <h2 className="text-sm font-semibold text-slate-200">{title}</h2>
            </div>
            <div className="p-6">{children}</div>
        </section>
    );
}

function MetricPill({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
    return (
        <div className={`rounded-xl px-4 py-3 border ${highlight ? 'border-amber-500/20 bg-amber-500/5' : 'border-[#22263a] bg-[#0a0b0f]'}`}>
            <p className="text-xs text-slate-500 mb-1">{label}</p>
            <p className={`text-sm font-semibold font-mono ${highlight ? 'text-amber-400' : 'text-slate-200'}`}>{value}</p>
        </div>
    );
}

export default async function TokenPage({ params }: { params: { slug: string } }) {
    const { slug } = await (params as any);
    const entry = getRegistryEntry(slug);
    if (!entry) notFound();

    // Fetch live market data
    const cgData = await getCoinData(entry.cgId);
    if (!cgData) notFound();

    const token = buildTokenFromMarket(cgData);
    if (!token) notFound();

    // Fetch price history (for the PriceOverlayChart)
    // We don't block the whole page on this if possible, but for a Server Component we await it here
    const history = await getCoinHistory(entry.cgId).catch(() => null);
    if (history && history.prices) {
        token.historicalPriceData = history.prices.map(([ts, price]) => ({
            date: new Date(ts).toISOString().split('T')[0],
            price
        }));
    }

    const riskColor = riskLevelColor(token.dilutionRiskScore);
    const riskLabel = riskLevelLabel(token.dilutionRiskScore);
    const p30 = rolling30DayPressure(token);
    const p90 = rolling90DayPressure(token);

    // Total upcoming unlocks (12 months)
    const now = new Date();
    const future12 = new Date(now); future12.setMonth(future12.getMonth() + 12);
    const upcoming12mo = token.unlockEvents.filter(ev => new Date(ev.date) >= now && new Date(ev.date) <= future12);
    const upcoming12moTokens = upcoming12mo.reduce((a, ev) => a + ev.amount, 0);
    const upcoming12moUSD = upcoming12mo.reduce((a, ev) => a + ev.usdValue, 0) || (upcoming12moTokens * token.currentPrice);

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
                <Link href="/screener" className="hover:text-slate-300 flex items-center gap-1 transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                    Screener
                </Link>
                <span>/</span>
                <span className="text-slate-300">{token.name}</span>
            </div>

            {/* Token Header */}
            <div className="flex flex-wrap items-start gap-6 mb-8">
                <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0"
                    style={{ backgroundColor: `${token.logoColor}20`, border: `1px solid ${token.logoColor}30` }}
                >
                    <span style={{ color: token.logoColor }}>{token.ticker.slice(0, 2)}</span>
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                        <h1 className="text-2xl font-bold text-white">{token.name}</h1>
                        <span className="px-2.5 py-1 rounded-lg text-xs font-mono text-slate-400 border border-[#22263a] bg-[#1a1d27]">{token.ticker}</span>
                        <span
                            className="px-2.5 py-1 rounded-lg text-xs font-semibold border"
                            style={{ color: riskColor, backgroundColor: `${riskColor}15`, borderColor: `${riskColor}30` }}
                        >
                            {riskLabel} Risk
                        </span>
                        {token.dataConfidence !== 'high' && (
                            <span className="px-2.5 py-1 rounded-lg text-xs text-amber-500 bg-amber-500/10 border border-amber-500/20 flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3" /> Data: {token.dataConfidence}
                            </span>
                        )}
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">{token.description}</p>
                </div>

                <div className="text-right flex-shrink-0">
                    <p className="text-2xl font-bold font-mono text-white">{formatUSD(token.currentPrice)}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Last updated: {token.lastUpdated}</p>
                </div>
            </div>

            {/* Alert: next major unlock */}
            {token.nextMajorUnlock && (
                <div className="mb-6 rounded-xl border border-orange-500/20 bg-orange-500/5 px-5 py-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <AlertTriangle className="w-5 h-5 text-orange-400 flex-shrink-0" />
                        <div>
                            <p className="text-sm font-semibold text-orange-300">Next Major Unlock</p>
                            <p className="text-xs text-slate-400 mt-0.5">
                                {token.nextMajorUnlock.date} · {formatSupply(token.nextMajorUnlock.amount)} tokens · {token.nextMajorUnlock.pctOfCirculating.toFixed(2)}% of circulating
                                <span className="ml-2 px-1.5 py-0.5 rounded bg-[#1a1d27] text-slate-400 capitalize">{token.nextMajorUnlock.source}</span>
                            </p>
                        </div>
                    </div>
                    <p className="text-xs text-slate-500">Upcoming supply expansion detected.</p>
                </div>
            )}

            {/* Key metrics row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                <MetricPill label="Market Cap" value={formatUSD(token.marketCap)} />
                <MetricPill label="FDV" value={formatUSD(token.fdv)} />
                <MetricPill label="Daily Volume" value={formatUSD(token.dailyVolume)} />
                <MetricPill label="30d Unlock Pressure" value={`${p30.toFixed(2)}%`} highlight={p30 > 1} />
                <MetricPill label="90d Unlock Pressure" value={`${p90.toFixed(2)}%`} highlight={p90 > 3} />
                <MetricPill label="Unlocks (12mo Tokens)" value={formatSupply(upcoming12moTokens)} />
                <MetricPill label="Unlocks (12mo USD)" value={formatUSD(upcoming12moUSD)} highlight={upcoming12moUSD > token.marketCap * 0.1} />
                <MetricPill
                    label="Annual Inflation"
                    value={`${token.emissions.reduce((a, e) => a + e.annualInflationPct, 0).toFixed(1)}%`}
                    highlight={token.emissions.reduce((a, e) => a + e.annualInflationPct, 0) > 5}
                />
            </div>

            {/* Main content grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Risk + Emissions */}
                <div className="space-y-6">
                    <RiskScoreCard token={token} />

                    {/* Emissions */}
                    <Section title="Emissions & Inflation" icon={<TrendingDown className="w-4 h-4" />}>
                        {token.emissions.length === 0 ? (
                            <div className="space-y-4">
                                <p className="text-slate-500 text-sm">No curated ongoing emissions data.</p>
                                <div className="pt-3 border-t border-[#22263a]">
                                    <div className="flex justify-between">
                                        <span className="text-xs text-slate-500">Supply Delta (1yr)</span>
                                        <span className="text-xs font-mono font-semibold text-orange-400">
                                            {token.riskBreakdown.forwardSupplyGrowth.value.toFixed(1)}%
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {token.emissions.map((em, i) => (
                                    <div key={i}>
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-sm text-slate-300">{em.label}</span>
                                            <span className="text-xs font-mono text-orange-400">{em.annualInflationPct.toFixed(1)}% / yr</span>
                                        </div>
                                        <div className="h-1.5 rounded-full bg-[#1a1d27]">
                                            <div className="h-1.5 rounded-full bg-orange-500/50" style={{ width: `${Math.min(100, em.annualInflationPct * 4)}%` }} />
                                        </div>
                                        <p className="text-xs text-slate-600 mt-1">{formatSupply(em.annualTokens)} tokens/year</p>
                                    </div>
                                ))}
                                <div className="pt-3 border-t border-[#22263a]">
                                    <div className="flex justify-between">
                                        <span className="text-xs text-slate-500">Total Annual Inflation</span>
                                        <span className="text-xs font-mono font-semibold text-orange-400">
                                            {token.emissions.reduce((a, e) => a + e.annualInflationPct, 0).toFixed(1)}%
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </Section>

                    {/* Data provenance */}
                    <Section title="Data Source" icon={<Database className="w-4 h-4" />}>
                        <div className="space-y-2 text-xs text-slate-500">
                            <div className="flex justify-between">
                                <span>Data confidence</span>
                                <span className={`font-medium ${token.dataConfidence === 'high' ? 'text-teal-400' : token.dataConfidence === 'medium' ? 'text-amber-400' : 'text-orange-400'}`}>
                                    {token.dataConfidence}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span>Last updated</span>
                                <span className="text-slate-400">{token.lastUpdated}</span>
                            </div>
                            <p className="pt-2 text-slate-600 leading-relaxed">
                                {token.isFullyCurated
                                    ? "Full source: hand-researched from project docs, airdrop rules, and on-chain vesting contracts."
                                    : "Estimated source: Market data via CoinGecko. Unlock schedule estimated from reported circulating/max supply ratio."}
                            </p>
                        </div>
                    </Section>
                </div>

                {/* Right: Charts */}
                <div className="lg:col-span-2 space-y-6">
                    <Section title="Supply Expansion Timeline" icon={<TrendingDown className="w-4 h-4" />}>
                        <SupplyTimeline token={token} />
                    </Section>

                    <Section title="Unlock Calendar" icon={<Calendar className="w-4 h-4" />}>
                        <UnlockCalendar token={token} />
                        <div className="mt-6 pt-4 border-t border-[#22263a]">
                            <UnlockTable token={token} />
                        </div>
                    </Section>

                    <Section title="Historical Precedent" icon={<TrendingDown className="w-4 h-4" />}>
                        <PriceOverlayChart token={token} />
                    </Section>
                </div>
            </div>
        </div>
    );
}
