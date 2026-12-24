"use client";

import { useQuery } from "@tanstack/react-query";
import { pricesApi } from "@/services";
import { useLivePrices } from "@/hooks/use-live-prices";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import Link from "next/link";

const FALLBACK_TICKERS = [
  { symbol: "RELIANCE", price: 2940.1, changePercent: 1.42 },
  { symbol: "TCS", price: 3890.7, changePercent: -0.65 },
  { symbol: "INFY", price: 1525.35, changePercent: 2.15 },
  { symbol: "HDFCBANK", price: 1650.0, changePercent: 0.35 },
  { symbol: "ICICIBANK", price: 1120.4, changePercent: -1.1 },
  { symbol: "TATAMOTORS", price: 980.5, changePercent: 3.2 },
  { symbol: "SBIN", price: 815.2, changePercent: 0.8 },
  { symbol: "BHARTIARTL", price: 1340.9, changePercent: 1.12 },
];

export function TickerRibbon() {
  const latestQuery = useQuery({
    queryKey: ["prices", "latest"],
    queryFn: pricesApi.getLatestPrices,
    staleTime: 30_000,
  });

  const symbols = (latestQuery.data ?? FALLBACK_TICKERS).map((t) => t.symbol);
  const livePrices = useLivePrices(symbols);

  const displayList = (latestQuery.data && latestQuery.data.length > 0
    ? latestQuery.data
    : FALLBACK_TICKERS
  ).map((item) => {
    const live = livePrices[item.symbol.toUpperCase()];
    return {
      symbol: item.symbol,
      price: live?.price ?? item.price,
      changePercent: live?.changePercent ?? item.changePercent,
    };
  });

  // Duplicate for smooth infinite CSS marquee loop
  const marqueeItems = [...displayList, ...displayList];

  return (
    <div className="w-full overflow-hidden border-b border-border-subtle bg-void/90 py-1.5 text-xs select-none">
      <div className="flex animate-ticker whitespace-nowrap">
        {marqueeItems.map((item, idx) => {
          const isUp = item.changePercent >= 0;
          return (
            <Link
              key={`${item.symbol}-${idx}`}
              href={`/terminal/${item.symbol}`}
              className="inline-flex items-center gap-2 px-4 transition-opacity hover:opacity-80 group cursor-pointer"
            >
              <span className="font-mono text-[11px] font-bold text-text-primary group-hover:text-emerald">
                {item.symbol}
              </span>
              <span className="font-mono text-[11px] text-text-secondary tabular-nums">
                {formatCurrency(item.price)}
              </span>
              <span
                className={`inline-flex items-center font-mono text-[10px] font-medium tabular-nums ${
                  isUp ? "text-emerald" : "text-crimson"
                }`}
              >
                {isUp ? (
                  <ArrowUpRight className="h-3 w-3 inline" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 inline" />
                )}
                {formatPercent(item.changePercent)}
              </span>
              <span className="text-border-subtle ml-2">/</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

