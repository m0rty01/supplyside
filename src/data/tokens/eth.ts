import type { Token } from '@/types/token';

export const eth: Token = {
    slug: 'eth',
    name: 'Ethereum',
    ticker: 'ETH',
    cgId: 'ethereum',
    llamaId: 'ethereum',
    sector: 'L1',
    isFullyCurated: true,
    description:
        'The dominant smart contract platform. Post-Merge issuance is minimal (~0.27% annually) with no vesting unlocks. The benchmark for low supply-side risk in crypto.',
    logoColor: '#627eea',
    circulatingSupply: 120_270_000,
    totalSupply: 120_270_000,
    maxSupply: null,
    currentPrice: 2_410,
    marketCap: 289_850_700_000,
    fdv: 289_850_700_000,
    dailyVolume: 12_400_000_000,
    dataConfidence: 'high',
    lastUpdated: '2026-02-27',
    nextMajorUnlock: null,
    unlockEvents: [], // No vesting unlocks
    supplySchedule: [
        { month: '2025-03', circulatingSupply: 120_090_000, newSupplyAdded: 28_000 },
        { month: '2025-06', circulatingSupply: 120_140_000, newSupplyAdded: 27_500 },
        { month: '2025-09', circulatingSupply: 120_190_000, newSupplyAdded: 27_000 },
        { month: '2025-12', circulatingSupply: 120_240_000, newSupplyAdded: 26_500 },
        { month: '2026-02', circulatingSupply: 120_270_000, newSupplyAdded: 26_000 },
        { month: '2026-05', circulatingSupply: 120_300_000, newSupplyAdded: 25_500 },
        { month: '2026-08', circulatingSupply: 120_330_000, newSupplyAdded: 25_000 },
        { month: '2026-11', circulatingSupply: 120_360_000, newSupplyAdded: 24_500 },
        { month: '2027-02', circulatingSupply: 120_390_000, newSupplyAdded: 24_000 },
        { month: '2028-02', circulatingSupply: 120_470_000, newSupplyAdded: 23_000 },
    ],
    emissions: [
        { label: 'Validator Issuance (Post-Merge)', annualTokens: 325_000, annualInflationPct: 0.27 },
    ],
    dilutionRiskScore: 8,
    riskBreakdown: {
        forwardSupplyGrowth: {
            score: 1,
            value: 0.27,
            explanation:
                'Supply grows by just 0.27% annually via validator issuance. EIP-1559 burn partially offsets this in high-activity periods.',
        },
        unlockConcentration: {
            score: 0,
            value: 0,
            explanation:
                'No vesting unlocks exist. ETH has no founding team allocations or investor cliffs — the benchmark for unlock risk.',
        },
        emissionsVelocity: {
            score: 0,
            value: 0.01,
            explanation:
                'Annual issuance represents 0.01% of annual trading volume — negligible impact on price from supply alone.',
        },
        historicalAbsorption: {
            score: 7,
            value: -8.2,
            explanation:
                'Price drawdowns correlated with macro/market events, not supply events. No unlock-specific historical drawdowns to measure.',
        },
        total: 8,
        level: 'low',
    },
    historicalPriceData: [
        { date: '2025-03-01', price: 2_180 },
        { date: '2025-04-01', price: 2_050 },
        { date: '2025-05-01', price: 2_340 },
        { date: '2025-06-01', price: 2_410 },
        { date: '2025-07-01', price: 2_680 },
        { date: '2025-08-01', price: 2_850 },
        { date: '2025-09-01', price: 2_720 },
        { date: '2025-10-01', price: 2_610 },
        { date: '2025-11-01', price: 2_740 },
        { date: '2025-12-01', price: 2_920 },
        { date: '2026-01-01', price: 2_640 },
        { date: '2026-02-01', price: 2_410 },
    ],
    unlockPriceEvents: [],
};
