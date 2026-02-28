/**
 * GET /api/tokens
 * Returns the full screener token list with live market data + risk scores.
 * Responses are cached for 5 minutes via Next.js route cache.
 */

import { NextResponse } from 'next/server';
import { getTopCoins } from '@/lib/api/coingecko';
import { buildTokenFromMarket } from '@/lib/token-builder';
import { ALL_TOKENS } from '@/lib/tokens'; // fallback static data

export const dynamic = 'force-dynamic';
export const revalidate = 300; // 5 min

export async function GET() {
    try {
        // Try live CoinGecko data first
        const cgData = await getTopCoins(250);
        const tokens = cgData
            .map(buildTokenFromMarket)
            .filter(Boolean)
            .sort((a, b) => b!.dilutionRiskScore - a!.dilutionRiskScore);

        return NextResponse.json({
            tokens,
            source: 'live',
            fetchedAt: new Date().toISOString(),
            total: tokens.length,
        });
    } catch (err) {
        console.error('CoinGecko fetch failed, using static fallback:', err);
        // Fallback to static mock data
        const tokens = [...ALL_TOKENS].sort((a, b) => b.dilutionRiskScore - a.dilutionRiskScore);
        return NextResponse.json({
            tokens,
            source: 'static',
            fetchedAt: new Date().toISOString(),
            total: tokens.length,
        });
    }
}
