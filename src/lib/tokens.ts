import type { Token } from '@/types/token';
import { TOKEN_REGISTRY } from './token-registry';

// We map the registry to a base Token type. 
// Note: Detailed tokenomics (risk scores, etc.) will be hydrated by the token-builder or live API.
// This serves as the baseline list for the entire app.
export const ALL_TOKENS: Token[] = TOKEN_REGISTRY.map(entry => ({
    slug: entry.slug,
    name: entry.name,
    ticker: entry.ticker,
    description: '',
    logoColor: entry.logoColor,
    cgId: entry.cgId,
    llamaId: entry.llamaId,
    sector: entry.sector,
    isFullyCurated: false,
    currentPrice: 0,
    marketCap: 0,
    fdv: 0,
    dailyVolume: 0,
    circulatingSupply: 0,
    totalSupply: 0,
    maxSupply: 0,
    dilutionRiskScore: 0,
    dataConfidence: 'medium' as const,
    riskBreakdown: {
        forwardSupplyGrowth: { score: 0, value: 0, explanation: '' },
        unlockConcentration: { score: 0, value: 0, explanation: '' },
        emissionsVelocity: { score: 0, value: 0, explanation: '' },
        historicalAbsorption: { score: 0, value: 0, explanation: '' },
        total: 0,
        level: 'medium' as const
    },
    unlockEvents: [],
    supplySchedule: [],
    emissions: [],
    historicalPriceData: [],
    unlockPriceEvents: [],
    lastUpdated: new Date().toISOString().split('T')[0],
    nextMajorUnlock: null
})).sort((a, b) => a.name.localeCompare(b.name));

export function getToken(slug: string): Token | undefined {
    return ALL_TOKENS.find((t) => t.slug === slug);
}

export function getTopRiskTokens(n = 3): Token[] {
    return ALL_TOKENS.slice(0, n);
}

export function getTokensWithUpcomingUnlocks(days = 30): Token[] {
    const now = new Date();
    const cutoff = new Date(now);
    cutoff.setDate(cutoff.getDate() + days);
    return ALL_TOKENS.filter((t) =>
        t.unlockEvents.some((ev: any) => {
            const d = new Date(ev.date);
            return d >= now && d <= cutoff;
        })
    );
}
