"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, Trash2, ArrowUpRight, ArrowDownRight, Plus, Search } from "lucide-react";
import { useWatchlist, useAddToWatchlist, useRemoveFromWatchlist } from "@/hooks/use-notifications-data";
import { useStockSearch } from "@/hooks/use-market-data";
import { useLivePrices } from "@/hooks/use-live-prices";
import { formatCurrency, formatPercent, cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useToast } from "@/components/ui/toast";

export default function WatchlistPage() {
  const { toast } = useToast();
  const watchlistQuery = useWatchlist();
  const addMutation = useAddToWatchlist();
  const removeMutation = useRemoveFromWatchlist();

  const [searchQuery, setSearchQuery] = useState("");
  const [filterQuery, setFilterQuery] = useState("");
  const searchResults = useStockSearch(searchQuery);

  const items = watchlistQuery.data ?? [];
  const symbols = items.map((w) => w.symbol);
  const livePrices = useLivePrices(symbols);

  const filteredItems = items.filter(
    (item) =>
      item.symbol.toLowerCase().includes(filterQuery.toLowerCase()) ||
      item.stockName.toLowerCase().includes(filterQuery.toLowerCase())
  );

  const handleAddSymbol = async (symbol: string) => {
    try {
      await addMutation.mutateAsync(symbol.toUpperCase());
      toast("success", "Added to Watchlist", `${symbol.toUpperCase()} has been pinned.`);
      setSearchQuery("");
    } catch {
      toast("error", "Add Failed", "Could not add symbol to watchlist.");
    }
  };

  const handleRemoveSymbol = async (symbol: string) => {
    try {
      await removeMutation.mutateAsync(symbol.toUpperCase());
      toast("info", "Removed from Watchlist", `${symbol.toUpperCase()} removed.`);
    } catch {
      toast("error", "Remove Failed", "Could not remove symbol.");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6 bg-void font-mono select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-border-subtle pb-5 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 text-amber fill-amber" />
            <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
              High-Density Watchlist
            </h1>
          </div>
          <p className="mt-1 text-xs text-text-secondary font-sans">
            Stream tick-by-tick prices and track customized portfolios of target instruments.
          </p>
        </div>

        {/* Quick Add Symbol Bar */}
        <div className="relative">
          <div className="flex items-center gap-2">
            <div className="relative flex items-center">
              <Plus className="absolute left-3 h-3.5 w-3.5 text-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Add stock (e.g. INFY)..."
                className="w-56 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 pl-8 text-xs font-sans text-text-primary placeholder:text-text-muted focus:border-emerald focus:outline-none"
              />
            </div>
          </div>

          {/* Quick Search Autocomplete Dropdown */}
          {searchQuery.trim().length >= 1 && (
            <div className="absolute right-0 top-full mt-1.5 w-72 rounded-lg border border-border-strong bg-surface py-1 shadow-2xl z-50 max-h-60 overflow-y-auto">
              {searchResults.isLoading ? (
                <div className="p-3 text-center text-xs text-text-muted">Searching...</div>
              ) : (searchResults.data ?? []).length === 0 ? (
                <div className="p-3 text-center text-xs text-text-muted">No symbols found</div>
              ) : (
                (searchResults.data ?? []).map((s) => (
                  <div
                    key={s.symbol}
                    onClick={() => handleAddSymbol(s.symbol)}
                    className="flex items-center justify-between px-3 py-2 text-xs hover:bg-surface-elevated transition-colors cursor-pointer"
                  >
                    <div>
                      <span className="font-bold text-emerald">{s.symbol}</span>
                      <p className="text-[10px] text-text-muted truncate max-w-[150px]">
                        {s.name}
                      </p>
                    </div>
                    <span className="text-[10px] text-text-muted">{formatCurrency(s.referencePrice)}</span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex items-center justify-between text-xs">
        <div className="relative flex items-center">
          <Search className="absolute left-3 h-3.5 w-3.5 text-text-muted" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filter active watchlist..."
            className="w-64 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 pl-8 text-xs font-sans text-text-primary placeholder:text-text-muted focus:border-emerald focus:outline-none"
          />
        </div>

        <span className="text-text-muted">
          {filteredItems.length} of {items.length} instruments
        </span>
      </div>

      {/* Watchlist Table */}
      <Card className="border-border-subtle bg-surface p-0 overflow-hidden">
        {watchlistQuery.isLoading ? (
          <div className="py-20 flex justify-center">
            <Spinner size="lg" label="CONNECTING TO WATCHLIST STREAMS..." />
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="py-16 text-center text-xs text-text-muted space-y-2">
            <p>
              {items.length === 0
                ? "Your watchlist is empty. Add symbols using the search bar above."
                : `No symbols match "${filterQuery}".`}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border-subtle bg-surface-elevated/40 text-[11px] uppercase tracking-wider text-text-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Instrument</th>
                  <th className="px-4 py-3 font-semibold">Exchange</th>
                  <th className="px-4 py-3 font-semibold text-right">Live Price</th>
                  <th className="px-4 py-3 font-semibold text-right">Daily Change</th>
                  <th className="px-4 py-3 font-semibold text-right">Terminal</th>
                  <th className="px-4 py-3 font-semibold text-center">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle/40">
                {filteredItems.map((item) => {
                  const live = livePrices[item.symbol.toUpperCase()];
                  const price = live?.price ?? 0;
                  const changePercent = live?.changePercent ?? 0;
                  const isUp = changePercent >= 0;

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-surface-elevated/50 transition-colors"
                    >
                      <td className="px-4 py-3.5">
                        <Link
                          href={`/terminal/${item.symbol}`}
                          className="font-bold text-text-primary hover:text-emerald transition-colors"
                        >
                          {item.symbol}
                        </Link>
                        <p className="text-[10px] text-text-muted truncate max-w-xs font-sans">
                          {item.stockName}
                        </p>
                      </td>

                      <td className="px-4 py-3.5">
                        <span className="rounded bg-surface-elevated px-1.5 py-0.5 text-[10px] text-text-muted border border-border-subtle">
                          {item.exchange}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-right font-bold tabular-nums text-text-primary">
                        {price > 0 ? formatCurrency(price) : "Connecting..."}
                      </td>

                      <td
                        className={cn(
                          "px-4 py-3.5 text-right font-bold tabular-nums",
                          isUp ? "text-emerald" : "text-crimson"
                        )}
                      >
                        <span className="inline-flex items-center gap-0.5">
                          {isUp ? (
                            <ArrowUpRight className="h-3 w-3" />
                          ) : (
                            <ArrowDownRight className="h-3 w-3" />
                          )}
                          {formatPercent(changePercent)}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-right">
                        <Link href={`/terminal/${item.symbol}`}>
                          <Button size="xs" variant="primary">
                            Trade Now
                          </Button>
                        </Link>
                      </td>

                      <td className="px-4 py-3.5 text-center">
                        <button
                          onClick={() => handleRemoveSymbol(item.symbol)}
                          className="rounded p-1 text-text-muted hover:text-crimson transition-colors cursor-pointer"
                          title="Remove from Watchlist"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

