"use client";

import { useRef } from 'react';

interface Props {
    onCommand: (cmd: string) => void;
}

const CommandBar = ({ onCommand }: Props) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') execute();
    };

    const execute = () => {
        if (inputRef.current && inputRef.current.value.trim()) {
            onCommand(inputRef.current.value.trim());
            inputRef.current.value = '';
        }
    };

    return (
        <div className="bg-black">
            {/* Command input row */}
            <div className="flex items-center gap-2 px-4 py-1.5 border-b border-term-border">
                <span className="text-term-green font-bold">&gt;</span>
                <input
                    ref={inputRef}
                    type="text"
                    className="flex-1 bg-transparent text-white text-[11px] focus:outline-none placeholder-term-muted caret-term-green"
                    placeholder="ENTER COMMAND (HELP FOR OPTIONS)..."
                    onKeyDown={handleKeyDown}
                    autoFocus
                    spellCheck={false}
                />
                <span className="text-term-green animate-blink">_</span>
                <button
                    onClick={execute}
                    className="bg-term-gray text-term-text text-[10px] px-4 py-0.5 border border-term-border hover:bg-term-amber hover:text-black transition-colors font-bold ml-2"
                >
                    EXEC
                </button>
            </div>
            {/* Quick actions */}
            <div className="flex items-center gap-1 px-4 py-1 border-b border-term-border text-[10px]">
                <span className="text-term-muted mr-1">QUICK:</span>
                {["STOCKS", "NEWS", "WATCHLIST", "CHART", "EXPORT"].map(action => (
                    <button
                        key={action}
                        onClick={() => onCommand(`/${action}`)}
                        className="text-term-cyan hover:text-term-amber px-2 py-0 transition-colors hover:underline"
                    >
                        {action}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CommandBar;
