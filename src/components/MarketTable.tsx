import Sparkline from './Sparkline';

interface Asset {
    ticker: string;
    name?: string;
    data: {
        price?: string;
        change?: string;
        change_percent?: string;
        volume?: string;
        high?: string;
        low?: string;
    };
}

interface Props {
    assets: Asset[];
}

const MarketTable = ({ assets }: Props) => {
    return (
        <table className="w-full text-[11px] font-mono border-collapse">
            <thead>
                <tr className="bg-black text-term-muted text-[9px] uppercase tracking-wider">
                    <th className="text-left py-1.5 px-3 font-normal border-b border-term-border">SYMBOL</th>
                    <th className="text-left py-1.5 px-2 font-normal border-b border-term-border">NAME</th>
                    <th className="text-right py-1.5 px-2 font-normal border-b border-term-border">PRICE</th>
                    <th className="text-right py-1.5 px-2 font-normal border-b border-term-border">CHG</th>
                    <th className="text-right py-1.5 px-2 font-normal border-b border-term-border">%CHG</th>
                    <th className="text-right py-1.5 px-2 font-normal border-b border-term-border">VOLUME</th>
                    <th className="text-right py-1.5 px-2 font-normal border-b border-term-border">DAY HIGH</th>
                    <th className="text-right py-1.5 px-2 font-normal border-b border-term-border">DAY LOW</th>
                    <th className="text-center py-1.5 px-2 font-normal border-b border-term-border">TREND</th>
                </tr>
            </thead>
            <tbody>
                {assets.map((asset) => {
                    const cp = asset.data?.change_percent || "0";
                    const isPos = cp.includes('+');
                    const priceColor = isPos ? 'text-term-green' : 'text-term-red';
                    const changeColor = isPos ? 'text-term-green' : 'text-term-red';

                    return (
                        <tr key={asset.ticker} className="border-b border-term-border/40 hover:bg-term-gray/30 transition-colors">
                            {/* Symbol in amber */}
                            <td className="py-2.5 px-3 text-term-amber font-bold">
                                {asset.ticker}
                            </td>
                            {/* Name in muted */}
                            <td className="py-2.5 px-2 text-term-text">
                                {asset.name || asset.ticker}
                            </td>
                            {/* Price */}
                            <td className={`py-2.5 px-2 text-right font-bold ${priceColor}`}>
                                {asset.data?.price || '---'}
                            </td>
                            {/* Change */}
                            <td className={`py-2.5 px-2 text-right ${changeColor}`}>
                                {asset.data?.change || '---'}
                            </td>
                            {/* % Change */}
                            <td className={`py-2.5 px-2 text-right font-bold ${changeColor}`}>
                                {cp}%
                            </td>
                            {/* Volume */}
                            <td className="py-2.5 px-2 text-right text-term-muted">
                                {asset.data?.volume || '---'}
                            </td>
                            {/* Day High */}
                            <td className={`py-2.5 px-2 text-right ${priceColor}`}>
                                {asset.data?.high || '---'}
                            </td>
                            {/* Day Low */}
                            <td className={`py-2.5 px-2 text-right ${priceColor}`}>
                                {asset.data?.low || '---'}
                            </td>
                            {/* Sparkline */}
                            <td className="py-2.5 px-2">
                                <div className="flex justify-center">
                                    <Sparkline isPositive={isPos} />
                                </div>
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
};

export default MarketTable;
