import OpenAI from "openai";

const API_KEY = process.env.AISA_API_KEY;
const BASE_URL = "https://api.aisa.one/v1";

// Initialize OpenAI client for AISA
// Note: We only initialize if key exists to avoid errors during build/dev without keys
const client = API_KEY
    ? new OpenAI({
        apiKey: API_KEY,
        baseURL: BASE_URL,
    })
    : null;

export class AisaEngine {
    private headers: HeadersInit;

    constructor() {
        this.headers = {
            "Authorization": `Bearer ${API_KEY}`,
            "Content-Type": "application/json",
        };
    }

    async getMarketData() {
        if (!API_KEY) return this.getMockMarketData();

        try {
            // Parallel Fetching
            const [btc, eth, nvda, tsla] = await Promise.all([
                fetch(`${BASE_URL}/crypto/prices/snapshot?symbol=BTC`, { headers: this.headers }),
                fetch(`${BASE_URL}/crypto/prices/snapshot?symbol=ETH`, { headers: this.headers }),
                fetch(`${BASE_URL}/financial-metrics/snapshot?ticker=NVDA`, { headers: this.headers }),
                fetch(`${BASE_URL}/financial-metrics/snapshot?ticker=TSLA`, { headers: this.headers }),
            ]);

            const [btcData, ethData, nvdaData, tslaData] = await Promise.all([
                btc.ok ? btc.json() : {},
                eth.ok ? eth.json() : {},
                nvda.ok ? nvda.json() : {},
                tsla.ok ? tsla.json() : {},
            ]);

            // If all failed (empty objects), return mock
            if (Object.keys(btcData).length === 0 && Object.keys(nvdaData).length === 0) {
                return this.getMockMarketData();
            }

            return [
                { ticker: "BTC-USD", data: btcData },
                { ticker: "ETH-USD", data: ethData },
                { ticker: "NVDA", data: nvdaData },
                { ticker: "TSLA", data: tslaData },
            ];
        } catch (e) {
            console.error("Error fetching market data, using mock:", e);
            return this.getMockMarketData();
        }
    }

    async getIntelFeed() {
        if (!API_KEY) return this.getMockIntel();

        try {
            const [newsRes, trendsRes] = await Promise.all([
                fetch(`${BASE_URL}/news?limit=10`, { headers: this.headers }),
                fetch(`${BASE_URL}/twitter/trends?id=23424977`, { headers: this.headers }),
            ]);

            let news = [];
            if (newsRes.ok) {
                const data = await newsRes.json();
                news = Array.isArray(data) ? data : (data.news || []);
            }

            let trends = [];
            if (trendsRes.ok) {
                const data = await trendsRes.json();
                trends = data[0]?.trends?.slice(0, 10) || [];
            }

            if (news.length === 0 && trends.length === 0) return this.getMockIntel();

            return { news, trends };
        } catch (e) {
            console.error("Error fetching intel feed, using mock:", e);
            return this.getMockIntel();
        }
    }

    async generateAiBrief(marketData: any) {
        if (!client) return "SYSTEM OFFLINE: USING CACHED INTELLIGENCE. MARKET VOLATILITY DETECTED ACROSS TECH SECTOR. BTC TESTING RESISTANCE AT 65K.";

        try {
            const response = await client.chat.completions.create({
                model: "gpt-4o",
                messages: [
                    {
                        role: "system",
                        content:
                            "You are a Bloomberg Terminal AI. Output a strict, 2-sentence market flash update based on data. No fluff. Use financial jargon.",
                    },
                    { role: "user", content: `Data: ${JSON.stringify(marketData)}` },
                ],
            });
            return response.choices[0].message.content || "NO DATA GENERATED";
        } catch (e) {
            console.log("Using mock AI brief due to error");
            return "MARKET ALERT: TECH SECTOR RALLY CONTINUES AMID RATE CUT HOPES. BTC-USD SHOWING STRONG RESISTANCE AT 65K LEVELS.";
        }
    }

    // MOCK DATA GENERATORS
    private getMockMarketData() {
        return [
            { ticker: "BTC-USD", name: "Bitcoin USD", data: { price: "64,230.50", change_percent: "+1.24", change: "+785.20", volume: "24.5B", high: "65,100.00", low: "63,200.00" } },
            { ticker: "ETH-USD", name: "Ethereum USD", data: { price: "3,450.12", change_percent: "-0.45", change: "-15.40", volume: "12.1B", high: "3,500.00", low: "3,410.00" } },
            { ticker: "NVDA", name: "NVIDIA Corp", data: { price: "124.50", change_percent: "+2.30", change: "+2.80", volume: "45.2M", high: "125.00", low: "121.50" } },
            { ticker: "TSLA", name: "Tesla Inc", data: { price: "178.90", change_percent: "+0.89", change: "+1.58", volume: "32.1M", high: "180.20", low: "175.50" } },
            { ticker: "AAPL", name: "Apple Inc", data: { price: "189.30", change_percent: "-0.12", change: "-0.22", volume: "28.4M", high: "190.10", low: "188.50" } },
            { ticker: "MSFT", name: "Microsoft Corp", data: { price: "415.20", change_percent: "+1.05", change: "+4.30", volume: "18.9M", high: "416.50", low: "410.20" } },
        ];
    }

    private getMockIntel() {
        return {
            news: [
                { title: "Fed Signals Potential Rate Cut in Q3", url: "#", published_at: new Date().toISOString() },
                { title: "NVIDIA Announces New Blackwell Chips", url: "#", published_at: new Date().toISOString() },
                { title: "Bitcoin Surges Past $64k Resistance", url: "#", published_at: new Date().toISOString() },
                { title: "Oil Prices Stabilize Amid Geopolitical Tensions", url: "#", published_at: new Date().toISOString() },
                { title: "Tesla Q2 Deliveries Beat Expectations", url: "#", published_at: new Date().toISOString() },
            ],
            trends: [
                { name: "RateCut" },
                { name: "Blackwell" },
                { name: "CryptoRally" },
                { name: "EarningsSeason" },
                { name: "BullRun" },
            ]
        };
    }
}
