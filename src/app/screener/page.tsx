'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import type { Token } from '@/types/token';
import { formatUSD, riskLevelColor, riskLevelLabel, rolling30DayPressure } from '@/lib/supply-utils';
import { Filter, ArrowUpDown, ExternalLink, TrendingDown, Search, RefreshCw, Layers, CheckCircle2 } from 'lucide-react';

type SortKey = 'score' | 'name' | 'unlock30' | 'marketCap';
type Sector = 'All' | 'L1' | 'L2' | 'DeFi' | 'Infra' | 'AI' | 'Meme' | 'GameFi' | 'Other';

const PAGE_SIZE = 50;

function RiskBadge({ score }: { score: number }) {
    const color = riskLevelColor(score);
    const label = riskLevelLabel(score);
    return (
        <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border"
            style={{ color, backgroundColor: `${color}15`, borderColor: `${color}30` }}
        >
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
            {label}
        </span>
    );
}

function FreshnessBadge({ source, fetchedAt }: { source: 'live' | 'static'; fetchedAt: string }) {
    const age = Math.floor((Date.now() - new Date(fetchedAt).getTime()) / 1000);
    const label = age < 60 ? 'just now' : `${Math.floor(age / 60)}m ago`;
    return (
        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs border ${source === 'live'
                ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25'
                : 'text-slate-400 bg-slate-500/10 border-slate-500/25'
            }`}>
            {source === 'live' ? (
                <><RefreshCw className="w-3 h-3" />Live · {label}</>
            ) : (
                <><Layers className="w-3 h-3" />Static data</>
            )}
        </div>
    );
}

export default function ScreenerPage() {
    const [tokens, setTokens] = useState<Token[]>([]);
    const [source, setSource] = useState<'live' | 'static'>('static');
    const [fetchedAt, setFetchedAt] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [minScore, setMinScore] = useState(0);
    const [maxScore, setMaxScore] = useState(100);
    const [searchQuery, setSearchQuery] = useState('');
    const [sectorFilter, setSectorFilter] = useState<Sector>('All');
    const [sortKey, setSortKey] = useState<SortKey>('score');
    const [sortAsc, setSortAsc] = useState(false);
    const [page, setPage] = useState(1);
    const [curatedOnly, setCuratedOnly] = useState(false);

    useEffect(() => {
        async function fetchTokens() {
            try {
                setLoading(true);
                setError(null);
                const res = await fetch('/api/tokens');
                if (!res.ok) throw new Error(`Status ${res.status}`);
                const data = await res.json();
                setTokens(data.tokens);
                setSource(data.source);
                setFetchedAt(data.fetchedAt);
            } catch (e) {
                setError('Could not fetch live data — showing static data.');
                // Import static fallback
                const mod = await import('@/lib/tokens');
                setTokens(mod.ALL_TOKENS);
                setSource('static');
                setFetchedAt(new Date().toISOString());
            } finally {
                setLoading(false);
            }
        }
        fetchTokens();
    }, []);

    const filtered = useMemo(() => {
        let list = tokens.filter((t) => {
            const matchesScore = t.dilutionRiskScore >= minScore && t.dilutionRiskScore <= maxScore;
            const matchesSearch =
                !searchQuery ||
                t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                t.ticker.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesSector = sectorFilter === 'All' || t.sector === sectorFilter;
            const matchesCurated = !curatedOnly || t.isFullyCurated;
            return matchesScore && matchesSearch && matchesSector && matchesCurated;
        });

        list.sort((a, b) => {
            let diff = 0;
            if (sortKey === 'score') diff = a.dilutionRiskScore - b.dilutionRiskScore;
            else if (sortKey === 'name') diff = a.name.localeCompare(b.name);
            else if (sortKey === 'unlock30') diff = rolling30DayPressure(a) - rolling30DayPressure(b);
            else if (sortKey === 'marketCap') diff = a.marketCap - b.marketCap;
            return sortAsc ? diff : -diff;
        });

        return list;
    }, [tokens, minScore, maxScore, searchQuery, sectorFilter, sortKey, sortAsc, curatedOnly]);

    const paginated = filtered.slice(0, page * PAGE_SIZE);
    const hasMore = paginated.length < filtered.length;

    const handleSort = (key: SortKey) => {
        if (sortKey === key) setSortAsc(!sortAsc);
        else { setSortKey(key); setSortAsc(false); }
        setPage(1);
    };

    const SECTORS: Sector[] = ['All', 'L1', 'L2', 'DeFi', 'Infra', 'AI', 'Meme', 'GameFi', 'Other'];

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8 flex items-start justify-between gap-4 flex-wrap">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-2">Supply Risk Screener</h1>
                    <p className="text-slate-400 text-sm max-w-2xl">
                        {loading ? 'Loading live market data…' : `${tokens.length} assets tracked. Ranked by dilution risk. No buy/sell signals — just supply reality.`}
                    </p>
                </div>
                {fetchedAt && <FreshnessBadge source={source} fetchedAt={fetchedAt} />}
            </div>

            {error && (
                <div className="mb-4 px-4 py-3 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-400 text-sm">
                    {error}
                </div>
            )}

            {/* Filters */}
            <div className="rounded-2xl border border-[#22263a] p-5 mb-6" style={{ backgroundColor: '#111318' }}>
                <div className="flex flex-wrap gap-5 items-end mb-5">
                    {/* Search */}
                    <div className="flex-1 min-w-44">
                        <label className="text-xs text-slate-500 uppercase tracking-wider block mb-2">Search</label>
                        <div className="relative">
                            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
                                placeholder="Name or ticker…"
                                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[#22263a] bg-[#0a0b0f] text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50"
                            />
                        </div>
                    </div>

                    {/* Risk Score Range */}
                    <div className="flex-1 min-w-44">
                        <label className="text-xs text-slate-500 uppercase tracking-wider block mb-2">
                            Risk Score: <span className="text-amber-400">{minScore}–{maxScore}</span>
                        </label>
                        <div className="flex items-center gap-3">
                            <input type="range" min={0} max={100} value={minScore}
                                onChange={(e) => { setMinScore(Math.min(Number(e.target.value), maxScore - 1)); setPage(1); }}
                                className="flex-1 accent-amber-500" />
                            <span className="text-slate-600">–</span>
                            <input type="range" min={0} max={100} value={maxScore}
                                onChange={(e) => { setMaxScore(Math.max(Number(e.target.value), minScore + 1)); setPage(1); }}
                                className="flex-1 accent-amber-500" />
                        </div>
                    </div>

                    {/* Quick score filters */}
                    <div>
                        <label className="text-xs text-slate-500 uppercase tracking-wider block mb-2">Quick Filters</label>
                        <div className="flex gap-2">
                            {[
                                { label: 'Extreme', min: 75, max: 100 },
                                { label: 'High+', min: 50, max: 100 },
                                { label: 'All', min: 0, max: 100 },
                            ].map((f) => (
                                <button
                                    key={f.label}
                                    onClick={() => { setMinScore(f.min); setMaxScore(f.max); setPage(1); }}
                                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-all border ${minScore === f.min && maxScore === f.max
                                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                                            : 'border-[#22263a] text-slate-400 hover:bg-[#1a1d27]'
                                        }`}
                                >
                                    {f.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sector filters */}
                <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-xs text-slate-500 uppercase tracking-wider mr-1">Sector:</span>
                    {SECTORS.map((s) => (
                        <button
                            key={s}
                            onClick={() => { setSectorFilter(s); setPage(1); }}
                            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all border ${sectorFilter === s
                                    ? 'bg-sky-500/10 text-sky-400 border-sky-500/30'
                                    : 'border-[#22263a] text-slate-500 hover:text-slate-300 hover:bg-[#1a1d27]'
                                }`}
                        >
                            {s}
                        </button>
                    ))}
                    <button
                        onClick={() => { setCuratedOnly(!curatedOnly); setPage(1); }}
                        className={`ml-auto px-3 py-1 rounded-lg text-xs font-medium transition-all border flex items-center gap-1.5 ${curatedOnly
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                : 'border-[#22263a] text-slate-500 hover:text-slate-300 hover:bg-[#1a1d27]'
                            }`}
                    >
                        <CheckCircle2 className="w-3 h-3" /> Curated only
                    </button>
                </div>
            </div>

            {/* Results count */}
            <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-slate-500">
                    Showing <span className="text-slate-300 font-medium">{paginated.length}</span>
                    {' '}of <span className="text-slate-300 font-medium">{filtered.length}</span> assets
                    {' '}<span className="text-slate-600">({tokens.length} total tracked)</span>
                </p>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Filter className="w-3.5 h-3.5" />
                    <span>Click column headers to sort</span>
                </div>
            </div>

            {/* Table */}
            <div className="rounded-2xl border border-[#22263a] overflow-hidden" style={{ backgroundColor: '#111318' }}>
                {loading ? (
                    <div className="py-24 text-center">
                        <RefreshCw className="w-7 h-7 mx-auto mb-3 text-slate-600 animate-spin" />
                        <p className="text-sm text-slate-500">Fetching live market data…</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-[#22263a]">
                                    <th className="text-left py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wider">#</th>
                                    <th className="text-left py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-300 transition-colors" onClick={() => handleSort('name')}>
                                        <span className="flex items-center gap-1">Asset <ArrowUpDown className="w-3 h-3" /></span>
                                    </th>
                                    <th className="text-left py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wider hidden sm:table-cell">Sector</th>
                                    <th className="text-center py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-300 transition-colors" onClick={() => handleSort('score')}>
                                        <span className="flex items-center justify-center gap-1">Score <ArrowUpDown className="w-3 h-3" /></span>
                                    </th>
                                    <th className="text-left py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wider hidden md:table-cell">Risk Level</th>
                                    <th className="text-right py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-300 transition-colors hidden sm:table-cell" onClick={() => handleSort('unlock30')}>
                                        <span className="flex items-center justify-end gap-1">30d Unlock % <ArrowUpDown className="w-3 h-3" /></span>
                                    </th>
                                    <th className="text-right py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-300 transition-colors hidden lg:table-cell" onClick={() => handleSort('marketCap')}>
                                        <span className="flex items-center justify-end gap-1">Market Cap <ArrowUpDown className="w-3 h-3" /></span>
                                    </th>
                                    <th className="text-right py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wider hidden lg:table-cell">Price</th>
                                    <th className="py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wider text-right">Detail</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginated.map((token, i) => {
                                    const p30 = rolling30DayPressure(token);
                                    const riskColor = riskLevelColor(token.dilutionRiskScore);
                                    return (
                                        <tr key={token.slug} className="border-b border-[#22263a]/50 hover:bg-[#1a1d27]/40 transition-colors">
                                            <td className="py-4 px-5 text-slate-600 text-sm font-mono">{i + 1}</td>
                                            <td className="py-4 px-5">
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                                                        style={{ backgroundColor: `${token.logoColor}18`, color: token.logoColor, border: `1px solid ${token.logoColor}28` }}
                                                    >
                                                        {token.ticker.slice(0, 2)}
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-1.5">
                                                            <p className="text-sm font-semibold text-slate-200">{token.name}</p>
                                                            {token.isFullyCurated && (
                                                                <CheckCircle2 className="w-3 h-3 text-emerald-500" title="Fully curated tokenomics" />
                                                            )}
                                                        </div>
                                                        <p className="text-xs text-slate-500 font-mono">{token.ticker}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 px-5 hidden sm:table-cell">
                                                <span className="text-xs text-slate-500 px-2 py-0.5 rounded-md border border-[#22263a]">{token.sector}</span>
                                            </td>
                                            <td className="py-4 px-5 text-center">
                                                <span className="text-xl font-bold font-mono" style={{ color: riskColor }}>
                                                    {token.dilutionRiskScore}
                                                </span>
                                                <span className="text-slate-600 text-xs">/100</span>
                                            </td>
                                            <td className="py-4 px-5 hidden md:table-cell">
                                                <RiskBadge score={token.dilutionRiskScore} />
                                            </td>
                                            <td className="py-4 px-5 text-right hidden sm:table-cell">
                                                <span className={`font-mono text-sm ${p30 > 1 ? 'text-orange-400' : 'text-slate-400'}`}>
                                                    {p30.toFixed(2)}%
                                                </span>
                                            </td>
                                            <td className="py-4 px-5 text-right hidden lg:table-cell">
                                                <span className="font-mono text-sm text-slate-400">{formatUSD(token.marketCap)}</span>
                                            </td>
                                            <td className="py-4 px-5 text-right hidden lg:table-cell">
                                                <span className="font-mono text-sm text-slate-400">
                                                    ${token.currentPrice >= 1 ? token.currentPrice.toLocaleString(undefined, { maximumFractionDigits: 2 }) : token.currentPrice.toFixed(4)}
                                                </span>
                                            </td>
                                            <td className="py-4 px-5 text-right">
                                                <Link
                                                    href={`/token/${token.slug}`}
                                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#22263a] text-slate-400 hover:text-slate-200 hover:bg-[#1a1d27] hover:border-[#334155] transition-all"
                                                >
                                                    Analyze <ExternalLink className="w-3 h-3" />
                                                </Link>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}

                {!loading && filtered.length === 0 && (
                    <div className="py-16 text-center text-slate-500">
                        <TrendingDown className="w-8 h-8 mx-auto mb-3 text-slate-700" />
                        <p className="text-sm">No tokens match these filters.</p>
                    </div>
                )}

                {/* Load more */}
                {!loading && hasMore && (
                    <div className="p-5 border-t border-[#22263a] text-center">
                        <button
                            onClick={() => setPage(page + 1)}
                            className="px-6 py-2.5 rounded-xl text-sm font-medium border border-[#22263a] text-slate-400 hover:text-slate-200 hover:bg-[#1a1d27] transition-all"
                        >
                            Load more ({filtered.length - paginated.length} remaining)
                        </button>
                    </div>
                )}
            </div>

            <p className="mt-6 text-xs text-slate-600 max-w-3xl">
                ✓ curated = hand-researched unlock schedules & emissions. Unverified tokens show estimated risk from on-chain supply ratio only.
                Not investment advice.
            </p>
        </div>
    );
}
