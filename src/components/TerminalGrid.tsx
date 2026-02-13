import MarketTable from './MarketTable';
import NewsWire from './NewsWire';

interface Props {
    data: any;
}

const TerminalGrid = ({ data }: Props) => {
    const newsCount = data?.news?.length || 0;
    const assets = data?.market || [];
    const up = assets.filter((a: any) => (a.data?.change_percent || '').includes('+')).length;
    const down = assets.length - up;

    return (
        <div className="flex h-full w-full overflow-hidden">
            {/* ═══ LEFT PANE: NEWS ═══ */}
            <div className="w-[38%] min-w-[280px] flex flex-col h-full border-r border-term-border">
                {/* Section header */}
                <div className="flex items-center justify-between px-3 py-1 bg-black border-b border-term-border">
                    <span className="text-term-cyan font-bold text-[11px]">NEWS WIRE</span>
                    <span className="text-term-muted text-[10px]">{newsCount} ARTICLES</span>
                </div>

                {/* News list */}
                <div className="flex-1 overflow-y-auto">
                    <NewsWire news={data?.news || []} trends={data?.trends || []} />
                </div>

                {/* News footer */}
                <div className="flex items-center justify-between px-3 py-1 bg-black border-t border-term-border text-[9px]">
                    <span className="text-term-muted">SOURCE: AISA.ONE API</span>
                    <span className="text-term-red font-bold">AUTO-REFRESH: 2MIN</span>
                </div>
            </div>

            {/* ═══ RIGHT PANE: MARKET DATA ═══ */}
            <div className="flex-1 flex flex-col h-full">
                {/* Section header */}
                <div className="flex items-center justify-between px-3 py-1 bg-black border-b border-term-border">
                    <span className="text-term-cyan font-bold text-[11px]">EQUITY MARKET DATA</span>
                    <span className="text-term-muted text-[10px]">REAL-TIME</span>
                </div>

                {/* Market table */}
                <div className="flex-1 overflow-y-auto">
                    <MarketTable assets={assets} />
                </div>

                {/* Market summary footer */}
                <div className="flex items-center justify-between px-3 py-1 bg-black border-t border-term-border text-[9px]">
                    <span className="text-term-muted">MARKET SUMMARY</span>
                    <span className="text-term-muted">
                        TOTAL MARKET CAP: <span className="text-term-text font-bold">$13.30T</span>
                    </span>
                    <span>
                        <span className="text-term-green font-bold">{up} UP</span>
                        <span className="text-term-muted"> / </span>
                        <span className="text-term-red font-bold">{down} DOWN</span>
                    </span>
                </div>
            </div>
        </div>
    );
};

export default TerminalGrid;
