import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                'term-black': '#000000',
                'term-dark': '#0a0a0a',
                'term-gray': '#1a1a1a',
                'term-border': '#333333',
                'term-green': '#00ff41',
                'term-red': '#ff3333',
                'term-amber': '#ff9900',
                'term-blue': '#4488ff',
                'term-cyan': '#00cccc',
                'term-muted': '#666666',
                'term-text': '#cccccc',
            },
            fontFamily: {
                mono: ['"JetBrains Mono"', '"Courier New"', 'Courier', 'monospace'],
            },
            keyframes: {
                'ticker-scroll': {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                'blink': {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0' },
                },
            },
            animation: {
                'ticker': 'ticker-scroll 45s linear infinite',
                'blink': 'blink 1s step-end infinite',
            },
        },
    },
    plugins: [],
};
export default config;
