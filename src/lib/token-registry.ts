/**
 * Static token registry — source of truth for which assets SupplySide tracks.
 * Contains CoinGecko IDs and DeFiLlama slugs for live data fetching.
 * Market data (price, mcap, volume, supply) is fetched at runtime from CoinGecko.
 * Tokenomics detail comes from src/data/curated-unlocks.ts for curated tokens.
 */

import type { Sector } from '@/types/token';

export interface RegistryEntry {
    slug: string;
    name: string;
    ticker: string;
    cgId: string;           // CoinGecko coin ID
    llamaId?: string;       // DeFiLlama emissions slug
    sector: Sector;
    logoColor: string;
}

export const TOKEN_REGISTRY: RegistryEntry[] = [
    // ── L1 Blockchains ─────────────────────────────────────────────────────
    { slug: 'btc', name: 'Bitcoin', ticker: 'BTC', cgId: 'bitcoin', sector: 'L1', logoColor: '#f7931a' },
    { slug: 'eth', name: 'Ethereum', ticker: 'ETH', cgId: 'ethereum', llamaId: 'ethereum', sector: 'L1', logoColor: '#627eea' },
    { slug: 'sol', name: 'Solana', ticker: 'SOL', cgId: 'solana', llamaId: 'solana', sector: 'L1', logoColor: '#9945ff' },
    { slug: 'bnb', name: 'BNB', ticker: 'BNB', cgId: 'binancecoin', sector: 'L1', logoColor: '#f3ba2f' },
    { slug: 'avax', name: 'Avalanche', ticker: 'AVAX', cgId: 'avalanche-2', llamaId: 'avalanche', sector: 'L1', logoColor: '#e84142' },
    { slug: 'dot', name: 'Polkadot', ticker: 'DOT', cgId: 'polkadot', sector: 'L1', logoColor: '#e6007a' },
    { slug: 'atom', name: 'Cosmos', ticker: 'ATOM', cgId: 'cosmos', sector: 'L1', logoColor: '#2e3148' },
    { slug: 'apt', name: 'Aptos', ticker: 'APT', cgId: 'aptos', llamaId: 'aptos', sector: 'L1', logoColor: '#00d4aa' },
    { slug: 'sui', name: 'Sui', ticker: 'SUI', cgId: 'sui', llamaId: 'sui', sector: 'L1', logoColor: '#4da2ff' },
    { slug: 'sei', name: 'Sei', ticker: 'SEI', cgId: 'sei-network', llamaId: 'sei', sector: 'L1', logoColor: '#9d2ef4' },
    { slug: 'tia', name: 'Celestia', ticker: 'TIA', cgId: 'celestia', llamaId: 'celestia', sector: 'L1', logoColor: '#7b2bf9' },
    { slug: 'ton', name: 'Toncoin', ticker: 'TON', cgId: 'the-open-network', sector: 'L1', logoColor: '#0088cc' },
    { slug: 'near', name: 'NEAR Protocol', ticker: 'NEAR', cgId: 'near', sector: 'L1', logoColor: '#00c08b' },
    { slug: 'ada', name: 'Cardano', ticker: 'ADA', cgId: 'cardano', sector: 'L1', logoColor: '#0d1e4e' },
    { slug: 'ftm', name: 'Fantom', ticker: 'FTM', cgId: 'fantom', sector: 'L1', logoColor: '#1969ff' },
    { slug: 'algo', name: 'Algorand', ticker: 'ALGO', cgId: 'algorand', sector: 'L1', logoColor: '#00b4d8' },
    { slug: 'inj', name: 'Injective', ticker: 'INJ', cgId: 'injective-protocol', llamaId: 'injective', sector: 'L1', logoColor: '#00b4d8' },
    { slug: 'hbar', name: 'Hedera', ticker: 'HBAR', cgId: 'hedera-hashgraph', sector: 'L1', logoColor: '#00babc' },
    { slug: 'xlm', name: 'Stellar', ticker: 'XLM', cgId: 'stellar', sector: 'L1', logoColor: '#08b5e5' },

    // ── L2 / Scaling ────────────────────────────────────────────────────────
    { slug: 'arb', name: 'Arbitrum', ticker: 'ARB', cgId: 'arbitrum', llamaId: 'arbitrum', sector: 'L2', logoColor: '#1b4add' },
    { slug: 'op', name: 'Optimism', ticker: 'OP', cgId: 'optimism', llamaId: 'optimism', sector: 'L2', logoColor: '#ff0420' },
    { slug: 'matic', name: 'Polygon', ticker: 'POL', cgId: 'matic-network', llamaId: 'polygon', sector: 'L2', logoColor: '#7b3fe4' },
    { slug: 'strk', name: 'Starknet', ticker: 'STRK', cgId: 'starknet', llamaId: 'starknet', sector: 'L2', logoColor: '#ec796b' },
    { slug: 'zk', name: 'zkSync', ticker: 'ZK', cgId: 'zksync', llamaId: 'zksync-era', sector: 'L2', logoColor: '#1e69ff' },
    { slug: 'imx', name: 'Immutable', ticker: 'IMX', cgId: 'immutable-x', sector: 'L2', logoColor: '#00d6e4' },
    { slug: 'mantle', name: 'Mantle', ticker: 'MNT', cgId: 'mantle', sector: 'L2', logoColor: '#000000' },
    { slug: 'base', name: 'Base (ETH)', ticker: 'ETH', cgId: 'ethereum', sector: 'L2', logoColor: '#0052ff' },
    { slug: 'blast', name: 'Blast', ticker: 'BLAST', cgId: 'blast', sector: 'L2', logoColor: '#fcfc03' },

    // ── DeFi ────────────────────────────────────────────────────────────────
    { slug: 'uni', name: 'Uniswap', ticker: 'UNI', cgId: 'uniswap', llamaId: 'uniswap', sector: 'DeFi', logoColor: '#ff007a' },
    { slug: 'aave', name: 'Aave', ticker: 'AAVE', cgId: 'aave', llamaId: 'aave', sector: 'DeFi', logoColor: '#b6509e' },
    { slug: 'mkr', name: 'Maker', ticker: 'MKR', cgId: 'maker', llamaId: 'makerdao', sector: 'DeFi', logoColor: '#1aab9b' },
    { slug: 'crv', name: 'Curve DAO', ticker: 'CRV', cgId: 'curve-dao-token', llamaId: 'curve', sector: 'DeFi', logoColor: '#3a3a8c' },
    { slug: 'snx', name: 'Synthetix', ticker: 'SNX', cgId: 'havven', llamaId: 'synthetix', sector: 'DeFi', logoColor: '#5fcdf9' },
    { slug: 'gmx', name: 'GMX', ticker: 'GMX', cgId: 'gmx', llamaId: 'gmx', sector: 'DeFi', logoColor: '#04d9d9' },
    { slug: 'ldo', name: 'Lido DAO', ticker: 'LDO', cgId: 'lido-dao', llamaId: 'lido', sector: 'DeFi', logoColor: '#00a3ff' },
    { slug: 'dydx', name: 'dYdX', ticker: 'DYDX', cgId: 'dydx-chain', llamaId: 'dydx', sector: 'DeFi', logoColor: '#6966ff' },
    { slug: 'jup', name: 'Jupiter', ticker: 'JUP', cgId: 'jupiter-exchange-solana', llamaId: 'jupiter', sector: 'DeFi', logoColor: '#c7b272' },
    { slug: 'pendle', name: 'Pendle', ticker: 'PENDLE', cgId: 'pendle', llamaId: 'pendle', sector: 'DeFi', logoColor: '#82e8c9' },
    { slug: 'ondo', name: 'Ondo Finance', ticker: 'ONDO', cgId: 'ondo-finance', llamaId: 'ondo-finance', sector: 'DeFi', logoColor: '#4a74f2' },
    { slug: 'ena', name: 'Ethena', ticker: 'ENA', cgId: 'ethena', llamaId: 'ethena', sector: 'DeFi', logoColor: '#9b7aff' },
    { slug: 'morpho', name: 'Morpho', ticker: 'MORPHO', cgId: 'morpho-org', llamaId: 'morpho', sector: 'DeFi', logoColor: '#2470ff' },
    { slug: 'comp', name: 'Compound', ticker: 'COMP', cgId: 'compound-governance-token', sector: 'DeFi', logoColor: '#00d395' },
    { slug: '1inch', name: '1inch', ticker: '1INCH', cgId: '1inch', sector: 'DeFi', logoColor: '#e8524a' },
    { slug: 'bal', name: 'Balancer', ticker: 'BAL', cgId: 'balancer', llamaId: 'balancer', sector: 'DeFi', logoColor: '#1e1e1e' },
    { slug: 'sushi', name: 'SushiSwap', ticker: 'SUSHI', cgId: 'sushi', sector: 'DeFi', logoColor: '#fa52a0' },
    { slug: 'yfi', name: 'Yearn Finance', ticker: 'YFI', cgId: 'yearn-finance', sector: 'DeFi', logoColor: '#006ae3' },
    { slug: 'rpl', name: 'Rocket Pool', ticker: 'RPL', cgId: 'rocket-pool', sector: 'DeFi', logoColor: '#ff6c20' },

    // ── Infra / Oracle / Interop ─────────────────────────────────────────────
    { slug: 'link', name: 'Chainlink', ticker: 'LINK', cgId: 'chainlink', sector: 'Infra', logoColor: '#2a5ada' },
    { slug: 'pyth', name: 'Pyth Network', ticker: 'PYTH', cgId: 'pyth-network', llamaId: 'pyth-network', sector: 'Infra', logoColor: '#e6dafe' },
    { slug: 'eigen', name: 'EigenLayer', ticker: 'EIGEN', cgId: 'eigenlayer', llamaId: 'eigenlayer', sector: 'Infra', logoColor: '#7cde86' },
    { slug: 'w', name: 'Wormhole', ticker: 'W', cgId: 'wormhole', llamaId: 'wormhole', sector: 'Infra', logoColor: '#6fc8e1' },
    { slug: 'zro', name: 'LayerZero', ticker: 'ZRO', cgId: 'layerzero', llamaId: 'layerzero', sector: 'Infra', logoColor: '#a9a7a7' },
    { slug: 'safe', name: 'Safe', ticker: 'SAFE', cgId: 'safe', llamaId: 'safe', sector: 'Infra', logoColor: '#12ff80' },
    { slug: 'grt', name: 'The Graph', ticker: 'GRT', cgId: 'the-graph', sector: 'Infra', logoColor: '#6747ed' },
    { slug: 'fil', name: 'Filecoin', ticker: 'FIL', cgId: 'filecoin', sector: 'Infra', logoColor: '#0090ff' },
    { slug: 'ar', name: 'Arweave', ticker: 'AR', cgId: 'arweave', sector: 'Infra', logoColor: '#222326' },

    // ── AI ───────────────────────────────────────────────────────────────────
    { slug: 'rndr', name: 'Render', ticker: 'RNDR', cgId: 'render-token', sector: 'AI', logoColor: '#e94040' },
    { slug: 'fet', name: 'Fetch.ai', ticker: 'FET', cgId: 'fetch-ai', sector: 'AI', logoColor: '#1a1a70' },
    { slug: 'io', name: 'io.net', ticker: 'IO', cgId: 'io-net', llamaId: 'io-net', sector: 'AI', logoColor: '#00f5e4' },
    { slug: 'wld', name: 'Worldcoin', ticker: 'WLD', cgId: 'worldcoin-wld', llamaId: 'worldcoin', sector: 'AI', logoColor: '#000000' },
    { slug: 'alt', name: 'AltLayer', ticker: 'ALT', cgId: 'altlayer', llamaId: 'altlayer', sector: 'AI', logoColor: '#ff4c4c' },
    { slug: 'akt', name: 'Akash', ticker: 'AKT', cgId: 'akash-network', sector: 'AI', logoColor: '#e8523a' },

    // ── GameFi / NFT ─────────────────────────────────────────────────────────
    { slug: 'axs', name: 'Axie Infinity', ticker: 'AXS', cgId: 'axie-infinity', sector: 'GameFi', logoColor: '#0055d5' },
    { slug: 'sand', name: 'The Sandbox', ticker: 'SAND', cgId: 'the-sandbox', sector: 'GameFi', logoColor: '#00adef' },
    { slug: 'mana', name: 'Decentraland', ticker: 'MANA', cgId: 'decentraland', sector: 'GameFi', logoColor: '#ff2d55' },
    { slug: 'gala', name: 'Gala', ticker: 'GALA', cgId: 'gala', sector: 'GameFi', logoColor: '#1fc7d4' },
    { slug: 'magic', name: 'Magic (TreasureDAO)', ticker: 'MAGIC', cgId: 'magic', sector: 'GameFi', logoColor: '#dc2626' },

    // ── Meme / Community ────────────────────────────────────────────────────
    { slug: 'doge', name: 'Dogecoin', ticker: 'DOGE', cgId: 'dogecoin', sector: 'Meme', logoColor: '#c3a632' },
    { slug: 'shib', name: 'Shiba Inu', ticker: 'SHIB', cgId: 'shiba-inu', sector: 'Meme', logoColor: '#ff9201' },
    { slug: 'pepe', name: 'Pepe', ticker: 'PEPE', cgId: 'pepe', sector: 'Meme', logoColor: '#00b04f' },
    { slug: 'wif', name: 'dogwifhat', ticker: 'WIF', cgId: 'dogwifcoin', llamaId: 'dogwifhat', sector: 'Meme', logoColor: '#c77aff' },
    { slug: 'bonk', name: 'Bonk', ticker: 'BONK', cgId: 'bonk', sector: 'Meme', logoColor: '#f0a200' },
    { slug: 'floki', name: 'FLOKI', ticker: 'FLOKI', cgId: 'floki', sector: 'Meme', logoColor: '#ff7f00' },
    { slug: 'not', name: 'Notcoin', ticker: 'NOT', cgId: 'notcoin', llamaId: 'notcoin', sector: 'Meme', logoColor: '#e8e8e8' },

    // ── Higher-Risk Recent Launches ─────────────────────────────────────────
    { slug: 'jto', name: 'Jito', ticker: 'JTO', cgId: 'jito-governance-token', llamaId: 'jito', sector: 'DeFi', logoColor: '#95f43d' },
    { slug: 'blur', name: 'Blur', ticker: 'BLUR', cgId: 'blur', llamaId: 'blur', sector: 'DeFi', logoColor: '#ff8700' },
    { slug: 'ethfi', name: 'Ether.fi', ticker: 'ETHFI', cgId: 'ether-fi', llamaId: 'ether-fi', sector: 'DeFi', logoColor: '#8bc6f0' },
    { slug: 'lista', name: 'Lista DAO', ticker: 'LISTA', cgId: 'lista-dao', sector: 'DeFi', logoColor: '#f0c040' },
    { slug: 'rez', name: 'Renzo', ticker: 'REZ', cgId: 'renzo', llamaId: 'renzo', sector: 'DeFi', logoColor: '#c55aff' },
    { slug: 'omni', name: 'Omni Network', ticker: 'OMNI', cgId: 'omni-network', sector: 'Infra', logoColor: '#6e57ff' },
    { slug: 'degen', name: 'Degen', ticker: 'DEGEN', cgId: 'degen-base', sector: 'Meme', logoColor: '#a855f7' },
    { slug: 'brett', name: 'Brett', ticker: 'BRETT', cgId: 'brett-based', sector: 'Meme', logoColor: '#5865f2' },
    { slug: 'bome', name: 'BOOK OF MEME', ticker: 'BOME', cgId: 'book-of-meme', sector: 'Meme', logoColor: '#ff0058' },
    { slug: 'mother', name: 'Mother Iggy', ticker: 'MOTHER', cgId: 'mother-iggy', sector: 'Meme', logoColor: '#e55c8a' },

    // ── CEX Tokens ───────────────────────────────────────────────────────────
    { slug: 'okb', name: 'OKB', ticker: 'OKB', cgId: 'okb', sector: 'Infra', logoColor: '#2b6af5' },
    { slug: 'cro', name: 'Cronos', ticker: 'CRO', cgId: 'crypto-com-chain', sector: 'Infra', logoColor: '#002d74' },
    { slug: 'gt', name: 'Gate Token', ticker: 'GT', cgId: 'gatechain-token', sector: 'Infra', logoColor: '#2354e6' },

    // ── Privacy ──────────────────────────────────────────────────────────────
    { slug: 'xmr', name: 'Monero', ticker: 'XMR', cgId: 'monero', sector: 'Other', logoColor: '#ff6600' },
    { slug: 'zec', name: 'Zcash', ticker: 'ZEC', cgId: 'zcash', sector: 'Other', logoColor: '#f4b728' },
    { slug: 'scrt', name: 'Secret', ticker: 'SCRT', cgId: 'secret', sector: 'Other', logoColor: '#1b1b27' },

    // ── Stablecoins (for context) ────────────────────────────────────────────
    // Note: USDT, USDC, DAI not tracked — no dilution risk by design
];

/** Get a registry entry by its slug */
export function getRegistryEntry(slug: string): RegistryEntry | undefined {
    return TOKEN_REGISTRY.find((e) => e.slug === slug);
}

/** Get a registry entry by its CoinGecko ID */
export function getRegistryByCgId(cgId: string): RegistryEntry | undefined {
    return TOKEN_REGISTRY.find((e) => e.cgId === cgId);
}

/** CoinGecko IDs of all tracked tokens (for batch fetching) */
export const ALL_CG_IDS = TOKEN_REGISTRY.map((e) => e.cgId);

/** Slugs of all tracked tokens */
export const ALL_SLUGS = TOKEN_REGISTRY.map((e) => e.slug);
