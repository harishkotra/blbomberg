"use client";

import { useEffect, useState } from 'react';
import TerminalGrid from '@/components/TerminalGrid';
import CommandBar from '@/components/CommandBar';
import Header from '@/components/Header';
import TickerTape from '@/components/TickerTape';

export default function Home() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('');

    const fetchData = async () => {
        try {
            const res = await fetch('/api/dashboard');
            if (res.ok) {
                const json = await res.json();
                setData(json);
                setLoading(false);
            }
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 120000); // 2min refresh
        return () => clearInterval(interval);
    }, []);

    const handleCommand = (cmd: string) => {
        const parts = cmd.toUpperCase().split(' ');
        const command = parts[0];
        const arg = parts[1];
        if (command === '/CHART' && arg) setFilter(arg);
        else setFilter('');
    };

    const filteredAssets = data?.market?.filter((a: any) =>
        !filter || a.ticker.includes(filter)
    ) || [];

    return (
        <main className="h-screen w-screen bg-black font-mono flex flex-col overflow-hidden">
            <div className="scanline" />

            {/* Top: Logo + Status */}
            <Header />

            {/* Command line */}
            <CommandBar onCommand={handleCommand} />

            {/* Main content */}
            <div className="flex-1 min-h-0">
                {loading ? (
                    <div className="h-full flex flex-col items-center justify-center gap-2">
                        <span className="text-term-green text-sm animate-pulse">&gt; ESTABLISHING UPLINK TO AISA.ONE...</span>
                        <span className="text-term-muted text-[10px]">INITIALIZING MARKET DATA FEEDS</span>
                    </div>
                ) : (
                    <TerminalGrid data={{ ...data, market: filteredAssets }} />
                )}
            </div>

            {/* Bottom status bars */}
            <div className="flex items-center justify-between px-4 py-0.5 bg-black border-t border-term-border text-[9px] font-mono">
                <span className="text-term-muted">
                    MARKET STATUS: <span className="text-term-green font-bold">OPEN</span>
                </span>
                <span className="text-term-muted">
                    NYSE: 09:30-16:00 ET | NASDAQ: 09:30-16:00 ET
                </span>
                <span className="text-term-muted">
                    DATA DELAYED: <span className="text-term-amber">REAL-TIME</span>
                </span>
            </div>

            {/* Ticker tape */}
            {data?.market && <TickerTape items={data.market} />}

            {/* Very bottom utility bar */}
            <div className="flex items-center justify-between px-4 py-0.5 bg-black border-t border-term-border text-[9px] text-term-muted">
                <span>F1: ALL | F3: STOCKS | F5: NEWS</span>
                <span>CTRL+R REFRESH | CTRL+L CLEAR</span>
                <span>v2.4.1 | BL-BOMBERG TERMINAL</span>
            </div>
        </main>
    );
}
