/**
 * CoinGecko API client
 * Free "Demo" plan: 30 req/min, 10,000 calls/month
 * Sign up: https://www.coingecko.com/en/api
 * Set COINGECKO_API_KEY in .env.local
 */

import { CoinGeckoMarket } from '@/types/token';

const BASE = 'https://api.coingecko.com/api/v3';

function buildUrl(path: string, params: Record<string, string> = {}): string {
    const url = new URL(`${BASE}${path}`);
    const key = process.env.COINGECKO_API_KEY;
    if (key) url.searchParams.set('x_cg_demo_api_key', key);
    for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
    return url.toString();
}

async function cgFetch<T>(path: string, params: Record<string, string> = {}, revalidate = 300): Promise<T> {
    const url = buildUrl(path, params);

    let attempts = 0;
    const maxAttempts = 5;

    while (attempts < maxAttempts) {
        attempts++;
        try {
            const res = await fetch(url, { next: { revalidate } });

            if (res.status === 429) {
                // Rate limit hit — wait and retry with exponential backoff + jitter
                const baseWait = attempts * 5000; // 5s, 10s, 15s...
                const jitter = Math.random() * 2000;
                const waitTime = baseWait + jitter;

                console.warn(`CoinGecko 429: Rate limit hit. Waiting ${Math.round(waitTime)}ms (Attempt ${attempts}/${maxAttempts})...`);
                await new Promise(resolve => setTimeout(resolve, waitTime));
                continue;
            }

            if (!res.ok) {
                throw new Error(`CoinGecko ${path}: HTTP ${res.status}`);
            }
            return res.json() as Promise<T>;
        } catch (err) {
            if (attempts >= maxAttempts) throw err;
            const waitTime = attempts * 2000 + (Math.random() * 1000);
            await new Promise(resolve => setTimeout(resolve, waitTime));
        }
    }
    throw new Error(`CoinGecko ${path}: Failed after ${maxAttempts} attempts`);
}

/**
 * Fetch a page of top coins by market cap.
 * Max 250 per page (CoinGecko limit for demo).
 */
export async function getMarketsPage(page = 1, perPage = 250): Promise<CoinGeckoMarket[]> {
    return cgFetch<CoinGeckoMarket[]>('/coins/markets', {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: String(Math.min(perPage, 250)),
        page: String(page),
        sparkline: 'false',
        price_change_percentage: '24h',
    }, 300); // 5-minute cache
}

/**
 * Fetch top N coins across multiple pages.
 */
export async function getTopCoins(total = 250): Promise<CoinGeckoMarket[]> {
    const pages = Math.ceil(total / 250);
    const results = await Promise.all(
        Array.from({ length: pages }, (_, i) => getMarketsPage(i + 1, Math.min(250, total - i * 250)))
    );
    return results.flat().slice(0, total);
}

/**
 * Fetch 365-day daily price history for a coin.
 * Returns array of [timestamp_ms, price] pairs.
 */
export interface CGMarketChart {
    prices: [number, number][];
    total_volumes: [number, number][];
}

export async function getCoinHistory(cgId: string, days = 365): Promise<CGMarketChart> {
    return cgFetch<CGMarketChart>(`/coins/${cgId}/market_chart`, {
        vs_currency: 'usd',
        days: String(days),
        interval: 'daily',
    }, 3600); // 1-hour cache for price history
}

/**
 * Fetch metadata for a specific coin by ID.
 */
export async function getCoinData(cgId: string): Promise<CoinGeckoMarket | null> {
    const page = await cgFetch<CoinGeckoMarket[]>('/coins/markets', {
        vs_currency: 'usd',
        ids: cgId,
        per_page: '1',
        page: '1',
        sparkline: 'false',
    }, 300);
    return page[0] ?? null;
}
