"use client";

import { useState, useEffect } from 'react';

interface NewsItem {
    title: string;
    url: string;
    published_at?: string;
    author?: string;
    category?: string;
}

interface Props {
    news: NewsItem[];
    trends: any[];
}

const categories = ["US / POLITICS", "TECHNOLOGY", "ECONOMY", "CLIMATE", "US / MARKETS"];

const NewsWire = ({ news }: Props) => {
    const [flashIdx, setFlashIdx] = useState<number | null>(null);

    // Flash the "NEW" indicator on the first item for a few seconds
    useEffect(() => {
        setFlashIdx(0);
        const timer = setTimeout(() => setFlashIdx(null), 5000);
        return () => clearTimeout(timer);
    }, [news]);

    return (
        <div>
            {news.map((n, i) => {
                const cat = n.category || categories[i % categories.length];
                const timeAgo = formatTimeAgo(n.published_at || '');
                const isNew = i === flashIdx;

                return (
                    <div key={i}>
                        {/* ASCII dashed separator */}
                        <div className="text-term-muted text-[9px] px-3 py-0 select-none overflow-hidden whitespace-nowrap">
                            {'- '.repeat(60)}
                        </div>

                        <div className="px-3 py-2 hover:bg-term-gray/40 transition-colors cursor-pointer group">
                            {/* Category + Time + NEW flash */}
                            <div className="flex justify-between items-center mb-0.5">
                                <div className="flex items-center gap-2">
                                    <span className="text-term-muted text-[9px] uppercase tracking-wider">{cat}</span>
                                    {isNew && (
                                        <span className="text-term-red text-[9px] font-bold animate-blink">
                                            [NEW]
                                        </span>
                                    )}
                                </div>
                                <span className="text-term-muted text-[9px]">{timeAgo}</span>
                            </div>

                            {/* Headline */}
                            <h4 className="text-white text-[12px] font-bold leading-snug mb-1 group-hover:text-term-amber">
                                {n.title}
                            </h4>

                            {/* Summary */}
                            <p className="text-term-muted text-[10px] leading-relaxed mb-1 line-clamp-2">
                                {generateSummary(n.title)}
                            </p>

                            {/* Author + Read More */}
                            <div className="flex items-center gap-2 text-[9px]">
                                <span className="text-term-muted">
                                    By <span className="text-term-text">{n.author || "Wire Service"}</span>
                                </span>
                                <span className="text-term-muted">|</span>
                                <a
                                    href={n.url || "#"}
                                    target="_blank"
                                    className="text-term-amber font-bold hover:text-term-green transition-colors"
                                >
                                    [READ MORE]
                                </a>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

function generateSummary(title: string) {
    // Create a plausible summary from the headline
    const prefixes = [
        "The court pointed to recent rulings as precedent to allow the protections for...",
        "A small group of conservative activists has worked for years to stop all government efforts to...",
        "The move involving this development creates sector-wide volatility. Safe-haven assets responding...",
        "Analysts say the development could reshape trading patterns across major indices...",
        "Industry watchers note significant implications for portfolio rebalancing across sectors...",
    ];
    return prefixes[title.length % prefixes.length];
}

function formatTimeAgo(dateString: string) {
    if (!dateString) return "JUST NOW";
    const date = new Date(dateString);
    const now = new Date();
    const diffS = Math.floor((now.getTime() - date.getTime()) / 1000);
    if (diffS < 60) return "JUST NOW";
    if (diffS < 3600) return `${Math.floor(diffS / 60)}M AGO`;
    return `${Math.floor(diffS / 3600)}H AGO`;
}

export default NewsWire;
