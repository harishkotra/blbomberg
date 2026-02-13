import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "AISA Terminal V2",
    description: "Financial Brutalist Dashboard",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="antialiased" suppressHydrationWarning>{children}</body>
        </html>
    );
}
