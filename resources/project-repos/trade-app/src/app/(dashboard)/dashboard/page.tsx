"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Wallet,
  Star,
  Layers,
  ChevronRight,
  Search,
  ExternalLink,
} from "lucide-react";
import { usePortfolioSummary, useHoldings } from "@/hooks/use-portfolio-data";
import { useGainers, useLosers, useTrending } from "@/hooks/use-market-data";
import { useWatchlist } from "@/hooks/use-notifications-data";
import { useLivePrices } from "@/hooks/use-live-prices";
import { formatCurrency, formatPercent, formatVolume, getPnlColor, cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export default function DashboardPage() {
  const summaryQuery = usePortfolioSummary();
  const holdingsQuery = useHoldings();
  const gainersQuery = useGainers();
  const losersQuery = useLosers();
  const trendingQuery = useTrending();
  const watchlistQuery = useWatchlist();

  const [moverTab, setMoverTab] = useState<"gainers" | "losers" | "trending">("gainers");

  // Collect all visible symbols for real-time STOMP subscriptions
  const moverSymbols = [
    ...(gainersQuery.data ?? []).map((m) => m.symbol),
    ...(losersQuery.data ?? []).map((m) => m.symbol),
    ...(trendingQuery.data ?? []).map((m) => m.symbol),
    ...(watchlistQuery.data ?? []).map((w) => w.symbol),
  ];
  const livePrices = useLivePrices(moverSymbols);

  const summary = summaryQuery.data;
  const totalValue = summary?.totalValue ?? 1000000;
  const cashBalance = summary?.cashBalance ?? 1000000;
  const holdingsValue = summary?.holdingsValue ?? 0;
  const investedValue = summary?.investedValue ?? 0;
  const todayPnl = summary?.todayPnl ?? 0;
  const todayPnlPercent = summary?.todayPnlPercent ?? 0;
  const unrealizedPnl = summary?.unrealizedPnl ?? 0;
  const unrealizedPnlPercent = summary?.unrealizedPnlPercent ?? 0;

  const currentMovers =
    moverTab === "gainers"
      ? (gainersQuery.data ?? [])
      : moverTab === "losers"
      ? (losersQuery.data ?? [])
      : (trendingQuery.data ?? []);

  // Mini Treemap sectors representation
  const SECTORS = [
    { name: "Information Tech", weight: "28%", change: "+2.4%", isUp: true, color: "bg-emerald/15 border-emerald/30 text-emerald" },
    { name: "Financial Services", weight: "24%", change: "+0.8%", isUp: true, color: "bg-emerald/10 border-emerald/20 text-emerald" },
    { name: "Energy & Oil", weight: "18%", change: "-1.1%", isUp: false, color: "bg-crimson/15 border-crimson/30 text-crimson" },
    { name: "Automotive", weight: "12%", change: "+1.9%", isUp: true, color: "bg-emerald/15 border-emerald/30 text-emerald" },
    { name: "Pharmaceuticals", weight: "10%", change: "-0.4%", isUp: false, color: "bg-crimson/10 border-crimson/20 text-crimson" },
    { name: "Consumer Goods", weight: "8%", change: "+0.2%", isUp: true, color: "bg-emerald/10 border-emerald/20 text-emerald" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6 bg-void font-sans select-none">
      {/* ─── Executive KPI Strip ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 font-mono">
        {/* KPI 1: Total Portfolio Value */}
        <Card className="p-4 border-border-subtle bg-surface">
          <div className="flex items-center justify-between text-xs text-text-muted mb-1">
            <span className="uppercase">Total Portfolio Value</span>
            <Wallet className="h-4 w-4 text-emerald" />
          </div>
          <div className="text-2xl font-extrabold text-text-primary tabular-nums">
            {formatCurrency(totalValue)}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs">
            <span className="text-text-muted text-[11px]">Paper Allocation:</span>
            <span className="font-semibold text-emerald">₹10,00,000 BASE</span>
          </div>
        </Card>

        {/* KPI 2: Today's P&L */}
        <Card className="p-4 border-border-subtle bg-surface">
          <div className="flex items-center justify-between text-xs text-text-muted mb-1">
            <span className="uppercase">Today&apos;s Return (P&L)</span>
            {todayPnl >= 0 ? (
              <TrendingUp className="h-4 w-4 text-emerald" />
            ) : (
              <TrendingDown className="h-4 w-4 text-crimson" />
            )}
          </div>
          <div
            className={cn(
              "text-2xl font-extrabold tabular-nums",
              todayPnl >= 0 ? "text-emerald" : "text-crimson"
            )}
          >
            {formatCurrency(todayPnl)}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs tabular-nums">
            <span
              className={cn(
                "font-semibold",
                todayPnlPercent >= 0 ? "text-emerald" : "text-crimson"
              )}
            >
              {formatPercent(todayPnlPercent)}
            </span>
            <span className="text-text-muted text-[11px]">vs Market Close</span>
          </div>
        </Card>

        {/* KPI 3: Unrealized Return */}
        <Card className="p-4 border-border-subtle bg-surface">
          <div className="flex items-center justify-between text-xs text-text-muted mb-1">
            <span className="uppercase">Unrealized Performance</span>
            <Activity className="h-4 w-4 text-cyan" />
          </div>
          <div
            className={cn(
              "text-2xl font-extrabold tabular-nums",
              unrealizedPnl >= 0 ? "text-emerald" : "text-crimson"
            )}
          >
            {formatCurrency(unrealizedPnl)}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs tabular-nums">
            <span
              className={cn(
                "font-semibold",
                unrealizedPnlPercent >= 0 ? "text-emerald" : "text-crimson"
              )}
            >
              {formatPercent(unrealizedPnlPercent)}
            </span>
            <span className="text-text-muted text-[11px]">
              on {formatCurrency(investedValue)} invested
            </span>
          </div>
        </Card>

        {/* KPI 4: Available Margin / Cash */}
        <Card className="p-4 border-border-subtle bg-surface">
          <div className="flex items-center justify-between text-xs text-text-muted mb-1">
            <span className="uppercase">Available Buying Power</span>
            <Zap className="h-4 w-4 text-amber" />
          </div>
          <div className="text-2xl font-extrabold text-text-primary tabular-nums">
            {formatCurrency(cashBalance)}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs tabular-nums">
            <span className="text-text-muted text-[11px]">Holdings Value:</span>
            <span className="text-text-secondary font-semibold">
              {formatCurrency(holdingsValue)}
            </span>
          </div>
        </Card>
      </div>

      {/* ─── Pinned Watchlist Quick Bar ───────────────────────────────────── */}
      <Card className="p-4 border-border-subtle bg-surface">
        <div className="flex items-center justify-between border-b border-border-subtle pb-2.5 mb-3 font-mono">
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-amber fill-amber" />
            <h2 className="text-xs font-bold text-text-primary tracking-wide uppercase">
              Pinned Watchlist Rail
            </h2>
          </div>
          <Link
            href="/watchlist"
            className="flex items-center gap-1 text-[11px] text-emerald hover:underline"
          >
            <span>Manage All</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {watchlistQuery.isLoading ? (
          <div className="py-4 flex justify-center">
            <Spinner size="sm" label="LOADING WATCHED INSTRUMENTS..." />
          </div>
        ) : (watchlistQuery.data ?? []).length === 0 ? (
          <p className="py-3 text-center font-mono text-xs text-text-muted">
            Your watchlist is empty. Search instruments or star symbols from the screener to pin them here.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {(watchlistQuery.data ?? []).slice(0, 6).map((item) => {
              const live = livePrices[item.symbol.toUpperCase()];
              const price = live?.price ?? 0;
              const changePercent = live?.changePercent ?? 0;
              const isUp = changePercent >= 0;

              return (
                <Link
                  key={item.id}
                  href={`/terminal/${item.symbol}`}
                  className="rounded-lg border border-border-subtle bg-surface-elevated/60 p-2.5 hover:border-emerald/40 hover:bg-surface-elevated transition-all group font-mono"
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-text-primary group-hover:text-emerald">
                      {item.symbol}
                    </span>
                    <span
                      className={cn(
                        "text-[10px] font-bold tabular-nums",
                        isUp ? "text-emerald" : "text-crimson"
                      )}
                    >
                      {formatPercent(changePercent)}
                    </span>
                  </div>
                  <p className="text-xs font-semibold tabular-nums text-text-primary">
                    {price > 0 ? formatCurrency(price) : "—"}
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </Card>

      {/* ─── Bento Split: Tabbed Movers vs Sector Treemap Mini ────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Tabbed Market Movers with Real-Time Ticks */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between font-mono">
            <div className="flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-elevated p-1 text-xs">
              <button
                onClick={() => setMoverTab("gainers")}
                className={cn(
                  "rounded px-3 py-1 font-bold transition-colors cursor-pointer",
                  moverTab === "gainers"
                    ? "bg-surface text-emerald border border-border-strong"
                    : "text-text-muted hover:text-text-primary"
                )}
              >
                Top Gainers
              </button>
              <button
                onClick={() => setMoverTab("losers")}
                className={cn(
                  "rounded px-3 py-1 font-bold transition-colors cursor-pointer",
                  moverTab === "losers"
                    ? "bg-surface text-crimson border border-border-strong"
                    : "text-text-muted hover:text-text-primary"
                )}
              >
                Top Losers
              </button>
              <button
                onClick={() => setMoverTab("trending")}
                className={cn(
                  "rounded px-3 py-1 font-bold transition-colors cursor-pointer",
                  moverTab === "trending"
                    ? "bg-surface text-cyan border border-border-strong"
                    : "text-text-muted hover:text-text-primary"
                )}
              >
                Trending
              </button>
            </div>

            <Link
              href="/markets"
              className="flex items-center gap-1 font-mono text-xs text-text-secondary hover:text-emerald"
            >
              <span>Full Screener</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <Card className="border-border-subtle bg-surface p-0 overflow-hidden font-mono">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border-subtle bg-surface-elevated/40 text-[11px] uppercase tracking-wider text-text-muted">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Instrument</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Live Price</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Change (%)</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Volume / Score</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle/40">
                  {currentMovers.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-text-muted">
                        Loading market movements...
                      </td>
                    </tr>
                  ) : (
                    currentMovers.slice(0, 7).map((stock) => {
                      const live = livePrices[stock.symbol.toUpperCase()];
                      const price = live?.price ?? stock.price;
                      const changePercent = live?.changePercent ?? stock.changePercent;
                      const isUp = changePercent >= 0;

                      return (
                        <tr
                          key={stock.symbol}
                          className="hover:bg-surface-elevated/50 transition-colors"
                        >
                          <td className="px-4 py-3">
                            <Link
                              href={`/terminal/${stock.symbol}`}
                              className="font-bold text-text-primary hover:text-emerald transition-colors"
                            >
                              {stock.symbol}
                            </Link>
                            <p className="text-[11px] text-text-muted truncate max-w-[180px] font-sans">
                              {stock.name}
                            </p>
                          </td>

                          <td className="px-4 py-3 text-right font-semibold tabular-nums text-text-primary">
                            {formatCurrency(price)}
                          </td>

                          <td
                            className={cn(
                              "px-4 py-3 text-right font-bold tabular-nums",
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

                          <td className="px-4 py-3 text-right text-text-secondary tabular-nums">
                            {"volume" in stock
                              ? formatVolume((stock as { volume: number }).volume)
                              : `Score: ${(stock as { score: number }).score.toFixed(1)}`}
                          </td>

                          <td className="px-4 py-3 text-right">
                            <Link href={`/terminal/${stock.symbol}`}>
                              <Button size="xs" variant="secondary">
                                Trade
                              </Button>
                            </Link>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Right 1 Col: Mini Treemap / Sector Heatmap */}
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono">
            <h3 className="text-xs font-bold text-text-primary uppercase tracking-wide">
              Market Sector Matrix
            </h3>
            <span className="text-[10px] text-text-muted">LIVE BREADTH</span>
          </div>

          <Card className="p-4 border-border-subtle bg-surface space-y-3 font-mono">
            <div className="grid grid-cols-2 gap-2 text-xs">
              {SECTORS.map((s) => (
                <div
                  key={s.name}
                  className={cn(
                    "rounded-lg border p-3 flex flex-col justify-between transition-all",
                    s.color
                  )}
                >
                  <span className="font-bold text-[11px] truncate">{s.name}</span>
                  <div className="mt-2 flex items-center justify-between text-xs tabular-nums font-semibold">
                    <span>{s.change}</span>
                    <span className="text-[10px] opacity-75">{s.weight}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border-subtle pt-3 text-[11px] text-text-muted leading-relaxed font-sans">
              Weighted breadth across active NSE sectors. Green indicates net sector expansion,
              crimson highlights liquidity outflows.
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

