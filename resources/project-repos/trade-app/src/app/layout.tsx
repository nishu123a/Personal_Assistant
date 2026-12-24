import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "TradeApp | Institutional Paper Trading Workstation",
  description:
    "High-performance simulated stock trading workstation. Real-time STOMP market feeds, institutional candlestick charts, and sub-second paper order execution.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-void text-text-primary antialiased min-h-screen flex flex-col selection:bg-emerald selection:text-black">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

