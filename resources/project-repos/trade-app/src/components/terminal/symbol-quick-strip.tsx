"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, ChevronLeft, ChevronRight, Search, TrendingUp, TrendingDown } from "lucide-react";
import { useWatchlist } from "@/hooks/use-notifications-data";
import { useLivePrices } from "@/hooks/use-live-prices";
import { formatCurrency, formatPercent, cn } from "@/lib/utils";

export interface SymbolQuickStripProps {
  currentSymbol: string;
}

export function SymbolQuickStrip({ currentSymbol }: SymbolQuickStripProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");
  const watchlistQuery = useWatchlist();

  const watchlistItems = watchlistQuery.data ?? [];
  const symbols = watchlistItems.map((item) => item.symbol);
  const livePrices = useLivePrices(symbols);

  const filteredItems = watchlistItems.filter((item) =>
    item.symbol.toLowerCase().includes(search.toLowerCase()) ||
    item.stockName.toLowerCase().includes(search.toLowerCase())
  );

  if (collapsed) {
    return (
      <div className="flex flex-col items-center py-3 border-r border-border-subtle bg-surface w-10 select-none">
        <button
          onClick={() => setCollapsed(false)}
          className="rounded p-1 text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-colors cursor-pointer"
          title="Expand Watchlist Strip"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <div className="mt-8 [writing-mode:vertical-rl] rotate-180 font-mono text-[10px] text-text-muted tracking-widest uppercase">
          Watchlist Rail
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col border-r border-border-subtle bg-surface w-60 shrink-0 select-none font-mono">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-border-subtle px-3 py-2.5">
        <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
          <Star className="h-3.5 w-3.5 text-amber fill-amber" />
          <span>WATCHLIST</span>
          <span className="text-[10px] text-text-muted">({watchlistItems.length})</span>
        </div>
        <button
          onClick={() => setCollapsed(true)}
          className="rounded p-1 text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-colors cursor-pointer"
          title="Collapse Watchlist Strip"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>

      {/* Mini Filter */}
      <div className="p-2 border-b border-border-subtle/50">
        <div className="flex items-center rounded border border-border-subtle bg-surface-elevated px-2 py-1 text-xs">
          <Search className="h-3 w-3 text-text-muted mr-1.5 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter symbols..."
            className="w-full bg-transparent text-[11px] text-text-primary placeholder:text-text-muted focus:outline-none"
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto divide-y divide-border-subtle/40">
        {filteredItems.length === 0 ? (
          <div className="p-4 text-center text-xs text-text-muted">
            {watchlistItems.length === 0 ? (
              <p>No watched stocks. Add stocks from the screener or header.</p>
            ) : (
              <p>No symbols match &ldquo;{search}&rdquo;</p>
            )}
          </div>
        ) : (
          filteredItems.map((item) => {
            const isCurrent = item.symbol.toUpperCase() === currentSymbol.toUpperCase();
            const live = livePrices[item.symbol.toUpperCase()];
            const price = live?.price ?? 0;
            const changePercent = live?.changePercent ?? 0;
            const isUp = changePercent >= 0;

            return (
              <Link
                key={item.id}
                href={`/terminal/${item.symbol}`}
                className={cn(
                  "flex items-center justify-between p-2.5 transition-colors cursor-pointer",
                  isCurrent
                    ? "bg-surface-elevated border-l-2 border-l-emerald text-text-primary"
                    : "hover:bg-surface-elevated/50 text-text-secondary"
                )}
              >
                <div className="min-w-0 pr-2">
                  <p
                    className={cn(
                      "text-xs font-bold truncate",
                      isCurrent ? "text-emerald" : "text-text-primary"
                    )}
                  >
                    {item.symbol}
                  </p>
                  <p className="text-[10px] text-text-muted truncate font-sans">
                    {item.stockName}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-xs font-medium tabular-nums text-text-primary">
                    {price > 0 ? formatCurrency(price) : "—"}
                  </p>
                  <p
                    className={cn(
                      "text-[10px] tabular-nums font-semibold flex items-center justify-end gap-0.5",
                      isUp ? "text-emerald" : "text-crimson"
                    )}
                  >
                    {isUp ? (
                      <TrendingUp className="h-2.5 w-2.5 inline" />
                    ) : (
                      <TrendingDown className="h-2.5 w-2.5 inline" />
                    )}
                    {formatPercent(changePercent)}
                  </p>
                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}

