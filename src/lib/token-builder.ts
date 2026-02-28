/**
 * Token Builder — merges live CoinGecko market data with curated tokenomics.
 * 
 * Architecture:
 *   Layer 1: Live market data (CoinGecko) — price, mcap, volume, supply
 *   Layer 2: Curated tokenomics (static)  — unlock events, emissions, risk score
 * 
 * For curated tokens: full detail with risk breakdown
 * For non-curated tokens: market data + estimated risk from supply ratio
 */

import type { Token, RiskBreakdown, SupplySnapshot } from '@/types/token';
import type { CoinGeckoMarket } from '@/types/token';
import { computeRiskBreakdown } from './risk-score';
import { getRegistryByCgId, type RegistryEntry } from './token-registry';
import { CURATED_TOKENOMICS } from '@/data/curated-unlocks';

/**
 * Build a full Token from CoinGecko market data + optional curated override.
 * If a curated entry exists for this slug, its tokenomics take priority.
 * Otherwise returns a market-data-only token with estimated risk.
 */
export function buildTokenFromMarket(cgData: CoinGeckoMarket): Token | null {
    const registry = getRegistryByCgId(cgData.id);
    if (!registry) return null; // Not in our registry — skip

    const curated = CURATED_TOKENOMICS[registry.slug];
    const today = new Date().toISOString().split('T')[0];

    const circulatingSupply = cgData.circulating_supply ?? 0;
    const totalSupply = cgData.total_supply ?? circulatingSupply;
    const maxSupply = cgData.max_supply;
    const currentPrice = cgData.current_price ?? 0;
    const marketCap = cgData.market_cap ?? 0;
    const dailyVolume = cgData.total_volume ?? 0;
    const fdv = cgData.fully_diluted_valuation ?? (maxSupply ? maxSupply * currentPrice : marketCap);

    const baseToken: Token = {
        slug: registry.slug,
        name: registry.name,
        ticker: registry.ticker,
        cgId: registry.cgId,
        llamaId: registry.llamaId,
        sector: registry.sector,
        logoColor: registry.logoColor,
        isFullyCurated: !!curated,
        description: curated?.description ?? `${registry.name} (${registry.ticker}) — market data from CoinGecko.`,
        // Live market data
        currentPrice,
        marketCap,
        fdv,
        dailyVolume,
        circulatingSupply,
        totalSupply,
        maxSupply,
        // Tokenomics from curated layer or empty
        unlockEvents: curated?.unlockEvents ?? [],
        emissions: curated?.emissions ?? [],
        historicalPriceData: curated?.historicalPriceData ?? [],
        unlockPriceEvents: curated?.unlockPriceEvents ?? [],
        nextMajorUnlock: curated?.nextMajorUnlock ?? null,
        dataConfidence: curated?.dataConfidence ?? 'estimated',
        lastUpdated: today,
        // Supply schedule: use curated or generate simple estimate
        supplySchedule: curated?.supplySchedule ?? generateEstimatedSchedule(circulatingSupply, totalSupply, maxSupply),
        // Placeholders — will be computed below
        dilutionRiskScore: 0,
        riskBreakdown: EMPTY_RISK_BREAKDOWN,
    };

    // Compute risk score from whatever data we have
    const riskBreakdown = computeRiskBreakdown(baseToken);
    return {
        ...baseToken,
        dilutionRiskScore: riskBreakdown.total,
        riskBreakdown,
    };
}

/**
 * Build a simplified Token for screener display from CoinGecko data only.
 * Used when we can't find the token in our registry (forward-compatible).
 */
export function buildUnregisteredToken(cgData: CoinGeckoMarket): Token {
    const today = new Date().toISOString().split('T')[0];
    const circulatingSupply = cgData.circulating_supply ?? 0;
    const totalSupply = cgData.total_supply ?? circulatingSupply;
    const maxSupply = cgData.max_supply;
    const currentPrice = cgData.current_price ?? 0;
    const marketCap = cgData.market_cap ?? 0;
    const dailyVolume = cgData.total_volume ?? 0;
    const fdv = cgData.fully_diluted_valuation ?? marketCap;

    const base: Token = {
        slug: cgData.id,
        name: cgData.name,
        ticker: cgData.symbol.toUpperCase(),
        cgId: cgData.id,
        sector: 'Other',
        logoColor: '#64748b',
        isFullyCurated: false,
        description: `${cgData.name} — market data from CoinGecko. Tokenomics not yet curated.`,
        currentPrice,
        marketCap,
        fdv,
        dailyVolume,
        circulatingSupply,
        totalSupply,
        maxSupply,
        unlockEvents: [],
        emissions: [],
        historicalPriceData: [],
        unlockPriceEvents: [],
        nextMajorUnlock: null,
        dataConfidence: 'estimated',
        lastUpdated: today,
        supplySchedule: generateEstimatedSchedule(circulatingSupply, totalSupply, maxSupply),
        dilutionRiskScore: 0,
        riskBreakdown: EMPTY_RISK_BREAKDOWN,
    };

    const riskBreakdown = computeRiskBreakdown(base);
    return { ...base, dilutionRiskScore: riskBreakdown.total, riskBreakdown };
}

/**
 * Generate a rough 24-month supply schedule when we don't have curated data.
 * Assumes locked supply unlocks linearly over time (conservative estimate).
 */
function generateEstimatedSchedule(
    circulating: number,
    total: number,
    max: number | null
): SupplySnapshot[] {
    const locked = (max ?? total) - circulating;
    if (locked <= 0) {
        // Fully circulating or inflationary — flat schedule
        const schedule: SupplySnapshot[] = [];
        const now = new Date();
        for (let i = 0; i < 24; i++) {
            const d = new Date(now);
            d.setMonth(d.getMonth() + i);
            const month = d.toISOString().slice(0, 7);
            schedule.push({ month, circulatingSupply: circulating, newSupplyAdded: 0 });
        }
        return schedule;
    }
    // Linear unlock over 36 months as a proxy
    const monthlyUnlock = locked / 36;
    const schedule: SupplySnapshot[] = [];
    const now = new Date();
    for (let i = 0; i < 24; i++) {
        const d = new Date(now);
        d.setMonth(d.getMonth() + i);
        const month = d.toISOString().slice(0, 7);
        schedule.push({
            month,
            circulatingSupply: Math.round(circulating + monthlyUnlock * i),
            newSupplyAdded: Math.round(monthlyUnlock),
        });
    }
    return schedule;
}

const EMPTY_RISK_BREAKDOWN: RiskBreakdown = {
    forwardSupplyGrowth: { score: 0, value: 0, explanation: 'Insufficient data.' },
    unlockConcentration: { score: 0, value: 0, explanation: 'Insufficient data.' },
    emissionsVelocity: { score: 0, value: 0, explanation: 'Insufficient data.' },
    historicalAbsorption: { score: 0, value: 0, explanation: 'Insufficient data.' },
    total: 0,
    level: 'low',
};
