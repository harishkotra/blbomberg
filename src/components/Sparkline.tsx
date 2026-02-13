const Sparkline = ({ isPositive }: { isPositive: boolean }) => {
    const color = isPositive ? "#00ff41" : "#ff3333";

    // Generate a convincing mini price chart
    const points: string[] = [];
    let y = 12;
    for (let i = 0; i <= 12; i++) {
        const x = i * 5;
        // Bias direction based on trend
        const drift = isPositive ? -0.5 : 0.5;
        y = Math.max(2, Math.min(22, y + drift + (Math.random() - 0.5) * 6));
        points.push(`${x},${y.toFixed(1)}`);
    }

    return (
        <svg width="60" height="24" viewBox="0 0 60 24" className="opacity-90">
            <polyline
                fill="none"
                stroke={color}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points.join(' ')}
            />
        </svg>
    );
};

export default Sparkline;
