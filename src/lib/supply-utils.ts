import type { Token } from '@/types/token';

// Generate monthly supply schedule spanning 36 months (12 past + 24 future)
export function generateSupplySchedule(
    baseCirculating: number,
    unlockEvents: Token['unlockEvents'],
    monthlyEmissions: number,
    startMonthsAgo = 12
): Token['supplySchedule'] {
    const schedule: Token['supplySchedule'] = [];
    const now = new Date(2026, 1); // Feb 2026
    const start = new Date(now);
    start.setMonth(start.getMonth() - startMonthsAgo);

    let running = baseCirculating;
    // Subtract future unlocks and emissions to estimate past circulating
    const unlocks = [...unlockEvents].sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    for (let i = -startMonthsAgo; i <= 24; i++) {
        const d = new Date(now);
        d.setMonth(d.getMonth() + i);
        const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;

        let newThisMonth = monthlyEmissions;
        for (const ev of unlocks) {
            const evDate = new Date(ev.date);
            if (
                evDate.getFullYear() === d.getFullYear() &&
                evDate.getMonth() === d.getMonth()
            ) {
                newThisMonth += ev.amount;
            }
        }

        if (i === -startMonthsAgo) {
            // Approximate past
            running = Math.max(baseCirculating * 0.4, baseCirculating - monthlyEmissions * startMonthsAgo);
        }

        schedule.push({
            month: monthKey,
            circulatingSupply: Math.round(running),
            newSupplyAdded: Math.round(newThisMonth),
        });

        running += newThisMonth;
    }

    return schedule;
}

// Find cliff events (unlocks > 2% of circulating in a single event)
export function findCliffEvents(token: Token): Token['unlockEvents'] {
    return token.unlockEvents.filter(
        (ev) => (ev.amount / token.circulatingSupply) * 100 >= 2 && ev.type === 'cliff'
    );
}

// Calculate rolling 30-day unlock pressure (tokens unlocking in next 30 days as % of circulating)
export function rolling30DayPressure(token: Token): number {
    const now = new Date(2026, 1, 27);
    const future30 = new Date(now);
    future30.setDate(future30.getDate() + 30);

    const total = token.unlockEvents
        .filter((ev) => {
            const d = new Date(ev.date);
            return d >= now && d <= future30;
        })
        .reduce((acc, ev) => acc + ev.amount, 0);

    return (total / token.circulatingSupply) * 100;
}

// Calculate rolling 90-day unlock pressure
export function rolling90DayPressure(token: Token): number {
    const now = new Date(2026, 1, 27);
    const future90 = new Date(now);
    future90.setDate(future90.getDate() + 90);

    const total = token.unlockEvents
        .filter((ev) => {
            const d = new Date(ev.date);
            return d >= now && d <= future90;
        })
        .reduce((acc, ev) => acc + ev.amount, 0);

    return (total / token.circulatingSupply) * 100;
}

// Total new supply in next 12 months
export function supply12MonthIncrease(token: Token): number {
    const now = new Date(2026, 1, 27);
    const future12 = new Date(now);
    future12.setMonth(future12.getMonth() + 12);

    const unlockTotal = token.unlockEvents
        .filter((ev) => {
            const d = new Date(ev.date);
            return d >= now && d <= future12;
        })
        .reduce((acc, ev) => acc + ev.amount, 0);

    const annualEmissions = token.emissions.reduce((acc, e) => acc + e.annualTokens, 0);
    return unlockTotal + annualEmissions;
}

// Format large numbers
export function formatSupply(n: number): string {
    if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
    if (n >= 1e6) return `${(n / 1e6).toFixed(2)}M`;
    if (n >= 1e3) return `${(n / 1e3).toFixed(2)}K`;
    return n.toFixed(0);
}

export function formatUSD(n: number): string {
    if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
    if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
    if (n >= 1e3) return `$${(n / 1e3).toFixed(2)}K`;
    return `$${n.toFixed(2)}`;
}

export function formatPct(n: number, decimals = 1): string {
    return `${n >= 0 ? '+' : ''}${n.toFixed(decimals)}%`;
}

export function riskLevelLabel(score: number): string {
    if (score < 25) return 'Low';
    if (score < 50) return 'Medium';
    if (score < 75) return 'High';
    return 'Extreme';
}

export function riskLevelColor(score: number): string {
    if (score < 25) return '#14b8a6';
    if (score < 50) return '#f59e0b';
    if (score < 75) return '#f97316';
    return '#ef4444';
}

export function riskLevelBg(score: number): string {
    if (score < 25) return 'bg-teal-500/10 text-teal-400 border-teal-500/20';
    if (score < 50) return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    if (score < 75) return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
    return 'bg-red-500/10 text-red-400 border-red-500/20';
}

export function sourceColor(source: UnlockEvent['source']): string {
    const map: Record<string, string> = {
        team: '#818cf8',
        investors: '#f87171',
        foundation: '#34d399',
        ecosystem: '#60a5fa',
        validators: '#fbbf24',
    };
    return map[source] ?? '#94a3b8';
}

type UnlockEvent = Token['unlockEvents'][0];
