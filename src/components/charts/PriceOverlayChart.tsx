'use client';

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceLine,
    ResponsiveContainer,
} from 'recharts';
import type { Token } from '@/types/token';
import { formatUSD } from '@/lib/supply-utils';

interface PriceOverlayChartProps {
    token: Token;
}

function CustomTooltip({ active, payload, label }: any) {
    if (!active || !payload?.length) return null;
    return (
        <div className="rounded-xl border border-[#22263a] px-4 py-3 text-sm" style={{ backgroundColor: '#1a1d27' }}>
            <p className="text-slate-400 mb-1.5">{label}</p>
            <p className="text-slate-200">
                Price: <span className="font-mono text-violet-400">{formatUSD(payload[0]?.value)}</span>
            </p>
        </div>
    );
}

export function PriceOverlayChart({ token }: PriceOverlayChartProps) {
    const priceData = token.historicalPriceData.map((p) => ({
        date: p.date.slice(0, 7),
        price: p.price,
    }));

    const unlockMonths = token.unlockPriceEvents.map((ev) => ev.date.slice(0, 7));

    if (priceData.length === 0) {
        return (
            <div className="flex items-center justify-center py-12 text-slate-500 text-sm">
                No historical price data available.
            </div>
        );
    }

    return (
        <div>
            <div className="mb-4">
                <h3 className="text-sm font-semibold text-slate-200">Historical Price vs. Unlock Events</h3>
                <p className="text-xs text-slate-500 mt-0.5">Past 12 months · Vertical lines mark past unlock events</p>
            </div>

            <ResponsiveContainer width="100%" height={220}>
                <LineChart data={priceData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#22263a" />
                    <XAxis
                        dataKey="date"
                        tick={{ fontSize: 10, fill: '#64748b' }}
                        tickLine={false}
                        axisLine={{ stroke: '#22263a' }}
                        tickFormatter={(v) => {
                            const [yr, mo] = v.split('-');
                            return `${['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][parseInt(mo)]} '${yr.slice(2)}`;
                        }}
                    />
                    <YAxis
                        tick={{ fontSize: 11, fill: '#64748b' }}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(v) => formatUSD(v)}
                        width={65}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    {/* Mark past unlock events */}
                    {unlockMonths.map((m) => (
                        <ReferenceLine
                            key={m}
                            x={m}
                            stroke="#f97316"
                            strokeDasharray="3 3"
                            strokeWidth={1.5}
                            label={{ value: '↑ Unlock', position: 'top', fill: '#f97316', fontSize: 9 }}
                        />
                    ))}
                    <Line
                        type="monotone"
                        dataKey="price"
                        stroke="#a78bfa"
                        strokeWidth={2.5}
                        dot={false}
                        activeDot={{ r: 4, fill: '#a78bfa' }}
                    />
                </LineChart>
            </ResponsiveContainer>

            {/* Historical unlock events table */}
            {token.unlockPriceEvents.length > 0 && (
                <div className="mt-4 pt-4 border-t border-[#22263a]">
                    <p className="text-xs font-medium text-slate-400 mb-3 uppercase tracking-wider">Post-Unlock Price Impact</p>
                    <div className="space-y-2">
                        {token.unlockPriceEvents.map((ev, i) => (
                            <div key={i} className="flex items-center justify-between text-xs rounded-lg px-3 py-2.5 bg-[#0a0b0f]">
                                <div>
                                    <span className="text-slate-300 font-medium">{ev.date}</span>
                                    <span className="text-slate-600 mx-2">·</span>
                                    <span className="text-slate-500">{(ev.unlockPct).toFixed(1)}% of supply</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-slate-400">{formatUSD(ev.priceAtUnlock)} → {formatUSD(ev.priceAfter30Days)}</span>
                                    <span
                                        className={`font-mono font-semibold ${ev.drawdownPct < 0 ? 'text-red-400' : 'text-teal-400'}`}
                                    >
                                        {ev.drawdownPct > 0 ? '+' : ''}{ev.drawdownPct.toFixed(1)}%
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-slate-600 mt-2">30-day price change after each past unlock event.</p>
                </div>
            )}
        </div>
    );
}
