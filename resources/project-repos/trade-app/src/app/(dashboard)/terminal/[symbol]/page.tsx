"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Star,
  Activity,
  TrendingUp,
  TrendingDown,
  Layers,
  ChevronDown,
  ChevronUp,
  History,
  Briefcase,
  AlertTriangle,
} from "lucide-react";
import { useStock, useMarketHistory } from "@/hooks/use-market-data";
import { useLivePrice } from "@/hooks/use-live-prices";
import { usePortfolio, useOrderHistory, useSellOrder } from "@/hooks/use-portfolio-data";
import { useWatchlist, useAddToWatchlist, useRemoveFromWatchlist } from "@/hooks/use-notifications-data";
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";
import { formatCurrency, formatPercent, formatQuantity, formatDateTime, getPnlColor, cn } from "@/lib/utils";
import { CandlestickCanvas } from "@/components/terminal/candlestick-canvas";
import { FastOrderTicket } from "@/components/terminal/fast-order-ticket";
import { DepthTapeSimulator } from "@/components/terminal/depth-tape-simulator";
import { SymbolQuickStrip } from "@/components/terminal/symbol-quick-strip";
import { Spinner } from "@/components/ui/spinner";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function TerminalSymbolPage({
  params,
}: {
  params: Promise<{ symbol: string }>;
}) {
  const unwrappedParams = use(params);
  const rawSymbol = decodeURIComponent(unwrappedParams.symbol);
  const symbol = rawSymbol.toUpperCase();

  const { toast } = useToast();
  const stockQuery = useStock(symbol);
  const livePrice = useLivePrice(symbol);
  const watchlistQuery = useWatchlist();
  const addWatchlistMutation = useAddToWatchlist();
  const removeWatchlistMutation = useRemoveFromWatchlist();

  const portfolioQuery = usePortfolio();
  const ordersQuery = useOrderHistory(0, 50);
  const sellMutation = useSellOrder();

  const [interval, setInterval] = useState("D");
  const [range, setRange] = useState("1Y");
  const [customDates, setCustomDates] = useState<{ from?: string; to?: string }>({});
  const [bottomDrawerOpen, setBottomDrawerOpen] = useState(true);
  const [bottomTab, setBottomTab] = useState<"holding" | "orders">("holding");

  const historyQuery = useMarketHistory(symbol, {
    interval,
    range: customDates.from ? undefined : range,
    from: customDates.from,
    to: customDates.to,
  });

  const stock = stockQuery.data;
  const isWatched = (watchlistQuery.data ?? []).some((w) => w.symbol.toUpperCase() === symbol);

  // Position for this stock
  const currentHolding = portfolioQuery.data?.holdings.find(
    (h) => h.symbol.toUpperCase() === symbol
  );
  const ownedQuantity = currentHolding?.quantity ?? 0;

  // Orders for this stock
  const stockOrders = (ordersQuery.data?.content ?? []).filter(
    (o) => o.symbol.toUpperCase() === symbol
  );

  const effectivePrice = livePrice?.price ?? stock?.referencePrice ?? 0;
  const changePercent = livePrice?.changePercent ?? 0;
  const isUp = changePercent >= 0;

  // 24h High/Low estimates
  const high24h = effectivePrice * 1.025;
  const low24h = effectivePrice * 0.975;
  const progress24h =
    high24h > low24h ? Math.min(Math.max(((effectivePrice - low24h) / (high24h - low24h)) * 100, 5), 95) : 50;

  // Watchlist Toggle
  const handleToggleWatchlist = async () => {
    try {
      if (isWatched) {
        await removeWatchlistMutation.mutateAsync(symbol);
        toast("info", "Removed from Watchlist", `${symbol} removed from quick watchlist.`);
      } else {
        await addWatchlistMutation.mutateAsync(symbol);
        toast("success", "Added to Watchlist", `${symbol} pinned to your pro watchlist.`);
      }
    } catch {
      toast("error", "Watchlist Action Failed", "Please try again.");
    }
  };

  // Liquidate entire holding for this stock
  const handleLiquidate = async () => {
    if (!currentHolding || currentHolding.quantity <= 0) return;
    try {
      await sellMutation.mutateAsync({
        symbol,
        quantity: currentHolding.quantity,
      });
      toast(
        "success",
        "Position Liquidated",
        `Liquidated ${currentHolding.quantity} shares of ${symbol} @ ${formatCurrency(effectivePrice)}`
      );
    } catch {
      toast("error", "Liquidation Failed", "Could not execute market sell order.");
    }
  };

  const handleIntervalChange = (newInterval: string) => {
    setInterval(newInterval);
    setCustomDates({});
    if (newInterval === "1s") setRange("1D");
    else if (newInterval === "1m" && range !== "1D" && range !== "5D") setRange("1D");
    else if (newInterval === "1h" && (range === "1D" || range === "5Y" || range === "All")) setRange("1M");
    else if (newInterval === "D" && (range === "1D" || range === "5D")) setRange("1Y");
    else if (newInterval === "W" && (range === "1D" || range === "5D" || range === "1M")) setRange("5Y");
    else if (newInterval === "M" && range !== "5Y" && range !== "All") setRange("All");
  };

  const handleRangeChange = (newRange: string) => {
    setRange(newRange);
    setCustomDates({});
    if (newRange === "1D" && interval !== "1s" && interval !== "1m") setInterval("1m");
    else if (newRange === "5D" && interval === "1s") setInterval("1m");
    else if ((newRange === "1M" || newRange === "3M" || newRange === "1Y") && (interval === "1s" || interval === "1m")) setInterval("D");
  };

  if (stockQuery.isLoading) {
    return (
      <div className="flex h-[calc(100vh-6rem)] items-center justify-center bg-void">
        <Spinner size="lg" label={`CONNECTING TO ${symbol} STREAM...`} />
      </div>
    );
  }

  if (stockQuery.isError || !stock) {
    return (
      <div className="flex h-[calc(100vh-6rem)] items-center justify-center p-6 bg-void">
        <EmptyState
          isError
          title={`Symbol "${symbol}" Not Found`}
          description="This instrument is not indexed on the active exchange or has been delisted."
          actionLabel="Return to Screener"
          onAction={() => (window.location.href = "/markets")}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] overflow-hidden bg-void font-sans select-none">
      {/* ─── Top Telemetry Bar ─────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between border-b border-border-subtle bg-surface px-4 py-2 font-mono text-xs gap-3">
        {/* Left: Symbol & Metadata */}
        <div className="flex items-center gap-3">
          <Link
            href="/markets"
            className="rounded p-1 text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-colors"
            title="Back to Screener"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-extrabold text-text-primary tracking-wider">
                {stock.symbol}
              </h1>
              <span className="rounded border border-border-subtle bg-surface-elevated px-1.5 py-0.2 text-[10px] text-text-muted">
                {stock.exchange}
              </span>
              <span className="rounded border border-cyan/30 bg-cyan/10 px-1.5 py-0.2 text-[10px] text-cyan font-bold">
                {stock.sector}
              </span>
              {stock.synthetic && (
                <span className="rounded border border-amber/30 bg-amber/10 px-1.5 py-0.2 text-[10px] text-amber font-bold">
                  SYNTHETIC
                </span>
              )}
            </div>
            <p className="text-[11px] text-text-secondary truncate max-w-xs font-sans">
              {stock.name}
            </p>
          </div>

          <button
            onClick={handleToggleWatchlist}
            className="rounded p-1.5 text-text-muted hover:text-amber transition-colors cursor-pointer"
            title={isWatched ? "Remove from Watchlist" : "Add to Watchlist"}
          >
            <Star
              className={cn(
                "h-4 w-4 transition-colors",
                isWatched ? "text-amber fill-amber" : "text-text-muted hover:text-amber"
              )}
            />
          </button>
        </div>

        {/* Center: 24h High/Low Meter */}
        <div className="hidden xl:flex items-center gap-3 text-[10px] text-text-muted tabular-nums">
          <span>24H L: {formatCurrency(low24h)}</span>
          <div className="w-32 h-1.5 rounded-full bg-surface-elevated overflow-hidden relative">
            <div
              className="h-full bg-gradient-to-r from-crimson via-amber to-emerald rounded-full"
              style={{ width: `${progress24h}%` }}
            />
          </div>
          <span>24H H: {formatCurrency(high24h)}</span>
        </div>

        {/* Right: Live Price & Pulsing Delta */}
        <div className="flex items-center gap-4 text-right">
          <div>
            <div className="flex items-center justify-end gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald animate-pulse" />
              <span className="text-base font-extrabold text-text-primary tabular-nums">
                {formatCurrency(effectivePrice)}
              </span>
            </div>
            <p
              className={cn(
                "text-xs font-bold tabular-nums flex items-center justify-end gap-0.5",
                isUp ? "text-emerald" : "text-crimson"
              )}
            >
              {isUp ? (
                <TrendingUp className="h-3 w-3 inline" />
              ) : (
                <TrendingDown className="h-3 w-3 inline" />
              )}
              {formatPercent(changePercent)}
            </p>
          </div>
        </div>
      </div>

      {/* ─── 3-Pane Body Cockpit ───────────────────────────────────────────── */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Quick Watchlist Strip */}
        <SymbolQuickStrip currentSymbol={symbol} />

        {/* Center Canvas: Chart */}
        <div className="flex-1 flex flex-col p-2 overflow-hidden min-w-0">
          <div className="flex-1 min-h-0">
            <CandlestickCanvas
              candles={historyQuery.data ?? []}
              livePrice={livePrice}
              symbol={symbol}
              interval={interval}
              range={range}
              onIntervalChange={handleIntervalChange}
              onRangeChange={handleRangeChange}
              onCustomDateApply={(from, to) => setCustomDates({ from, to })}
              isLoading={historyQuery.isLoading}
            />
          </div>

          {/* Bottom Drawer: Holdings & Orders for this symbol */}
          <div className="mt-2 rounded-xl border border-border-subtle bg-surface shrink-0 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-border-subtle px-3 py-1.5 bg-surface-elevated/40">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setBottomTab("holding")}
                  className={cn(
                    "flex items-center gap-1.5 font-bold transition-colors cursor-pointer",
                    bottomTab === "holding" ? "text-emerald" : "text-text-muted hover:text-text-primary"
                  )}
                >
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>OPEN POSITION ({ownedQuantity > 0 ? "1" : "0"})</span>
                </button>

                <button
                  onClick={() => setBottomTab("orders")}
                  className={cn(
                    "flex items-center gap-1.5 font-bold transition-colors cursor-pointer",
                    bottomTab === "orders" ? "text-emerald" : "text-text-muted hover:text-text-primary"
                  )}
                >
                  <History className="h-3.5 w-3.5" />
                  <span>EXECUTIONS ({stockOrders.length})</span>
                </button>
              </div>

              <button
                onClick={() => setBottomDrawerOpen(!bottomDrawerOpen)}
                className="rounded p-1 text-text-muted hover:text-text-primary cursor-pointer"
                title={bottomDrawerOpen ? "Collapse Drawer" : "Expand Drawer"}
              >
                {bottomDrawerOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
              </button>
            </div>

            {bottomDrawerOpen && (
              <div className="p-3 max-h-36 overflow-y-auto">
                {bottomTab === "holding" ? (
                  currentHolding && currentHolding.quantity > 0 ? (
                    <div className="flex flex-wrap items-center justify-between gap-4 p-2 rounded-lg bg-surface-elevated/60 border border-border-subtle/50 tabular-nums">
                      <div>
                        <span className="text-[10px] text-text-muted block">POSITION</span>
                        <span className="font-bold text-text-primary">{formatQuantity(currentHolding.quantity)} SHARES</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-muted block">AVG PRICE</span>
                        <span className="text-text-primary">{formatCurrency(currentHolding.averagePrice)}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-muted block">MARKET VALUE</span>
                        <span className="text-text-primary">{formatCurrency(currentHolding.marketValue)}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-muted block">UNREALIZED P&L</span>
                        <span className={cn("font-bold", getPnlColor(currentHolding.unrealizedPnl))}>
                          {formatCurrency(currentHolding.unrealizedPnl)} ({formatPercent(currentHolding.unrealizedPnlPercent)})
                        </span>
                      </div>
                      <div>
                        <Button
                          size="xs"
                          variant="danger"
                          loading={sellMutation.isPending}
                          onClick={handleLiquidate}
                        >
                          Liquidate Position
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <p className="py-2 text-center text-text-muted text-xs">
                      No open positions in {symbol}. Use the order ticket on the right to open a long or short position.
                    </p>
                  )
                ) : stockOrders.length === 0 ? (
                  <p className="py-2 text-center text-text-muted text-xs">
                    No executed orders found for {symbol}.
                  </p>
                ) : (
                  <div className="space-y-1">
                    {stockOrders.slice(0, 5).map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between p-1.5 rounded bg-surface-elevated/40 text-[11px] tabular-nums"
                      >
                        <span className="text-text-muted">{formatDateTime(order.createdAt)}</span>
                        <span className={cn("font-bold", order.side === "BUY" ? "text-emerald" : "text-crimson")}>
                          {order.side} {order.quantity}
                        </span>
                        <span className="text-text-primary">@ {formatCurrency(order.price)}</span>
                        <span className="text-text-secondary">TOTAL: {formatCurrency(order.totalAmount)}</span>
                        <span className="text-emerald text-[10px]">EXECUTED</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Fast Order Ticket & Level-2 Depth */}
        <div className="w-80 shrink-0 border-l border-border-subtle bg-surface/50 p-2 overflow-y-auto space-y-2 select-none">
          <FastOrderTicket stock={stock} livePrice={livePrice} />
          <DepthTapeSimulator basePrice={stock.referencePrice} livePrice={livePrice} />
        </div>
      </div>
    </div>
  );
}
