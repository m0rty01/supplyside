/**
 * Curated tokenomics data — hand-researched unlock schedules and emissions.
 * These override estimated data from CoinGecko for the listed tokens.
 * Market data (price, mcap) is always fetched live from CoinGecko.
 */

import type { UnlockEvent, EmissionSource, SupplySnapshot, PricePoint, UnlockPriceEvent } from '@/types/token';

export interface CuratedTokenomics {
    description: string;
    unlockEvents: UnlockEvent[];
    emissions: EmissionSource[];
    supplySchedule: SupplySnapshot[];
    historicalPriceData: PricePoint[];
    unlockPriceEvents: UnlockPriceEvent[];
    nextMajorUnlock: { date: string; amount: number; pctOfCirculating: number; source: string } | null;
    dataConfidence: 'high' | 'medium' | 'estimated';
}

export const CURATED_TOKENOMICS: Record<string, CuratedTokenomics> = {
    sui: {
        description: 'Layer 1 by ex-Meta engineers. 10B total supply, only ~3.4B circulating (34%). Massive team/investor vesting cliffs ongoing through 2027.',
        dataConfidence: 'high',
        nextMajorUnlock: { date: '2026-04-01', amount: 64_000_000, pctOfCirculating: 1.9, source: 'investors' },
        unlockEvents: [
            { date: '2026-04-01', amount: 64_000_000, usdValue: 224_000_000, source: 'investors', type: 'cliff', label: 'Series B Investor Cliff' },
            { date: '2026-07-01', amount: 64_000_000, usdValue: 224_000_000, source: 'investors', type: 'cliff', label: 'Series B Q3 Tranche' },
            { date: '2026-10-01', amount: 80_000_000, usdValue: 280_000_000, source: 'team', type: 'cliff', label: 'Core Team Cliff' },
            { date: '2027-01-01', amount: 80_000_000, usdValue: 280_000_000, source: 'team', type: 'cliff', label: 'Core Team Year 3' },
            { date: '2027-04-01', amount: 120_000_000, usdValue: 420_000_000, source: 'foundation', type: 'cliff', label: 'Foundation Reserve' },
        ],
        emissions: [
            { label: 'Staking Rewards', annualTokens: 180_000_000, annualInflationPct: 5.3 },
            { label: 'Ecosystem Growth', annualTokens: 120_000_000, annualInflationPct: 3.5 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 3_400_000_000, newSupplyAdded: 25_000_000 },
            { month: '2026-04', circulatingSupply: 3_489_000_000, newSupplyAdded: 89_000_000 },
            { month: '2026-07', circulatingSupply: 3_578_000_000, newSupplyAdded: 89_000_000 },
            { month: '2026-10', circulatingSupply: 3_683_000_000, newSupplyAdded: 105_000_000 },
            { month: '2027-01', circulatingSupply: 3_788_000_000, newSupplyAdded: 105_000_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 3.8 }, { date: '2025-06-01', price: 3.2 },
            { date: '2025-09-01', price: 2.9 }, { date: '2025-12-01', price: 4.1 },
            { date: '2026-01-01', price: 3.7 }, { date: '2026-02-01', price: 3.5 },
        ],
        unlockPriceEvents: [
            { date: '2025-05-01', unlockAmount: 64_000_000, unlockPct: 1.9, priceAtUnlock: 3.5, priceAfter30Days: 3.2, drawdownPct: -8.6 },
        ],
    },

    tia: {
        description: 'Celestia modular DA layer. Only 38% circulating from 1B total. Staking inflation + team/investor vesting create extreme ongoing dilution.',
        dataConfidence: 'high',
        nextMajorUnlock: { date: '2026-04-01', amount: 83_000_000, pctOfCirculating: 21.8, source: 'investors' },
        unlockEvents: [
            { date: '2026-04-01', amount: 83_000_000, usdValue: 291_000_000, source: 'investors', type: 'cliff', label: 'Series A/B Investor Cliff' },
            { date: '2026-10-01', amount: 51_000_000, usdValue: 179_000_000, source: 'team', type: 'cliff', label: 'Core Contributor Cliff' },
            { date: '2027-04-01', amount: 83_000_000, usdValue: 291_000_000, source: 'investors', type: 'cliff', label: 'Investor Year 3' },
        ],
        emissions: [
            { label: 'Staking Inflation (initial ~8%)', annualTokens: 30_000_000, annualInflationPct: 7.9 },
            { label: 'Ecosystem & R&D Reserve', annualTokens: 18_000_000, annualInflationPct: 4.7 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 380_000_000, newSupplyAdded: 3_000_000 },
            { month: '2026-04', circulatingSupply: 466_000_000, newSupplyAdded: 86_000_000 },
            { month: '2026-07', circulatingSupply: 475_000_000, newSupplyAdded: 9_000_000 },
            { month: '2026-10', circulatingSupply: 529_000_000, newSupplyAdded: 54_000_000 },
            { month: '2027-04', circulatingSupply: 618_000_000, newSupplyAdded: 89_000_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 5.2 }, { date: '2025-06-01', price: 4.1 },
            { date: '2025-09-01', price: 3.8 }, { date: '2025-12-01', price: 4.6 },
            { date: '2026-01-01', price: 3.9 }, { date: '2026-02-01', price: 3.5 },
        ],
        unlockPriceEvents: [
            { date: '2024-10-31', unlockAmount: 180_000_000, unlockPct: 50.2, priceAtUnlock: 6.8, priceAfter30Days: 4.8, drawdownPct: -29.4 },
        ],
    },

    strk: {
        description: 'StarkNet L2. 10B supply, only 1.8B circulating (18%). Controversial foundation self-allocation; recurring investor cliffs through 2027.',
        dataConfidence: 'high',
        nextMajorUnlock: { date: '2026-04-15', amount: 64_000_000, pctOfCirculating: 3.6, source: 'investors' },
        unlockEvents: [
            { date: '2026-04-15', amount: 64_000_000, usdValue: 64_000_000, source: 'investors', type: 'cliff', label: 'Investor Monthly Tranche' },
            { date: '2026-07-15', amount: 64_000_000, usdValue: 64_000_000, source: 'investors', type: 'cliff', label: 'Investor Q3 Tranche' },
            { date: '2026-10-15', amount: 120_000_000, usdValue: 120_000_000, source: 'foundation', type: 'cliff', label: 'StarkWare Foundation Cliff' },
            { date: '2027-01-15', amount: 80_000_000, usdValue: 80_000_000, source: 'team', type: 'cliff', label: 'Team Vesting Year 3' },
        ],
        emissions: [
            { label: 'DeFi Staking Provisions', annualTokens: 320_000_000, annualInflationPct: 17.8 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 1_800_000_000, newSupplyAdded: 60_000_000 },
            { month: '2026-04', circulatingSupply: 1_924_000_000, newSupplyAdded: 124_000_000 },
            { month: '2026-10', circulatingSupply: 2_172_000_000, newSupplyAdded: 128_000_000 },
            { month: '2027-01', circulatingSupply: 2_332_000_000, newSupplyAdded: 160_000_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 0.42 }, { date: '2025-06-01', price: 0.34 },
            { date: '2025-09-01', price: 0.29 }, { date: '2025-12-01', price: 0.38 },
            { date: '2026-01-01', price: 0.31 }, { date: '2026-02-01', price: 0.28 },
        ],
        unlockPriceEvents: [
            { date: '2024-06-15', unlockAmount: 64_000_000, unlockPct: 5.8, priceAtUnlock: 1.22, priceAfter30Days: 0.78, drawdownPct: -36.1 },
        ],
    },

    wld: {
        description: 'Worldcoin identity + AI project. Aggressive 15% max annualized inflation; quarterly team/investor cliffs create continuous supply pressure.',
        dataConfidence: 'high',
        nextMajorUnlock: { date: '2026-03-24', amount: 75_000_000, pctOfCirculating: 5.4, source: 'investors' },
        unlockEvents: [
            { date: '2026-03-24', amount: 75_000_000, usdValue: 225_000_000, source: 'investors', type: 'cliff', label: 'TFH Investor Quarterly' },
            { date: '2026-06-24', amount: 75_000_000, usdValue: 225_000_000, source: 'investors', type: 'cliff', label: 'TFH Investor Q2' },
            { date: '2026-09-24', amount: 75_000_000, usdValue: 225_000_000, source: 'team', type: 'cliff', label: 'Tools for Humanity Team' },
            { date: '2026-12-24', amount: 100_000_000, usdValue: 300_000_000, source: 'foundation', type: 'cliff', label: 'Worldcoin Foundation Reserve' },
        ],
        emissions: [
            { label: 'User Grants (Orb verification)', annualTokens: 200_000_000, annualInflationPct: 14.3 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 1_400_000_000, newSupplyAdded: 80_000_000 },
            { month: '2026-06', circulatingSupply: 1_555_000_000, newSupplyAdded: 155_000_000 },
            { month: '2026-09', circulatingSupply: 1_710_000_000, newSupplyAdded: 155_000_000 },
            { month: '2026-12', circulatingSupply: 1_965_000_000, newSupplyAdded: 255_000_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 2.8 }, { date: '2025-06-01', price: 1.9 },
            { date: '2025-09-01', price: 2.4 }, { date: '2025-12-01', price: 3.1 },
            { date: '2026-01-01', price: 2.7 }, { date: '2026-02-01', price: 3.0 },
        ],
        unlockPriceEvents: [
            { date: '2024-06-24', unlockAmount: 200_000_000, unlockPct: 37.9, priceAtUnlock: 4.8, priceAfter30Days: 1.8, drawdownPct: -62.5 },
        ],
    },

    zk: {
        description: 'zkSync native token. 21B cap but only 17.5% circulating at launch. Team (17.5%) & investors (17.2%) locked until 2025–2026 cliffs.',
        dataConfidence: 'high',
        nextMajorUnlock: { date: '2026-06-17', amount: 700_000_000, pctOfCirculating: 16.3, source: 'investors' },
        unlockEvents: [
            { date: '2026-06-17', amount: 700_000_000, usdValue: 245_000_000, source: 'investors', type: 'cliff', label: 'Investor 1-Year Cliff' },
            { date: '2026-06-17', amount: 700_000_000, usdValue: 245_000_000, source: 'team', type: 'cliff', label: 'Team 1-Year Cliff' },
            { date: '2026-12-17', amount: 400_000_000, usdValue: 140_000_000, source: 'ecosystem', type: 'linear', label: 'Ecosystem Linear Vest' },
            { date: '2027-06-17', amount: 700_000_000, usdValue: 245_000_000, source: 'investors', type: 'cliff', label: 'Investor Year 2' },
        ],
        emissions: [
            { label: 'Ecosystem & Community Incentives', annualTokens: 840_000_000, annualInflationPct: 19.5 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 4_300_000_000, newSupplyAdded: 70_000_000 },
            { month: '2026-06', circulatingSupply: 5_770_000_000, newSupplyAdded: 1_470_000_000 },
            { month: '2026-09', circulatingSupply: 6_070_000_000, newSupplyAdded: 300_000_000 },
            { month: '2026-12', circulatingSupply: 6_470_000_000, newSupplyAdded: 400_000_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 0.18 }, { date: '2025-06-01', price: 0.12 },
            { date: '2025-09-01', price: 0.10 }, { date: '2025-12-01', price: 0.14 },
            { date: '2026-01-01', price: 0.12 }, { date: '2026-02-01', price: 0.10 },
        ],
        unlockPriceEvents: [
            { date: '2024-08-05', unlockAmount: 695_000_000, unlockPct: 18.7, priceAtUnlock: 0.22, priceAfter30Days: 0.14, drawdownPct: -36.4 },
        ],
    },

    eigen: {
        description: 'EigenLayer restaking protocol. 1.67B supply; stakedrop vesting + investor unlocks create sustained sell pressure through 2026–2027.',
        dataConfidence: 'high',
        nextMajorUnlock: { date: '2026-09-29', amount: 55_000_000, pctOfCirculating: 14.5, source: 'investors' },
        unlockEvents: [
            { date: '2026-09-29', amount: 55_000_000, usdValue: 99_000_000, source: 'investors', type: 'cliff', label: 'Series A Investor Unlock' },
            { date: '2026-09-29', amount: 30_000_000, usdValue: 54_000_000, source: 'team', type: 'cliff', label: 'Team Cliff Year 1' },
            { date: '2027-03-29', amount: 55_000_000, usdValue: 99_000_000, source: 'investors', type: 'linear', label: 'Investor Linear Phase' },
            { date: '2027-09-29', amount: 40_000_000, usdValue: 72_000_000, source: 'team', type: 'cliff', label: 'Team Year 2 Cliff' },
        ],
        emissions: [
            { label: 'Ecosystem Stakedrop', annualTokens: 50_000_000, annualInflationPct: 13.2 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 380_000_000, newSupplyAdded: 4_000_000 },
            { month: '2026-09', circulatingSupply: 469_000_000, newSupplyAdded: 89_000_000 },
            { month: '2027-03', circulatingSupply: 524_000_000, newSupplyAdded: 55_000_000 },
            { month: '2027-09', circulatingSupply: 564_000_000, newSupplyAdded: 40_000_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 2.8 }, { date: '2025-06-01', price: 2.1 },
            { date: '2025-09-01', price: 1.8 }, { date: '2025-12-01', price: 2.4 },
            { date: '2026-01-01', price: 2.0 }, { date: '2026-02-01', price: 1.8 },
        ],
        unlockPriceEvents: [],
    },

    jup: {
        description: 'Jupiter DEX aggregator on Solana. 10B total, 3.35B circulating. 40% community + 20% team vesting; moderate unlock pressure.',
        dataConfidence: 'high',
        nextMajorUnlock: { date: '2026-06-01', amount: 250_000_000, pctOfCirculating: 7.5, source: 'team' },
        unlockEvents: [
            { date: '2026-06-01', amount: 250_000_000, usdValue: 125_000_000, source: 'team', type: 'cliff', label: 'Team & Advisor Year 2' },
            { date: '2026-12-01', amount: 200_000_000, usdValue: 100_000_000, source: 'ecosystem', type: 'cliff', label: 'Strategic Reserve' },
            { date: '2027-06-01', amount: 250_000_000, usdValue: 125_000_000, source: 'team', type: 'cliff', label: 'Team Year 3' },
        ],
        emissions: [
            { label: 'Community Liquidity Rewards', annualTokens: 400_000_000, annualInflationPct: 11.9 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 3_350_000_000, newSupplyAdded: 33_000_000 },
            { month: '2026-06', circulatingSupply: 3_633_000_000, newSupplyAdded: 283_000_000 },
            { month: '2026-12', circulatingSupply: 3_933_000_000, newSupplyAdded: 300_000_000 },
            { month: '2027-06', circulatingSupply: 4_283_000_000, newSupplyAdded: 350_000_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 0.72 }, { date: '2025-06-01', price: 0.54 },
            { date: '2025-09-01', price: 0.61 }, { date: '2025-12-01', price: 0.78 },
            { date: '2026-01-01', price: 0.65 }, { date: '2026-02-01', price: 0.50 },
        ],
        unlockPriceEvents: [
            { date: '2025-01-31', unlockAmount: 1_000_000_000, unlockPct: 33.3, priceAtUnlock: 0.88, priceAfter30Days: 0.72, drawdownPct: -18.2 },
        ],
    },

    ondo: {
        description: 'RWA tokenization platform. 10B supply, only 14.4% circulating. Investor unlocks run through 2028 creating persistent, large dilution.',
        dataConfidence: 'high',
        nextMajorUnlock: { date: '2026-06-15', amount: 240_000_000, pctOfCirculating: 16.7, source: 'investors' },
        unlockEvents: [
            { date: '2026-06-15', amount: 240_000_000, usdValue: 288_000_000, source: 'investors', type: 'cliff', label: 'Series A Investor Cliff' },
            { date: '2026-12-15', amount: 240_000_000, usdValue: 288_000_000, source: 'investors', type: 'cliff', label: 'Investor Year 2 Cliff' },
            { date: '2027-06-15', amount: 180_000_000, usdValue: 216_000_000, source: 'team', type: 'cliff', label: 'Team Year 3 Cliff' },
            { date: '2028-01-15', amount: 160_000_000, usdValue: 192_000_000, source: 'investors', type: 'cliff', label: 'Final Investor Tranche' },
        ],
        emissions: [
            { label: 'Protocol Growth Incentives', annualTokens: 80_000_000, annualInflationPct: 5.6 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 1_440_000_000, newSupplyAdded: 7_000_000 },
            { month: '2026-06', circulatingSupply: 1_687_000_000, newSupplyAdded: 247_000_000 },
            { month: '2026-12', circulatingSupply: 1_934_000_000, newSupplyAdded: 247_000_000 },
            { month: '2027-06', circulatingSupply: 2_121_000_000, newSupplyAdded: 187_000_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 1.42 }, { date: '2025-06-01', price: 1.08 },
            { date: '2025-09-01', price: 0.98 }, { date: '2025-12-01', price: 1.35 },
            { date: '2026-01-01', price: 1.20 }, { date: '2026-02-01', price: 1.20 },
        ],
        unlockPriceEvents: [],
    },

    ena: {
        description: 'Ethena synthetic dollar protocol. 15B supply, ~19% circulating. Foundation/team/investors vesting + protocol emissions create persistent pressure.',
        dataConfidence: 'high',
        nextMajorUnlock: { date: '2026-04-02', amount: 250_000_000, pctOfCirculating: 8.9, source: 'investors' },
        unlockEvents: [
            { date: '2026-04-02', amount: 250_000_000, usdValue: 200_000_000, source: 'investors', type: 'cliff', label: 'Investor Year 1 Cliff' },
            { date: '2026-07-02', amount: 150_000_000, usdValue: 120_000_000, source: 'team', type: 'cliff', label: 'Team Year 1 Cliff' },
            { date: '2026-10-02', amount: 250_000_000, usdValue: 200_000_000, source: 'investors', type: 'cliff', label: 'Investor Q3 Tranche' },
            { date: '2027-04-02', amount: 200_000_000, usdValue: 160_000_000, source: 'team', type: 'cliff', label: 'Team Year 2' },
        ],
        emissions: [
            { label: 'sENA Staking Rewards', annualTokens: 300_000_000, annualInflationPct: 10.7 },
            { label: 'Protocol Growth Fund', annualTokens: 150_000_000, annualInflationPct: 5.4 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 2_800_000_000, newSupplyAdded: 38_000_000 },
            { month: '2026-04', circulatingSupply: 3_088_000_000, newSupplyAdded: 288_000_000 },
            { month: '2026-07', circulatingSupply: 3_276_000_000, newSupplyAdded: 188_000_000 },
            { month: '2026-10', circulatingSupply: 3_564_000_000, newSupplyAdded: 288_000_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 1.02 }, { date: '2025-06-01', price: 0.78 },
            { date: '2025-09-01', price: 0.68 }, { date: '2025-12-01', price: 0.92 },
            { date: '2026-01-01', price: 0.82 }, { date: '2026-02-01', price: 0.80 },
        ],
        unlockPriceEvents: [],
    },

    jto: {
        description: 'Jito MEV + liquid staking on Solana. 44.5% circulating from 1B supply. Ecosystem (34.5%), investor (13.5%), and team (8%) vesting ongoing.',
        dataConfidence: 'medium',
        nextMajorUnlock: { date: '2026-12-07', amount: 20_000_000, pctOfCirculating: 4.5, source: 'investors' },
        unlockEvents: [
            { date: '2026-12-07', amount: 20_000_000, usdValue: 60_000_000, source: 'investors', type: 'cliff', label: 'Investor Year 2 Cliff' },
            { date: '2027-06-07', amount: 25_000_000, usdValue: 75_000_000, source: 'team', type: 'cliff', label: 'Team Year 3' },
            { date: '2027-12-07', amount: 20_000_000, usdValue: 60_000_000, source: 'investors', type: 'cliff', label: 'Final Investor Tranche' },
        ],
        emissions: [
            { label: 'Ecosystem Incentives', annualTokens: 30_000_000, annualInflationPct: 6.7 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 445_000_000, newSupplyAdded: 2_500_000 },
            { month: '2026-12', circulatingSupply: 467_500_000, newSupplyAdded: 22_500_000 },
            { month: '2027-06', circulatingSupply: 495_000_000, newSupplyAdded: 27_500_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 3.8 }, { date: '2025-06-01', price: 2.9 },
            { date: '2025-09-01', price: 3.2 }, { date: '2025-12-01', price: 4.1 },
            { date: '2026-01-01', price: 3.5 }, { date: '2026-02-01', price: 3.0 },
        ],
        unlockPriceEvents: [],
    },

    pyth: {
        description: 'Pyth oracle network. 10B supply, ~35% circulating. Protocol + contributor grants release ongoing; private sale vesting through 2026.',
        dataConfidence: 'medium',
        nextMajorUnlock: { date: '2026-05-20', amount: 250_000_000, pctOfCirculating: 7.1, source: 'investors' },
        unlockEvents: [
            { date: '2026-05-20', amount: 250_000_000, usdValue: 87_500_000, source: 'investors', type: 'cliff', label: 'Private Sale Year 2' },
            { date: '2026-11-20', amount: 200_000_000, usdValue: 70_000_000, source: 'ecosystem', type: 'cliff', label: 'Ecosystem Growth' },
            { date: '2027-05-20', amount: 250_000_000, usdValue: 87_500_000, source: 'investors', type: 'cliff', label: 'Private Sale Year 3' },
        ],
        emissions: [
            { label: 'Publisher Rewards', annualTokens: 200_000_000, annualInflationPct: 5.7 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 3_500_000_000, newSupplyAdded: 16_000_000 },
            { month: '2026-05', circulatingSupply: 3_766_000_000, newSupplyAdded: 266_000_000 },
            { month: '2026-11', circulatingSupply: 3_982_000_000, newSupplyAdded: 216_000_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 0.52 }, { date: '2025-06-01', price: 0.38 },
            { date: '2025-09-01', price: 0.31 }, { date: '2025-12-01', price: 0.42 },
            { date: '2026-01-01', price: 0.36 }, { date: '2026-02-01', price: 0.35 },
        ],
        unlockPriceEvents: [],
    },

    blur: {
        description: 'NFT marketplace incentive token. 3B total, ~50% circulating. Marketplace rewards emission continuously creating sell pressure.',
        dataConfidence: 'medium',
        nextMajorUnlock: { date: '2026-04-01', amount: 60_000_000, pctOfCirculating: 4.0, source: 'ecosystem' },
        unlockEvents: [
            { date: '2026-04-01', amount: 60_000_000, usdValue: 18_000_000, source: 'ecosystem', type: 'linear', label: 'Marketplace Rewards Q2' },
            { date: '2026-07-01', amount: 60_000_000, usdValue: 18_000_000, source: 'ecosystem', type: 'linear', label: 'Marketplace Rewards Q3' },
            { date: '2026-10-01', amount: 80_000_000, usdValue: 24_000_000, source: 'investors', type: 'cliff', label: 'Investor Cliff' },
        ],
        emissions: [
            { label: 'Marketplace Bidding Rewards', annualTokens: 240_000_000, annualInflationPct: 16.0 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 1_500_000_000, newSupplyAdded: 20_000_000 },
            { month: '2026-06', circulatingSupply: 1_640_000_000, newSupplyAdded: 140_000_000 },
            { month: '2026-10', circulatingSupply: 1_800_000_000, newSupplyAdded: 160_000_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 0.38 }, { date: '2025-06-01', price: 0.25 },
            { date: '2025-09-01', price: 0.21 }, { date: '2025-12-01', price: 0.34 },
            { date: '2026-01-01', price: 0.28 }, { date: '2026-02-01', price: 0.30 },
        ],
        unlockPriceEvents: [],
    },

    w: {
        description: 'Wormhole interoperability protocol. 10B supply, ~36% circulating. Large ecosystem reserve + investor vesting creates high ongoing dilution.',
        dataConfidence: 'medium',
        nextMajorUnlock: { date: '2026-04-03', amount: 350_000_000, pctOfCirculating: 9.7, source: 'investors' },
        unlockEvents: [
            { date: '2026-04-03', amount: 350_000_000, usdValue: 105_000_000, source: 'investors', type: 'cliff', label: 'Investor Year 2 Cliff' },
            { date: '2026-10-03', amount: 250_000_000, usdValue: 75_000_000, source: 'ecosystem', type: 'cliff', label: 'Ecosystem Reserve' },
            { date: '2027-04-03', amount: 200_000_000, usdValue: 60_000_000, source: 'team', type: 'cliff', label: 'Team Year 3' },
        ],
        emissions: [
            { label: 'Network Contributor Rewards', annualTokens: 200_000_000, annualInflationPct: 5.6 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 3_600_000_000, newSupplyAdded: 17_000_000 },
            { month: '2026-04', circulatingSupply: 3_967_000_000, newSupplyAdded: 367_000_000 },
            { month: '2026-10', circulatingSupply: 4_234_000_000, newSupplyAdded: 267_000_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 0.48 }, { date: '2025-06-01', price: 0.31 },
            { date: '2025-09-01', price: 0.28 }, { date: '2025-12-01', price: 0.38 },
            { date: '2026-01-01', price: 0.32 }, { date: '2026-02-01', price: 0.30 },
        ],
        unlockPriceEvents: [],
    },

    morpho: {
        description: 'Morpho modular lending protocol. ~300M supply, large foundation reserve still locked. Protocol incentives + investor vesting ongoing.',
        dataConfidence: 'medium',
        nextMajorUnlock: { date: '2026-05-01', amount: 15_000_000, pctOfCirculating: 5.0, source: 'investors' },
        unlockEvents: [
            { date: '2026-05-01', amount: 15_000_000, usdValue: 30_000_000, source: 'investors', type: 'cliff', label: 'Investor Cliff' },
            { date: '2026-11-01', amount: 20_000_000, usdValue: 40_000_000, source: 'foundation', type: 'cliff', label: 'Foundation Reserve' },
            { date: '2027-05-01', amount: 15_000_000, usdValue: 30_000_000, source: 'team', type: 'cliff', label: 'Team Year 3' },
        ],
        emissions: [
            { label: 'Protocol Liquidity Incentives', annualTokens: 30_000_000, annualInflationPct: 10.0 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 300_000_000, newSupplyAdded: 2_500_000 },
            { month: '2026-05', circulatingSupply: 317_500_000, newSupplyAdded: 17_500_000 },
            { month: '2026-11', circulatingSupply: 340_000_000, newSupplyAdded: 22_500_000 },
        ],
        historicalPriceData: [
            { date: '2025-06-01', price: 2.4 }, { date: '2025-09-01', price: 1.8 },
            { date: '2025-12-01', price: 2.4 }, { date: '2026-01-01', price: 2.1 },
            { date: '2026-02-01', price: 2.0 },
        ],
        unlockPriceEvents: [],
    },

    inj: {
        description: 'Injective L1 DEX chain. Deflationary burn mechanism partially offsets staking inflation. Moderate ongoing unlock from ecosystem fund.',
        dataConfidence: 'medium',
        nextMajorUnlock: { date: '2026-04-01', amount: 3_000_000, pctOfCirculating: 1.0, source: 'ecosystem' },
        unlockEvents: [
            { date: '2026-04-01', amount: 3_000_000, usdValue: 45_000_000, source: 'ecosystem', type: 'linear', label: 'Ecosystem Fund Monthly' },
            { date: '2026-07-01', amount: 3_000_000, usdValue: 45_000_000, source: 'ecosystem', type: 'linear', label: 'Ecosystem Fund Q3' },
        ],
        emissions: [
            { label: 'Staking Inflation', annualTokens: 8_000_000, annualInflationPct: 2.7 },
            { label: 'Ecosystem Grants', annualTokens: 6_000_000, annualInflationPct: 2.0 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 300_000_000, newSupplyAdded: 1_200_000 },
            { month: '2026-06', circulatingSupply: 303_600_000, newSupplyAdded: 3_600_000 },
            { month: '2026-12', circulatingSupply: 310_800_000, newSupplyAdded: 7_200_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 22.0 }, { date: '2025-06-01', price: 17.0 },
            { date: '2025-09-01', price: 14.0 }, { date: '2025-12-01', price: 20.0 },
            { date: '2026-01-01', price: 16.5 }, { date: '2026-02-01', price: 15.0 },
        ],
        unlockPriceEvents: [],
    },

    safe: {
        description: 'Safe multisig infrastructure. Large foundation reserve majority locked. Low inflation but significant future community distribution scheduled.',
        dataConfidence: 'medium',
        nextMajorUnlock: { date: '2026-09-01', amount: 20_000_000, pctOfCirculating: 5.0, source: 'foundation' },
        unlockEvents: [
            { date: '2026-09-01', amount: 20_000_000, usdValue: 28_000_000, source: 'foundation', type: 'cliff', label: 'Community Distribution' },
            { date: '2027-03-01', amount: 20_000_000, usdValue: 28_000_000, source: 'ecosystem', type: 'cliff', label: 'Ecosystem Grants' },
        ],
        emissions: [
            { label: 'Community Governance Incentives', annualTokens: 15_000_000, annualInflationPct: 3.8 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 400_000_000, newSupplyAdded: 1_500_000 },
            { month: '2026-09', circulatingSupply: 422_000_000, newSupplyAdded: 22_000_000 },
            { month: '2027-03', circulatingSupply: 444_000_000, newSupplyAdded: 22_000_000 },
        ],
        historicalPriceData: [
            { date: '2025-06-01', price: 1.8 }, { date: '2025-09-01', price: 1.4 },
            { date: '2025-12-01', price: 1.9 }, { date: '2026-01-01', price: 1.6 },
            { date: '2026-02-01', price: 1.4 },
        ],
        unlockPriceEvents: [],
    },

    ethfi: {
        description: 'Ether.fi liquid restaking. ~30% circulating. Investor cliffs in 2026 will nearly double circulating supply — extreme dilution risk.',
        dataConfidence: 'medium',
        nextMajorUnlock: { date: '2026-03-04', amount: 110_000_000, pctOfCirculating: 16.1, source: 'investors' },
        unlockEvents: [
            { date: '2026-03-04', amount: 110_000_000, usdValue: 132_000_000, source: 'investors', type: 'cliff', label: 'Investor 1-Year Cliff' },
            { date: '2026-03-04', amount: 90_000_000, usdValue: 108_000_000, source: 'team', type: 'cliff', label: 'Team 1-Year Cliff' },
            { date: '2026-09-04', amount: 80_000_000, usdValue: 96_000_000, source: 'ecosystem', type: 'cliff', label: 'Ecosystem Reserve' },
            { date: '2027-03-04', amount: 80_000_000, usdValue: 96_000_000, source: 'investors', type: 'linear', label: 'Investor Linear Year 2' },
        ],
        emissions: [
            { label: 'Staking Rewards', annualTokens: 40_000_000, annualInflationPct: 5.9 },
        ],
        supplySchedule: [
            { month: '2026-03', circulatingSupply: 683_000_000, newSupplyAdded: 200_000_000 },
            { month: '2026-06', circulatingSupply: 703_000_000, newSupplyAdded: 20_000_000 },
            { month: '2026-09', circulatingSupply: 793_000_000, newSupplyAdded: 90_000_000 },
        ],
        historicalPriceData: [
            { date: '2025-03-01', price: 3.1 }, { date: '2025-06-01', price: 1.8 },
            { date: '2025-09-01', price: 1.4 }, { date: '2025-12-01', price: 1.9 },
            { date: '2026-01-01', price: 1.5 }, { date: '2026-02-01', price: 1.2 },
        ],
        unlockPriceEvents: [
            { date: '2025-03-04', unlockAmount: 100_000_000, unlockPct: 29.7, priceAtUnlock: 3.8, priceAfter30Days: 3.1, drawdownPct: -18.4 },
        ],
    },
};
