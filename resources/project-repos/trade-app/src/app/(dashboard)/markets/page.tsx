"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  LayoutGrid,
  List,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Filter,
  Star,
} from "lucide-react";
import { useStocks } from "@/hooks/use-market-data";
import { useLivePrices } from "@/hooks/use-live-prices";
import { useWatchlist, useAddToWatchlist, useRemoveFromWatchlist } from "@/hooks/use-notifications-data";
import { formatCurrency, formatPercent, cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useToast } from "@/components/ui/toast";

const SECTORS = [
  "ALL",
  "Technology",
  "Financials",
  "Energy",
  "Automotive",
  "Consumer",
  "Healthcare",
  "Metals",
];

export default function MarketsPage() {
  const { toast } = useToast();
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState("");
  const [activeSector, setActiveSector] = useState("ALL");
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");

  const stocksQuery = useStocks(page, 24, query || undefined);
  const watchlistQuery = useWatchlist();
  const addWatchlist = useAddToWatchlist();
  const removeWatchlist = useRemoveFromWatchlist();

  const watchedSymbols = new Set((watchlistQuery.data ?? []).map((w) => w.symbol.toUpperCase()));

  const stocksData = stocksQuery.data?.content ?? [];
  const totalPages = stocksQuery.data?.totalPages ?? 1;
  const totalElements = stocksQuery.data?.totalElements ?? 0;

  // Filter by sector on client side if selected
  const filteredStocks =
    activeSector === "ALL"
      ? stocksData
      : stocksData.filter(
          (s) =>
            s.sector.toLowerCase().includes(activeSector.toLowerCase()) ||
            activeSector.toLowerCase().includes(s.sector.toLowerCase())
        );

  const symbols = filteredStocks.map((s) => s.symbol);
  const livePrices = useLivePrices(symbols);

  const handleToggleWatchlist = async (symbol: string) => {
    const norm = symbol.toUpperCase();
    try {
      if (watchedSymbols.has(norm)) {
        await removeWatchlist.mutateAsync(norm);
        toast("info", "Removed from Watchlist", `${norm} removed.`);
      } else {
        await addWatchlist.mutateAsync(norm);
        toast("success", "Added to Watchlist", `${norm} added.`);
      }
    } catch {
      toast("error", "Action Failed", "Could not update watchlist.");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6 bg-void font-mono select-none">
      {/* ─── Header & Controls ───────────────────────────────────────────── */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-border-subtle pb-5">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
            Institutional Market Screener
          </h1>
          <p className="mt-1 text-xs text-text-secondary font-sans">
            Real-time scanner covering {totalElements} NSE instruments with live STOMP data.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Search Input */}
          <div className="relative flex items-center">
            <Search className="absolute left-3 h-3.5 w-3.5 text-text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(0);
              }}
              placeholder="Filter by symbol or name..."
              className="rounded-lg border border-border-subtle bg-surface px-3 py-1.5 pl-8 text-xs font-sans text-text-primary placeholder:text-text-muted focus:border-emerald focus:outline-none"
            />
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center rounded-lg border border-border-subtle bg-surface-elevated p-1">
            <button
              onClick={() => setViewMode("table")}
              className={cn(
                "rounded p-1 text-text-muted transition-colors cursor-pointer",
                viewMode === "table" && "bg-surface text-emerald border border-border-subtle"
              )}
              title="Table View"
            >
              <List className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={cn(
                "rounded p-1 text-text-muted transition-colors cursor-pointer",
                viewMode === "grid" && "bg-surface text-emerald border border-border-subtle"
              )}
              title="Grid View"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ─── Sector Filter Tabs ─────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <Filter className="h-3.5 w-3.5 text-text-muted mr-1" />
        {SECTORS.map((sec) => (
          <button
            key={sec}
            onClick={() => setActiveSector(sec)}
            className={cn(
              "rounded-md px-2.5 py-1 text-xs transition-colors cursor-pointer font-bold",
              activeSector === sec
                ? "bg-emerald/15 text-emerald border border-emerald/30"
                : "border border-border-subtle bg-surface text-text-muted hover:text-text-primary"
            )}
          >
            {sec}
          </button>
        ))}
      </div>

      {/* ─── Content View (Table or Grid) ─────────────────────────────────── */}
      {stocksQuery.isLoading ? (
        <div className="py-20 flex justify-center">
          <Spinner size="lg" label="SCANNING MARKET INSTRUMENTS..." />
        </div>
      ) : filteredStocks.length === 0 ? (
        <div className="py-16 text-center text-xs text-text-muted">
          No instruments found matching &ldquo;{query}&rdquo; in sector &ldquo;{activeSector}&rdquo;.
        </div>
      ) : viewMode === "table" ? (
        <Card className="border-border-subtle bg-surface p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border-subtle bg-surface-elevated/40 text-[11px] uppercase tracking-wider text-text-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Symbol</th>
                  <th className="px-4 py-3 font-semibold">Instrument Name</th>
                  <th className="px-4 py-3 font-semibold">Sector</th>
                  <th className="px-4 py-3 font-semibold text-right">Reference / Live Price</th>
                  <th className="px-4 py-3 font-semibold text-right">Change (%)</th>
                  <th className="px-4 py-3 font-semibold text-center">Watch</th>
                  <th className="px-4 py-3 font-semibold text-right">Terminal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle/40">
                {filteredStocks.map((stock) => {
                  const live = livePrices[stock.symbol.toUpperCase()];
                  const price = live?.price ?? stock.referencePrice;
                  const changePercent = live?.changePercent ?? 0;
                  const isUp = changePercent >= 0;
                  const isWatched = watchedSymbols.has(stock.symbol.toUpperCase());

                  return (
                    <tr
                      key={stock.symbol}
                      className="hover:bg-surface-elevated/50 transition-colors"
                    >
                      <td className="px-4 py-3 font-bold text-text-primary">
                        <Link
                          href={`/terminal/${stock.symbol}`}
                          className="hover:text-emerald transition-colors"
                        >
                          {stock.symbol}
                        </Link>
                      </td>

                      <td className="px-4 py-3 text-text-secondary font-sans max-w-xs truncate">
                        {stock.name}
                      </td>

                      <td className="px-4 py-3">
                        <span className="rounded border border-border-subtle bg-surface-elevated px-1.5 py-0.5 text-[10px] text-text-muted">
                          {stock.sector}
                        </span>
                      </td>

                      <td className="px-4 py-3 text-right font-semibold tabular-nums text-text-primary">
                        {formatCurrency(price)}
                      </td>

                      <td
                        className={cn(
                          "px-4 py-3 text-right font-bold tabular-nums",
                          live ? (isUp ? "text-emerald" : "text-crimson") : "text-text-muted"
                        )}
                      >
                        {live ? (
                          <span className="inline-flex items-center gap-0.5">
                            {isUp ? (
                              <ArrowUpRight className="h-3 w-3" />
                            ) : (
                              <ArrowDownRight className="h-3 w-3" />
                            )}
                            {formatPercent(changePercent)}
                          </span>
                        ) : (
                          "0.00%"
                        )}
                      </td>

                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => handleToggleWatchlist(stock.symbol)}
                          className="rounded p-1 text-text-muted hover:text-amber cursor-pointer"
                        >
                          <Star
                            className={cn(
                              "h-3.5 w-3.5 transition-colors",
                              isWatched ? "text-amber fill-amber" : "text-text-muted"
                            )}
                          />
                        </button>
                      </td>

                      <td className="px-4 py-3 text-right">
                        <Link href={`/terminal/${stock.symbol}`}>
                          <Button size="xs" variant="secondary">
                            Open Terminal
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        /* Grid Mode */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredStocks.map((stock) => {
            const live = livePrices[stock.symbol.toUpperCase()];
            const price = live?.price ?? stock.referencePrice;
            const changePercent = live?.changePercent ?? 0;
            const isUp = changePercent >= 0;
            const isWatched = watchedSymbols.has(stock.symbol.toUpperCase());

            return (
              <Card
                key={stock.symbol}
                className="p-4 border-border-subtle bg-surface hover:border-emerald/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <Link
                        href={`/terminal/${stock.symbol}`}
                        className="font-bold text-sm text-text-primary hover:text-emerald"
                      >
                        {stock.symbol}
                      </Link>
                      <p className="text-[11px] text-text-muted truncate font-sans max-w-[140px]">
                        {stock.name}
                      </p>
                    </div>

                    <button
                      onClick={() => handleToggleWatchlist(stock.symbol)}
                      className="rounded p-1 text-text-muted hover:text-amber cursor-pointer"
                    >
                      <Star
                        className={cn(
                          "h-3.5 w-3.5",
                          isWatched ? "text-amber fill-amber" : "text-text-muted"
                        )}
                      />
                    </button>
                  </div>

                  <div className="my-3">
                    <span className="text-lg font-bold tabular-nums text-text-primary">
                      {formatCurrency(price)}
                    </span>
                    <p
                      className={cn(
                        "text-xs font-semibold tabular-nums mt-0.5",
                        live ? (isUp ? "text-emerald" : "text-crimson") : "text-text-muted"
                      )}
                    >
                      {live ? formatPercent(changePercent) : "0.00%"}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-border-subtle flex items-center justify-between text-[10px]">
                  <span className="text-text-muted">{stock.sector}</span>
                  <Link href={`/terminal/${stock.symbol}`}>
                    <span className="text-emerald font-bold hover:underline">Trade →</span>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* ─── Pagination Controls ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between border-t border-border-subtle pt-4 text-xs">
        <span className="text-text-muted">
          Page {page + 1} of {totalPages} ({totalElements} instruments)
        </span>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(p - 1, 0))}
          >
            <ChevronLeft className="h-3.5 w-3.5 mr-1" />
            <span>Previous</span>
          </Button>

          <Button
            size="sm"
            variant="secondary"
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}

