import Link from 'next/link';
import { TOKEN_REGISTRY } from '@/lib/token-registry';
import { getTopCoins } from '@/lib/api/coingecko';
import { buildTokenFromMarket } from '@/lib/token-builder';
import type { Token } from '@/types/token';
import { ALL_TOKENS } from '@/lib/tokens';
import { formatUSD, formatSupply, riskLevelColor, riskLevelLabel, rolling30DayPressure } from '@/lib/supply-utils';
import { TrendingDown, AlertTriangle, BarChart2, Shield, Zap, Eye } from 'lucide-react';

function RiskBadge({ score }: { score: number }) {
    const color = riskLevelColor(score);
    const label = riskLevelLabel(score);
    return (
        <span
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-semibold"
            style={{ color, backgroundColor: `${color}15` }}
        >
            {score} — {label}
        </span>
    );
}

function HowItWorksCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
    return (
        <div className="rounded-2xl border border-[#22263a] p-6" style={{ backgroundColor: '#111318' }}>
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/15 flex items-center justify-center text-amber-500 mb-4">
                {icon}
            </div>
            <h3 className="text-sm font-semibold text-white mb-2">{title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
        </div>
    );
}

export default async function HomePage() {
    // Fetch live market data for top coins to compute real stats
    // We fetch up to 250 to cover our full registry if possible
    const cgData = await getTopCoins(250).catch(() => []);
    const tokens = cgData
        .map(buildTokenFromMarket)
        .filter(Boolean) as Token[];

    // Fallback if API fails
    const displayTokens = tokens.length > 0 ? tokens : ALL_TOKENS;

    const topRisk = [...displayTokens]
        .sort((a, b) => b.dilutionRiskScore - a.dilutionRiskScore)
        .slice(0, 3);

    const extremeCount = displayTokens.filter((t) => t.dilutionRiskScore >= 75).length;

    // Upcoming unlocks (45 days)
    const now = new Date();
    const cutoff = new Date(now);
    cutoff.setDate(cutoff.getDate() + 45);

    const tokensWithUnlocks = displayTokens.filter((t: Token) =>
        t.unlockEvents.some((ev: any) => {
            const d = new Date(ev.date);
            return d >= now && d <= cutoff;
        })
    );

    return (
        <div>
            {/* Hero */}
            <section className="relative overflow-hidden border-b border-[#22263a]">
                {/* Ambient glow */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(245,158,11,0.08) 0%, transparent 70%)',
                    }}
                />

                <div className="max-w-7xl mx-auto px-4 py-24 relative">
                    {/* Tag */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-400 text-xs font-medium mb-8">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                        Supply Risk Intelligence — Feb 2026
                    </div>

                    <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6 max-w-4xl">
                        Price lies.
                        <br />
                        <span className="text-gradient">Supply doesn&apos;t.</span>
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl mb-10 leading-relaxed">
                        SupplySide exposes the token unlocks, vesting cliffs, and emissions schedules that will hit the market before price has a chance to react.
                        Not predictions. Not signals. Supply reality.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <Link
                            href="/screener"
                            className="px-6 py-3.5 rounded-xl bg-amber-500 text-black font-bold text-sm hover:bg-amber-400 transition-all hover:scale-[1.02] active:scale-[0.99]"
                        >
                            Open Screener →
                        </Link>
                        <Link
                            href="/token/tia"
                            className="px-6 py-3.5 rounded-xl border border-[#22263a] text-slate-300 font-medium text-sm hover:bg-[#111318] transition-all"
                        >
                            See a Token Analysis
                        </Link>
                    </div>

                    {/* Stats row */}
                    <div className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-[#22263a]">
                        <div>
                            <p className="text-2xl font-bold text-white">{TOKEN_REGISTRY.length}</p>
                            <p className="text-xs text-slate-500 mt-0.5">Assets Tracked</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-red-400">{extremeCount}</p>
                            <p className="text-xs text-slate-500 mt-0.5">Extreme Risk Right Now</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-orange-400">{tokensWithUnlocks.length}</p>
                            <p className="text-xs text-slate-500 mt-0.5">Assets Unlocking in 45 Days</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-amber-400">24 mo</p>
                            <p className="text-xs text-slate-500 mt-0.5">Forward Window</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Supply Reality Check — top 3 risk */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-xl font-bold text-white mb-1">Supply Reality Check</h2>
                        <p className="text-sm text-slate-400">Highest dilution risk assets right now</p>
                    </div>
                    <Link
                        href="/screener"
                        className="text-xs text-amber-400 hover:text-amber-300 border border-amber-500/20 px-3 py-1.5 rounded-lg hover:bg-amber-500/5 transition-all"
                    >
                        View all {ALL_TOKENS.length} →
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {topRisk.map((token) => {
                        const p30 = rolling30DayPressure(token);
                        const riskColor = riskLevelColor(token.dilutionRiskScore);
                        return (
                            <Link
                                href={`/token/${token.slug}`}
                                key={token.slug}
                                className="group rounded-2xl border border-[#22263a] p-5 hover:border-[#334155] transition-all hover:bg-[#111318] block"
                                style={{ backgroundColor: '#0f1115' }}
                            >
                                {/* Header */}
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold"
                                            style={{ backgroundColor: `${token.logoColor}18`, color: token.logoColor, border: `1px solid ${token.logoColor}28` }}
                                        >
                                            {token.ticker.slice(0, 2)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-white text-sm">{token.name}</p>
                                            <p className="text-xs text-slate-500 font-mono">{token.ticker}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold" style={{ color: riskColor }}>
                                            {token.dilutionRiskScore}
                                        </p>
                                        <p className="text-xs text-slate-500">/100</p>
                                    </div>
                                </div>

                                {/* Risk badge */}
                                <RiskBadge score={token.dilutionRiskScore} />

                                {/* Key stats */}
                                <div className="mt-4 space-y-2">
                                    {/* Next unlock */}
                                    {token.nextMajorUnlock && (
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-slate-500">Next major unlock</span>
                                            <span className="text-orange-400 font-mono">{token.nextMajorUnlock.date}</span>
                                        </div>
                                    )}
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-slate-500">30d unlock pressure</span>
                                        <span className={`font-mono ${p30 > 0.5 ? 'text-orange-400' : 'text-slate-400'}`}>
                                            {p30.toFixed(2)}%
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-slate-500">Annual inflation</span>
                                        <span className={`font-mono ${token.emissions.reduce((a: number, e: any) => a + e.annualInflationPct, 0) > 5 ? 'text-orange-400' : 'text-slate-400'}`}>
                                            {token.emissions.reduce((a: number, e: any) => a + e.annualInflationPct, 0).toFixed(1)}%
                                        </span>
                                    </div>
                                </div>

                                {/* Risk driver */}
                                <div className="mt-4 pt-4 border-t border-[#22263a]">
                                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                                        {token.riskBreakdown.forwardSupplyGrowth.score >= 20
                                            ? token.riskBreakdown.forwardSupplyGrowth.explanation
                                            : token.riskBreakdown.unlockConcentration.explanation}
                                    </p>
                                </div>

                                <div className="mt-3 flex items-center gap-1 text-xs text-amber-500/60 group-hover:text-amber-400 transition-colors">
                                    <Eye className="w-3 h-3" />
                                    <span>View full analysis</span>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* Upcoming Unlocks Alert */}
            {tokensWithUnlocks.length > 0 && (
                <section className="max-w-7xl mx-auto px-4 pb-12">
                    <div className="rounded-2xl border border-orange-500/15 bg-orange-500/5 p-6">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
                                <AlertTriangle className="w-4 h-4 text-orange-400" />
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-white">Imminent Unlocks — Next 45 Days</h3>
                                <p className="text-xs text-slate-400 mt-0.5">{tokensWithUnlocks.length} assets with scheduled unlock events</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {tokensWithUnlocks.map((token: Token) => {
                                const nowDate = new Date();
                                const cutoffDate = new Date(nowDate);
                                cutoffDate.setDate(cutoffDate.getDate() + 45);
                                const nextUnlock = token.unlockEvents
                                    .filter((ev: any) => new Date(ev.date) >= nowDate && new Date(ev.date) <= cutoffDate)
                                    .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];
                                if (!nextUnlock) return null;
                                return (
                                    <Link
                                        href={`/token/${token.slug}`}
                                        key={token.slug}
                                        className="flex items-center gap-3 rounded-xl border border-[#22263a] px-4 py-3 bg-[#0a0b0f] hover:bg-[#111318] hover:border-orange-500/20 transition-all group"
                                    >
                                        <div
                                            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                                            style={{ backgroundColor: `${token.logoColor}18`, color: token.logoColor }}
                                        >
                                            {token.ticker.slice(0, 2)}
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-200">{token.ticker}</p>
                                            <p className="text-xs text-orange-400 font-mono">{nextUnlock.date}</p>
                                        </div>
                                        <div className="text-right ml-2">
                                            <p className="text-xs font-mono text-slate-400">
                                                {((nextUnlock.amount / token.circulatingSupply) * 100).toFixed(1)}%
                                            </p>
                                            <p className="text-xs text-slate-600 capitalize">{nextUnlock.source}</p>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* How it works */}
            <section className="border-t border-[#22263a]" style={{ backgroundColor: '#0a0b0f' }}>
                <div className="max-w-7xl mx-auto px-4 py-16">
                    <h2 className="text-xl font-bold text-white mb-2">How SupplySide Works</h2>
                    <p className="text-sm text-slate-400 mb-10 max-w-xl">
                        A transparent, deterministic approach to measuring supply-side risk. No black boxes. No AI alpha. Just math and data.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <HowItWorksCard
                            icon={<TrendingDown className="w-5 h-5" />}
                            title="Forward Supply Growth"
                            desc="How much of the current circulating supply enters the market in the next 12 months from unlocks and emissions?"
                        />
                        <HowItWorksCard
                            icon={<Zap className="w-5 h-5" />}
                            title="Unlock Concentration"
                            desc="Is supply entering gradually or in concentrated cliff events? A single event releasing 20% of supply is categorically different from 1%."
                        />
                        <HowItWorksCard
                            icon={<BarChart2 className="w-5 h-5" />}
                            title="Emissions Velocity"
                            desc="Annual token issuance measured against daily trading volume. High inflation relative to volume predicts chronic sell pressure."
                        />
                        <HowItWorksCard
                            icon={<Shield className="w-5 h-5" />}
                            title="Historical Absorption"
                            desc="Did the market absorb past unlocks? Average 30-day drawdown following previous unlock events is the most honest predictor available."
                        />
                    </div>

                    <div className="mt-10 rounded-2xl border border-[#22263a] p-6" style={{ backgroundColor: '#111318' }}>
                        <p className="text-sm text-slate-400 max-w-3xl leading-relaxed">
                            <span className="text-white font-semibold">This tool does not say buy or sell.</span>{' '}
                            It says: here is the supply reality you are stepping into. If the tool ever makes you feel comfortable without justification, it has failed.
                            Its job is not to scare people. Its job is to remove ignorance as an excuse.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
