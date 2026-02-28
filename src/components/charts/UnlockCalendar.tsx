'use client';

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Cell,
} from 'recharts';
import type { Token } from '@/types/token';
import { formatSupply, sourceColor } from '@/lib/supply-utils';

interface UnlockCalendarProps {
    token: Token;
}

const SOURCE_LABELS: Record<string, string> = {
    team: 'Team',
    investors: 'Investors',
    foundation: 'Foundation',
    ecosystem: 'Ecosystem',
    validators: 'Validators',
};

function CustomTooltip({ active, payload, label }: any) {
    if (!active || !payload?.length) return null;
    const item = payload[0]?.payload;
    return (
        <div className="rounded-xl border border-[#22263a] px-4 py-3 text-sm" style={{ backgroundColor: '#1a1d27' }}>
            <p className="text-slate-400 mb-1.5 font-medium">{item?.label}</p>
            <p className="text-slate-200">
                Amount: <span className="font-mono text-amber-400">{formatSupply(item?.amount)}</span>
            </p>
            <p className="text-slate-200">
                of circulating: <span className="font-mono text-orange-400">{item?.pct?.toFixed(2)}%</span>
            </p>
            <p className="text-slate-200">
                USD value: <span className="font-mono text-slate-300">${(item?.usdValue / 1e6).toFixed(1)}M</span>
            </p>
            <div className="mt-1.5 flex items-center gap-1.5">
                <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: sourceColor(item?.source) }}
                />
                <span className="text-slate-400">{SOURCE_LABELS[item?.source]}</span>
                <span className="text-slate-600">·</span>
                <span className="text-slate-500 capitalize">{item?.type}</span>
            </div>
        </div>
    );
}

export function UnlockCalendar({ token }: UnlockCalendarProps) {
    const now = new Date(2026, 1, 27);
    const futureUnlocks = token.unlockEvents
        .filter((ev) => new Date(ev.date) >= now)
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(0, 12)
        .map((ev) => ({
            ...ev,
            pct: (ev.amount / token.circulatingSupply) * 100,
            month: ev.date.slice(0, 7),
        }));

    if (futureUnlocks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                <p className="text-sm">No upcoming unlock events in the next 24 months.</p>
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h3 className="text-sm font-semibold text-slate-200">Upcoming Unlocks</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Next 12 events · % of current circulating supply</p>
                </div>
                <div className="flex items-center gap-3 flex-wrap justify-end">
                    {Object.entries(SOURCE_LABELS).map(([key, label]) => {
                        const hasSource = futureUnlocks.some((u) => u.source === key);
                        if (!hasSource) return null;
                        return (
                            <span key={key} className="flex items-center gap-1.5 text-xs text-slate-500">
                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: sourceColor(key as any) }} />
                                {label}
                            </span>
                        );
                    })}
                </div>
            </div>

            <ResponsiveContainer width="100%" height={240}>
                <BarChart data={futureUnlocks} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#22263a" vertical={false} />
                    <XAxis
                        dataKey="date"
                        tick={{ fontSize: 10, fill: '#64748b' }}
                        tickLine={false}
                        axisLine={{ stroke: '#22263a' }}
                        tickFormatter={(v) => {
                            const d = new Date(v);
                            return `${d.toLocaleDateString('en', { month: 'short' })} '${String(d.getFullYear()).slice(2)}`;
                        }}
                    />
                    <YAxis
                        tick={{ fontSize: 11, fill: '#64748b' }}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(v) => `${v.toFixed(1)}%`}
                        width={50}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                    <Bar dataKey="pct" radius={[4, 4, 0, 0]}>
                        {futureUnlocks.map((entry, index) => (
                            <Cell key={index} fill={sourceColor(entry.source)} fillOpacity={entry.type === 'cliff' ? 1 : 0.55} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
