import type { Token, RiskBreakdown } from '@/types/token';
import { supply12MonthIncrease } from './supply-utils';

function clamp(val: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, val));
}

// Factor 1: Forward supply growth - what % of circulating supply is added in next 12 months?
function scoreForwardSupplyGrowth(token: Token): RiskBreakdown['forwardSupplyGrowth'] {
    const newSupply = supply12MonthIncrease(token);
    const growthPct = (newSupply / token.circulatingSupply) * 100;

    // 0% growth = 0 pts, 80%+ growth = 25 pts (linear)
    const score = clamp((growthPct / 80) * 25, 0, 25);

    return {
        score: Math.round(score),
        value: parseFloat(growthPct.toFixed(1)),
        explanation:
            growthPct < 5
                ? `Supply grows by just ${growthPct.toFixed(1)}% over the next 12 months — minimal dilution pressure.`
                : growthPct < 20
                    ? `${growthPct.toFixed(1)}% of circulating supply will be added in 12 months — moderate dilution ahead.`
                    : growthPct < 50
                        ? `Supply set to expand ${growthPct.toFixed(1)}% in 12 months — significant dilution pressure.`
                        : `Extreme: ${growthPct.toFixed(1)}% of circulating supply entering the market within 12 months.`,
    };
}

// Factor 2: Unlock concentration - largest single event as % of circulating
function scoreUnlockConcentration(token: Token): RiskBreakdown['unlockConcentration'] {
    if (token.unlockEvents.length === 0) {
        return {
            score: 0,
            value: 0,
            explanation: 'No upcoming unlock events detected.',
        };
    }

    const now = new Date(2026, 1, 27);
    const future = new Date(now);
    future.setMonth(future.getMonth() + 24);

    const futureUnlocks = token.unlockEvents.filter((ev) => new Date(ev.date) >= now && new Date(ev.date) <= future);

    if (futureUnlocks.length === 0) {
        return { score: 0, value: 0, explanation: 'No unlocks in the next 24 months.' };
    }

    const largest = Math.max(...futureUnlocks.map((ev) => ev.amount));
    const largestPct = (largest / token.circulatingSupply) * 100;

    // 0% = 0 pts, 30%+ = 25 pts
    const score = clamp((largestPct / 30) * 25, 0, 25);

    return {
        score: Math.round(score),
        value: parseFloat(largestPct.toFixed(1)),
        explanation:
            largestPct < 2
                ? `Largest single unlock is only ${largestPct.toFixed(1)}% of circulating — well-distributed.`
                : largestPct < 8
                    ? `A single event unlocks ${largestPct.toFixed(1)}% of supply — worth monitoring.`
                    : largestPct < 20
                        ? `A single cliff event releases ${largestPct.toFixed(1)}% of circulating supply — concentrated sell pressure risk.`
                        : `Extreme concentration: one event unlocks ${largestPct.toFixed(1)}% of circulating supply at once.`,
    };
}

// Factor 3: Emissions velocity - annual emissions as multiple of daily volume
function scoreEmissionsVelocity(token: Token): RiskBreakdown['emissionsVelocity'] {
    const annualEmissions = token.emissions.reduce((acc, e) => acc + e.annualTokens, 0);
    const annualEmissionsUsd = annualEmissions * token.currentPrice;
    const annualVolumeUsd = token.dailyVolume * 365;

    const ratio = annualVolumeUsd > 0 ? annualEmissionsUsd / annualVolumeUsd : 0;
    const ratioPct = ratio * 100;

    // 0% of annual volume = 0 pts, 50%+ = 25 pts
    const score = clamp((ratioPct / 50) * 25, 0, 25);

    return {
        score: Math.round(score),
        value: parseFloat(ratioPct.toFixed(1)),
        explanation:
            ratioPct < 2
                ? `Annual emissions represent ${ratioPct.toFixed(1)}% of annual trading volume — market absorbs easily.`
                : ratioPct < 10
                    ? `Emissions at ${ratioPct.toFixed(1)}% of annual volume — moderate but manageable.`
                    : ratioPct < 25
                        ? `Emissions equal ${ratioPct.toFixed(1)}% of annual volume — significant sustained sell pressure from issuance.`
                        : `Critical: emissions represent ${ratioPct.toFixed(1)}% of annual volume — sustained inflation likely overwhelms demand.`,
    };
}

// Factor 4: Historical absorption - avg drawdown in 30 days following past unlock events
function scoreHistoricalAbsorption(token: Token): RiskBreakdown['historicalAbsorption'] {
    const events = token.unlockPriceEvents;

    if (events.length === 0) {
        return {
            score: 12,
            value: -10,
            explanation: 'No historical unlock data available. Moderate risk assumed.',
        };
    }

    const avgDrawdown = events.reduce((acc, ev) => acc + ev.drawdownPct, 0) / events.length;

    // avg drawdown: 0% = 0 pts, -40%+ = 25 pts
    const score = clamp((Math.abs(Math.min(0, avgDrawdown)) / 40) * 25, 0, 25);

    return {
        score: Math.round(score),
        value: parseFloat(avgDrawdown.toFixed(1)),
        explanation:
            avgDrawdown > -5
                ? `Market absorbed past unlocks well — average drawdown was only ${avgDrawdown.toFixed(1)}% in 30 days post-unlock.`
                : avgDrawdown > -15
                    ? `Moderate sensitivity: past unlocks caused avg ${avgDrawdown.toFixed(1)}% 30-day drawdown.`
                    : avgDrawdown > -30
                        ? `Market struggled to absorb unlocks — avg ${avgDrawdown.toFixed(1)}% drawdown in 30 days following past events.`
                        : `Severe historical sensitivity: avg ${avgDrawdown.toFixed(1)}% drawdown after past unlocks. Evidence of supply overwhelm.`,
    };
}

export function computeRiskBreakdown(token: Token): RiskBreakdown {
    const fsg = scoreForwardSupplyGrowth(token);
    const uc = scoreUnlockConcentration(token);
    const ev = scoreEmissionsVelocity(token);
    const ha = scoreHistoricalAbsorption(token);

    const total = fsg.score + uc.score + ev.score + ha.score;

    const level =
        total < 25
            ? 'low'
            : total < 50
                ? 'medium'
                : total < 75
                    ? 'high'
                    : 'extreme';

    return {
        forwardSupplyGrowth: fsg,
        unlockConcentration: uc,
        emissionsVelocity: ev,
        historicalAbsorption: ha,
        total,
        level,
    };
}
