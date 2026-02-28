import type { Token } from '@/types/token';
import { formatSupply, sourceColor } from '@/lib/supply-utils';
import { Calendar, Zap, TrendingUp, Shield } from 'lucide-react';

const SOURCE_LABELS: Record<string, string> = {
    team: 'Team',
    investors: 'Investors',
    foundation: 'Foundation',
    ecosystem: 'Ecosystem',
    validators: 'Validators',
};

interface UnlockTableProps {
    token: Token;
}

export function UnlockTable({ token }: UnlockTableProps) {
    const now = new Date(2026, 1, 27);
    const upcoming = token.unlockEvents
        .filter((ev) => new Date(ev.date) >= now)
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    if (upcoming.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-8 text-slate-500 text-sm gap-2">
                <Shield className="w-6 h-6 text-teal-500/50" />
                <p>No scheduled unlock events.</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm">
                <thead>
                    <tr className="border-b border-[#22263a]">
                        <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Event</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Source</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Type</th>
                        <th className="text-right py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Amount</th>
                        <th className="text-right py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">% Circ.</th>
                        <th className="text-right py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider hidden md:table-cell">USD Value</th>
                    </tr>
                </thead>
                <tbody>
                    {upcoming.map((ev, i) => {
                        const pct = (ev.amount / token.circulatingSupply) * 100;
                        const isCliff = ev.type === 'cliff';
                        const isLarge = pct >= 5;
                        return (
                            <tr
                                key={i}
                                className={`border-b border-[#22263a]/50 hover:bg-[#1a1d27]/50 transition-colors ${isLarge ? 'bg-red-500/3' : ''
                                    }`}
                            >
                                <td className="py-3 px-4">
                                    <div className="flex items-center gap-2">
                                        {isLarge && <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />}
                                        <span className="font-mono text-slate-300 text-xs">{ev.date}</span>
                                    </div>
                                </td>
                                <td className="py-3 px-4">
                                    <span className="text-slate-300">{ev.label}</span>
                                </td>
                                <td className="py-3 px-4">
                                    <span
                                        className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium"
                                        style={{
                                            backgroundColor: `${sourceColor(ev.source)}18`,
                                            color: sourceColor(ev.source),
                                        }}
                                    >
                                        <span
                                            className="w-1.5 h-1.5 rounded-full"
                                            style={{ backgroundColor: sourceColor(ev.source) }}
                                        />
                                        {SOURCE_LABELS[ev.source]}
                                    </span>
                                </td>
                                <td className="py-3 px-4">
                                    <span
                                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${isCliff
                                                ? 'bg-orange-500/10 text-orange-400'
                                                : 'bg-slate-500/10 text-slate-400'
                                            }`}
                                    >
                                        {isCliff ? <Zap className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                                        {isCliff ? 'Cliff' : 'Linear'}
                                    </span>
                                </td>
                                <td className="py-3 px-4 text-right font-mono text-slate-300">{formatSupply(ev.amount)}</td>
                                <td className="py-3 px-4 text-right">
                                    <span
                                        className={`font-mono font-semibold ${pct >= 10 ? 'text-red-400' : pct >= 3 ? 'text-orange-400' : 'text-slate-300'
                                            }`}
                                    >
                                        {pct.toFixed(2)}%
                                    </span>
                                </td>
                                <td className="py-3 px-4 text-right font-mono text-slate-500 hidden md:table-cell">
                                    ${(ev.usdValue / 1e6).toFixed(1)}M
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
