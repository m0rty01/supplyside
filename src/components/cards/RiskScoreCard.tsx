'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import type { Token } from '@/types/token';
import { riskLevelColor, riskLevelLabel } from '@/lib/supply-utils';

interface RiskScoreCardProps {
    token: Token;
}

const FACTOR_LABELS = {
    forwardSupplyGrowth: 'Forward Supply Growth',
    unlockConcentration: 'Unlock Concentration',
    emissionsVelocity: 'Emissions Velocity',
    historicalAbsorption: 'Historical Absorption',
};

export function RiskScoreCard({ token }: RiskScoreCardProps) {
    const [expanded, setExpanded] = useState(false);
    const { riskBreakdown } = token;
    const color = riskLevelColor(riskBreakdown.total);
    const label = riskLevelLabel(riskBreakdown.total);

    const factors = [
        { key: 'forwardSupplyGrowth', data: riskBreakdown.forwardSupplyGrowth },
        { key: 'unlockConcentration', data: riskBreakdown.unlockConcentration },
        { key: 'emissionsVelocity', data: riskBreakdown.emissionsVelocity },
        { key: 'historicalAbsorption', data: riskBreakdown.historicalAbsorption },
    ] as const;

    return (
        <div className="rounded-2xl border border-[#22263a] overflow-hidden" style={{ backgroundColor: '#111318' }}>
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#22263a]">
                <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider">Dilution Risk Score</h3>
                    <Info className="w-3.5 h-3.5 text-slate-600" />
                </div>
                <p className="text-xs text-slate-600 mt-1">4-factor transparent formula — no black-box scoring</p>
            </div>

            {/* Score Display */}
            <div className="px-6 py-8">
                <div className="flex items-center gap-8">
                    {/* Circular score */}
                    <div className="relative flex-shrink-0">
                        <svg width="120" height="120" viewBox="0 0 120 120">
                            <circle cx="60" cy="60" r="52" fill="none" stroke="#22263a" strokeWidth="8" />
                            <circle
                                cx="60"
                                cy="60"
                                r="52"
                                fill="none"
                                stroke={color}
                                strokeWidth="8"
                                strokeLinecap="round"
                                strokeDasharray={`${(riskBreakdown.total / 100) * 326.7} 326.7`}
                                strokeDashoffset="81.7"
                                style={{ transition: 'stroke-dasharray 1s ease-out' }}
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold" style={{ color }}>{riskBreakdown.total}</span>
                            <span className="text-xs font-medium text-slate-400">/100</span>
                        </div>
                    </div>

                    {/* Score info */}
                    <div className="flex-1">
                        <div className="flex items-baseline gap-2 mb-2">
                            <span className="text-2xl font-bold" style={{ color }}>{label}</span>
                            <span className="text-slate-500 text-sm">Dilution Risk</span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed mb-4">
                            {riskBreakdown.total >= 75
                                ? 'This asset carries extreme supply-side risk. Significant new supply is entering the market in the coming months. Understand before you hold.'
                                : riskBreakdown.total >= 50
                                    ? 'High dilution risk. Major unlock events and/or persistent emissions will test market demand. Risk is material and near-term.'
                                    : riskBreakdown.total >= 25
                                        ? 'Moderate dilution risk. Supply expansion exists but is distributed. Monitor specific unlock dates closely.'
                                        : 'Low dilution risk. Supply expansion is minimal and well-distributed. Not complacency — check emissions regularly.'}
                        </p>
                        {/* Mini factor bars */}
                        <div className="grid grid-cols-2 gap-2">
                            {factors.map(({ key, data }) => (
                                <div key={key}>
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="text-slate-500 truncate">{FACTOR_LABELS[key]}</span>
                                        <span className="text-slate-300 font-mono ml-2">{data.score}/25</span>
                                    </div>
                                    <div className="h-1 rounded-full bg-[#1a1d27]">
                                        <div
                                            className="h-1 rounded-full transition-all duration-700"
                                            style={{ width: `${(data.score / 25) * 100}%`, backgroundColor: color }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Expand button */}
                <button
                    onClick={() => setExpanded(!expanded)}
                    className="mt-6 w-full flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-slate-200 border border-[#22263a] rounded-lg py-2.5 hover:bg-[#1a1d27] transition-all"
                >
                    {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    {expanded ? 'Hide breakdown' : 'Show score breakdown'}
                </button>
            </div>

            {/* Expanded breakdown */}
            {expanded && (
                <div className="border-t border-[#22263a]">
                    {factors.map(({ key, data }, i) => (
                        <div
                            key={key}
                            className={`px-6 py-5 ${i < factors.length - 1 ? 'border-b border-[#22263a]' : ''}`}
                        >
                            <div className="flex items-start justify-between gap-4 mb-3">
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-200">{FACTOR_LABELS[key]}</h4>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        {key === 'forwardSupplyGrowth' && `${data.value}% supply growth in 12 months`}
                                        {key === 'unlockConcentration' && `Largest unlock: ${data.value}% of circulating`}
                                        {key === 'emissionsVelocity' && `${data.value}% of annual volume from emissions`}
                                        {key === 'historicalAbsorption' && `Avg post-unlock drawdown: ${data.value}%`}
                                    </p>
                                </div>
                                <div className="text-right flex-shrink-0">
                                    <span className="text-xl font-bold" style={{ color: riskLevelColor(data.score * 4) }}>
                                        {data.score}
                                    </span>
                                    <span className="text-slate-500 text-sm">/25</span>
                                </div>
                            </div>
                            {/* Bar */}
                            <div className="h-1.5 rounded-full bg-[#1a1d27] mb-3">
                                <div
                                    className="h-1.5 rounded-full"
                                    style={{
                                        width: `${(data.score / 25) * 100}%`,
                                        backgroundColor: riskLevelColor(data.score * 4),
                                    }}
                                />
                            </div>
                            {/* Explanation */}
                            <p className="text-xs text-slate-400 leading-relaxed">{data.explanation}</p>
                        </div>
                    ))}
                    <div className="px-6 py-4 bg-[#0a0b0f]/50">
                        <p className="text-xs text-slate-600">
                            Formula: Forward Supply Growth (25) + Unlock Concentration (25) + Emissions Velocity (25) + Historical Absorption (25) = 100 max.
                            Scores are derived from on-chain data and project disclosures. Data confidence: <span className="text-slate-400">{token.dataConfidence}</span>.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
