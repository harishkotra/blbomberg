const TickerTape = ({ items }: { items: any[] }) => {
    // Duplicate items 4x to ensure seamless infinite scroll
    const tape = [...items, ...items, ...items, ...items];

    return (
        <div className="bg-black border-t border-term-border h-5 flex items-center overflow-hidden whitespace-nowrap">
            <div className="flex animate-ticker gap-8 px-4">
                {tape.map((item, idx) => {
                    const cp = item.data?.change_percent || '0';
                    const isPos = cp.includes('+');
                    const color = isPos ? 'text-term-green' : 'text-term-red';
                    return (
                        <span key={idx} className="flex items-center gap-1 text-[10px] font-mono shrink-0">
                            <span className="text-term-amber font-bold">{item.ticker}</span>
                            <span className="text-term-text">{item.data?.price || '---'}</span>
                            <span className={`${color} font-bold`}>
                                {item.data?.change || ''} ({cp}%)
                            </span>
                        </span>
                    );
                })}
            </div>
        </div>
    );
};

export default TickerTape;
