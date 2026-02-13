"use client";

import { useState, useEffect } from 'react';

const Header = () => {
    const [time, setTime] = useState('--:--:--');

    useEffect(() => {
        const update = () => setTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-black border-b border-term-border">
            {/* Big ASCII Logo */}
            <div className="px-4 pt-3 pb-1">
                <pre className="text-term-amber font-bold text-[8px] sm:text-[10px] md:text-xs leading-[1.1] select-none" style={{ letterSpacing: '1px' }}>
                    {` ____  _       ____   ___  __  __ ____  _____ ____   ____ 
| __ )| |     | __ ) / _ \\|  \\/  | __ )| ____|  _ \\ / ___|
|  _ \\| |     |  _ \\| | | | |\\/| |  _ \\|  _| | |_) | |  _ 
| |_) | |___  | |_) | |_| | |  | | |_) | |___|  _ <| |_| |
|____/|_____| |____/ \\___/|_|  |_|____/|_____|_| \\_\\\\____|`}
                </pre>
                <div className="text-term-muted text-[9px] mt-0.5 tracking-[3px] uppercase">
                    NEWS AGGREGATOR & MARKET DATA TERMINAL
                </div>
            </div>

            {/* Status Bar */}
            <div className="flex items-center justify-between px-4 py-1 border-t border-term-border bg-black">
                <div className="flex items-center gap-2">
                    <span className="text-term-blue font-bold text-[10px]">BLOOMBERG TERMINAL</span>
                    <span className="text-term-muted">|</span>
                    <span className="text-term-text text-[10px]">NEWS AGGREGATOR v2.4.1</span>
                </div>
                <div className="flex items-center gap-4 text-[10px]">
                    <span className="text-term-muted">
                        LAST UPDATE: <span className="text-term-text">{time}</span>
                    </span>
                    <span className="text-term-green">● CONNECTED</span>
                    <span className="text-term-muted">
                        LATENCY: <span className="text-term-green">12ms</span>
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Header;
