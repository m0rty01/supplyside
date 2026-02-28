/**
 * DeFiLlama public API client — no API key required for these endpoints.
 * For the full Emissions API, a Pro key is needed (set DEFILLAMA_API_KEY).
 * Docs: https://defillama.com/docs/api
 */

const LLAMA_BASE = 'https://api.llama.fi';
const LLAMA_DATASETS = 'https://defillama-datasets.llama.fi';

export interface LlamaProtocol {
    id: string;
    name: string;
    slug: string;
    gecko_id: string | null;
    tvl: number;
    category: string;
    chains: string[];
    symbol: string;
}

export interface LlamaUnlockEvent {
    timestamp: number; // unix seconds
    amount: number;    // in tokens (raw, may need fromTokens conversion)
    noOfTokens?: number[];
}

export interface LlamaUnlockData {
    token: string;
    name: string;
    gecko_id: string;
    totalLocked: number;
    tge?: number; // Token Generation Event timestamp
    events?: LlamaUnlockEvent[];
    categories?: Record<string, { team?: boolean; investors?: boolean;[key: string]: unknown }>;
}

async function llamaFetch<T>(url: string, revalidate = 3600): Promise<T | null> {
    try {
        const res = await fetch(url, { next: { revalidate } });
        if (!res.ok) return null;
        return res.json() as Promise<T>;
    } catch {
        return null;
    }
}

/**
 * Fetch all tracked protocols from DeFiLlama (free, no key).
 * Returns ~3000 protocols with their CoinGecko ID mappings.
 */
export async function getProtocols(): Promise<LlamaProtocol[]> {
    const data = await llamaFetch<LlamaProtocol[]>(`${LLAMA_BASE}/protocols`, 3600);
    return data ?? [];
}

/**
 * Fetch raw unlock/emission data for a protocol from DeFiLlama's public dataset.
 * This is the same data backing defillama.com/unlocks — free, no Pro key required.
 */
export async function getUnlockData(llamaSlug: string): Promise<LlamaUnlockData | null> {
    return llamaFetch<LlamaUnlockData>(
        `${LLAMA_DATASETS}/unlocks/${llamaSlug}.json`,
        3600
    );
}

/**
 * Batch-fetch current prices using DeFiLlama's price API (free, no key).
 * Format: "coingecko:bitcoin", "coingecko:ethereum", etc.
 */
export async function getCoinPrices(cgIds: string[]): Promise<Record<string, { price: number; timestamp: number }>> {
    const coins = cgIds.map((id) => `coingecko:${id}`).join(',');
    const data = await llamaFetch<{ coins: Record<string, { price: number; timestamp: number }> }>(
        `https://coins.llama.fi/prices/current/${coins}`,
        300
    );
    if (!data) return {};
    // Normalize keys: strip "coingecko:" prefix
    const result: Record<string, { price: number; timestamp: number }> = {};
    for (const [key, val] of Object.entries(data.coins)) {
        const cgId = key.replace('coingecko:', '');
        result[cgId] = val;
    }
    return result;
}
