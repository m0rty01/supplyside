import type { Token } from '@/types/token';
import { arb } from '@/data/tokens/arb';
import { apt } from '@/data/tokens/apt';
import { op } from '@/data/tokens/op';
import { dydx } from '@/data/tokens/dydx';
import { sol } from '@/data/tokens/sol';
import { ldo } from '@/data/tokens/ldo';
import { matic } from '@/data/tokens/matic';
import { eth } from '@/data/tokens/eth';

export const ALL_TOKENS: Token[] = [arb, apt, op, dydx, sol, ldo, matic, eth].sort(
    (a, b) => b.dilutionRiskScore - a.dilutionRiskScore
);

export function getToken(slug: string): Token | undefined {
    return ALL_TOKENS.find((t) => t.slug === slug);
}

export function getTopRiskTokens(n = 3): Token[] {
    return ALL_TOKENS.slice(0, n);
}

export function getTokensWithUpcomingUnlocks(days = 30): Token[] {
    const now = new Date(2026, 1, 27);
    const cutoff = new Date(now);
    cutoff.setDate(cutoff.getDate() + days);
    return ALL_TOKENS.filter((t) =>
        t.unlockEvents.some((ev) => {
            const d = new Date(ev.date);
            return d >= now && d <= cutoff;
        })
    );
}
