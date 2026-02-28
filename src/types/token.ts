export type RiskLevel = 'low' | 'medium' | 'high' | 'extreme';
export type Sector = 'L1' | 'L2' | 'DeFi' | 'GameFi' | 'AI' | 'Meme' | 'Infra' | 'Other';

export interface UnlockEvent {
    date: string; // ISO 8601 date string
    amount: number; // in tokens
    usdValue: number;
    source: 'team' | 'investors' | 'foundation' | 'ecosystem' | 'validators';
    type: 'cliff' | 'linear';
    label: string;
}

export interface SupplySnapshot {
    month: string; // "2024-06"
    circulatingSupply: number;
    newSupplyAdded: number;
}

export interface EmissionSource {
    label: string;
    annualTokens: number;
    annualInflationPct: number;
}

export interface PricePoint {
    date: string;
    price: number;
    volume?: number;
}

export interface UnlockPriceEvent {
    date: string;
    unlockAmount: number;
    unlockPct: number;
    priceAtUnlock: number;
    priceAfter30Days: number;
    drawdownPct: number;
}

export interface RiskBreakdown {
    forwardSupplyGrowth: {
        score: number; // 0–25
        value: number; // % increase in 12 months
        explanation: string;
    };
    unlockConcentration: {
        score: number; // 0–25
        value: number; // largest single unlock as % of circulating
        explanation: string;
    };
    emissionsVelocity: {
        score: number; // 0–25
        value: number; // annual emissions as % of daily volume
        explanation: string;
    };
    historicalAbsorption: {
        score: number; // 0–25
        value: number; // avg drawdown post-unlock
        explanation: string;
    };
    total: number; // 0–100
    level: RiskLevel;
}

export interface Token {
    slug: string;
    name: string;
    ticker: string;
    description: string;
    logoColor: string; // hex for avatar placeholder
    // API source identifiers
    cgId: string;
    llamaId?: string;
    sector: Sector;
    isFullyCurated: boolean;
    // Market data (live from CoinGecko)
    circulatingSupply: number;
    totalSupply: number;
    maxSupply: number | null;
    currentPrice: number;
    marketCap: number;
    fdv: number;
    dailyVolume: number;
    // Tokenomics (curated or estimated)
    unlockEvents: UnlockEvent[];
    supplySchedule: SupplySnapshot[];
    emissions: EmissionSource[];
    dilutionRiskScore: number; // 0–100
    riskBreakdown: RiskBreakdown;
    historicalPriceData: PricePoint[];
    unlockPriceEvents: UnlockPriceEvent[];
    dataConfidence: 'high' | 'medium' | 'estimated';
    lastUpdated: string;
    nextMajorUnlock: {
        date: string;
        amount: number;
        pctOfCirculating: number;
        source: string;
    } | null;
}

// Raw CoinGecko /coins/markets response shape
export interface CoinGeckoMarket {
    id: string;
    symbol: string;
    name: string;
    image: string;
    current_price: number;
    market_cap: number;
    market_cap_rank: number;
    fully_diluted_valuation: number | null;
    total_volume: number;
    price_change_percentage_24h: number;
    circulating_supply: number;
    total_supply: number | null;
    max_supply: number | null;
}
