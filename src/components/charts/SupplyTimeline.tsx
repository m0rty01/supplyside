'use client';

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceLine,
    ResponsiveContainer,
} from 'recharts';
import type { Token } from '@/types/token';
import { formatSupply } from '@/lib/supply-utils';

interface SupplyTimelineProps {
    token: Token;
}

const NOW_MONTH = '2026-02';

function CustomTooltip({ active, payload, label }: any) {
    if (!active || !payload?.length) return null;
    return (
        <div className="rounded-xl border border-[#22263a] px-4 py-3 text-sm" style={{ backgroundColor: '#1a1d27' }}>
            <p className="text-slate-400 mb-2 font-medium">{label}</p>
            <p className="text-slate-200">
                Circulating: <span className="font-mono text-amber-400">{formatSupply(payload[0]?.value)}</span>
            </p>
            {payload[1]?.value > 0 && (
                <p className="text-slate-200">
                    New supply: <span className="font-mono text-red-400">+{formatSupply(payload[1]?.value)}</span>
                </p>
            )}
        </div>
    );
}

export function SupplyTimeline({ token }: SupplyTimelineProps) {
    const data = token.supplySchedule.map((s) => ({
        month: s.month,
        circulating: s.circulatingSupply,
        newSupply: s.newSupplyAdded,
        isFuture: s.month > NOW_MONTH,
    }));

    // Find cliff months
    const cliffMonths = token.unlockEvents
        .filter((ev) => ev.type === 'cliff')
        .map((ev) => ev.date.slice(0, 7));

    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h3 className="text-sm font-semibold text-slate-200">Circulating Supply Over Time</h3>
                    <p className="text-xs text-slate-500 mt-0.5">24-month forward view · Daily data aggregated monthly</p>
                </div>
                <div className="flex items-center gap-4 text-xs">
                    <span className="flex items-center gap-1.5 text-slate-500">
                        <span className="w-3 h-0.5 bg-slate-600 inline-block" />
                        Historical
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-500">
                        <span className="w-3 h-0.5 bg-amber-500 inline-block" />
                        Projected
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-500">
                        <span className="w-0.5 h-3 bg-red-500 inline-block" />
                        Cliff
                    </span>
                </div>
            </div>

            <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                    <defs>
                        <linearGradient id="supplyGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15} />
                            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="supplyGradientHistory" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#64748b" stopOpacity={0.12} />
                            <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#22263a" />
                    <XAxis
                        dataKey="month"
                        tick={{ fontSize: 11, fill: '#64748b' }}
                        tickLine={false}
                        axisLine={{ stroke: '#22263a' }}
                        tickFormatter={(v) => {
                            const [y, m] = v.split('-');
                            return `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][parseInt(m) - 1]} '${y.slice(2)}`;
                        }}
                        interval={2}
                    />
                    <YAxis
                        tick={{ fontSize: 11, fill: '#64748b' }}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(v) => formatSupply(v)}
                        width={60}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    {/* Now reference line */}
                    <ReferenceLine
                        x={NOW_MONTH}
                        stroke="#f59e0b"
                        strokeDasharray="4 4"
                        strokeWidth={1.5}
                        label={{ value: 'NOW', position: 'top', fill: '#f59e0b', fontSize: 10 }}
                    />
                    {/* Cliff reference lines */}
                    {cliffMonths.map((m) => (
                        <ReferenceLine
                            key={m}
                            x={m}
                            stroke="#ef4444"
                            strokeOpacity={0.5}
                            strokeWidth={1}
                        />
                    ))}
                    <Area
                        type="monotone"
                        dataKey="circulating"
                        stroke="#f59e0b"
                        strokeWidth={2}
                        fill="url(#supplyGradient)"
                        dot={false}
                    />
                </AreaChart>
            </ResponsiveContainer>

            {/* Supply stats */}
            <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-[#22263a]">
                <div>
                    <p className="text-xs text-slate-500">Circulating Now</p>
                    <p className="text-sm font-semibold text-slate-200 mt-0.5 font-mono">{formatSupply(token.circulatingSupply)}</p>
                </div>
                <div>
                    <p className="text-xs text-slate-500">Total Supply</p>
                    <p className="text-sm font-semibold text-slate-200 mt-0.5 font-mono">{formatSupply(token.totalSupply)}</p>
                </div>
                <div>
                    <p className="text-xs text-slate-500">Max Supply</p>
                    <p className="text-sm font-semibold text-slate-200 mt-0.5 font-mono">
                        {token.maxSupply ? formatSupply(token.maxSupply) : '∞ Unlimited'}
                    </p>
                </div>
            </div>
        </div>
    );
}
