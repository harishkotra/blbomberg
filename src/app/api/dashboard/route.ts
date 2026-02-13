import { AisaEngine } from "@/lib/aisa-engine";

// In-memory cache to avoid burning API credits during dev/testing
let cache: { data: any; timestamp: number } | null = null;
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

export async function GET() {
    // Return cached response if fresh
    if (cache && (Date.now() - cache.timestamp) < CACHE_TTL_MS) {
        console.log("DASHBOARD: serving from cache (age:", Math.round((Date.now() - cache.timestamp) / 1000), "s)");
        return Response.json(cache.data);
    }

    console.log("DASHBOARD: cache miss, fetching fresh data...");
    const engine = new AisaEngine();

    const [marketData, intel] = await Promise.all([
        engine.getMarketData(),
        engine.getIntelFeed(),
    ]);

    const aiBrief = await engine.generateAiBrief(marketData);

    const payload = {
        market: marketData,
        news: intel.news,
        trends: intel.trends,
        ai_brief: aiBrief,
    };

    // Store in cache
    cache = { data: payload, timestamp: Date.now() };

    return Response.json(payload);
}
