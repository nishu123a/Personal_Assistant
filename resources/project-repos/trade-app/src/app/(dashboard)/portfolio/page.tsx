"use client";

import React from "react";
import Link from "next/link";
import {
  Briefcase,
  TrendingUp,
  TrendingDown,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  RotateCcw,
  ExternalLink,
} from "lucide-react";
import { usePortfolio, useSellOrder } from "@/hooks/use-portfolio-data";
import { useLivePrices } from "@/hooks/use-live-prices";
import { formatCurrency, formatPercent, formatQuantity, getPnlColor, cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useToast } from "@/components/ui/toast";

export default function PortfolioPage() {
  const { toast } = useToast();
  const portfolioQuery = usePortfolio();
  const sellMutation = useSellOrder();

  const holdings = portfolioQuery.data?.holdings ?? [];
  const summary = portfolioQuery.data?.summary;

  const symbols = holdings.map((h) => h.symbol);
  const livePrices = useLivePrices(symbols);

  const totalValue = summary?.totalValue ?? 1000000;
  const cashBalance = summary?.cashBalance ?? 1000000;
  const investedValue = summary?.investedValue ?? 0;
  const holdingsValue = summary?.holdingsValue ?? 0;
  const unrealizedPnl = summary?.unrealizedPnl ?? 0;
  const unrealizedPnlPercent = summary?.unrealizedPnlPercent ?? 0;

  const handleLiquidate = async (symbol: string, quantity: number, price: number) => {
    try {
      await sellMutation.mutateAsync({
        symbol,
        quantity,
      });
      toast(
        "success",
        "Position Liquidated",
        `Liquidated ${quantity} shares of ${symbol} @ ${formatCurrency(price)}`
      );
    } catch {
      toast("error", "Liquidation Failed", "Could not execute market sell order.");
    }
  };

  if (portfolioQuery.isLoading) {
    return (
      <div className="py-24 flex justify-center bg-void">
        <Spinner size="lg" label="CALCULATING PORTFOLIO VAULT METRICS..." />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6 bg-void font-mono select-none">
      {/* ─── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-border-subtle pb-5 gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
            Portfolio Vault & P&L Matrix
          </h1>
          <p className="mt-1 text-xs text-text-secondary font-sans">
            Real-time mark-to-market valuations and risk allocations.
          </p>
        </div>

        <Link href="/markets">
          <Button size="sm" variant="secondary">
            <span>Explore Markets</span>
            <ExternalLink className="h-3.5 w-3.5 ml-1" />
          </Button>
        </Link>
      </div>

      {/* ─── Summary KPI Grid ────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="p-4 border-border-subtle bg-surface">
          <span className="text-xs text-text-muted uppercase">Portfolio Net Worth</span>
          <p className="text-2xl font-extrabold text-text-primary mt-1 tabular-nums">
            {formatCurrency(totalValue)}
          </p>
          <p className="text-[11px] text-text-muted mt-2 font-sans">
            Cash + Open Equity positions
          </p>
        </Card>

        <Card className="p-4 border-border-subtle bg-surface">
          <span className="text-xs text-text-muted uppercase">Available Margin / Cash</span>
          <p className="text-2xl font-extrabold text-text-primary mt-1 tabular-nums">
            {formatCurrency(cashBalance)}
          </p>
          <p className="text-[11px] text-emerald mt-2 font-semibold">
            {totalValue > 0 ? ((cashBalance / totalValue) * 100).toFixed(1) : 100}% Liquidity Reserve
          </p>
        </Card>

        <Card className="p-4 border-border-subtle bg-surface">
          <span className="text-xs text-text-muted uppercase">Invested Capital</span>
          <p className="text-2xl font-extrabold text-text-primary mt-1 tabular-nums">
            {formatCurrency(investedValue)}
          </p>
          <p className="text-[11px] text-text-muted mt-2">
            Market Value: {formatCurrency(holdingsValue)}
          </p>
        </Card>

        <Card className="p-4 border-border-subtle bg-surface">
          <span className="text-xs text-text-muted uppercase">Unrealized P&L</span>
          <p
            className={cn(
              "text-2xl font-extrabold mt-1 tabular-nums",
              unrealizedPnl >= 0 ? "text-emerald" : "text-crimson"
            )}
          >
            {formatCurrency(unrealizedPnl)}
          </p>
          <p
            className={cn(
              "text-xs font-semibold mt-2 tabular-nums flex items-center gap-1",
              unrealizedPnl >= 0 ? "text-emerald" : "text-crimson"
            )}
          >
            {unrealizedPnl >= 0 ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {formatPercent(unrealizedPnlPercent)} Return
          </p>
        </Card>
      </div>

      {/* ─── Asset Allocation Visualizer ─────────────────────────────────── */}
      {holdings.length > 0 && (
        <Card className="p-4 border-border-subtle bg-surface space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-text-primary uppercase flex items-center gap-2">
              <PieChart className="h-4 w-4 text-emerald" />
              <span>Asset Allocation Breakdown</span>
            </span>
            <span className="text-text-muted text-[11px]">
              {holdings.length} Active Positions · {formatCurrency(holdingsValue)} Deployed
            </span>
          </div>

          {/* Allocation Multi-Color Bar */}
          <div className="h-3 w-full rounded-full overflow-hidden flex bg-surface-elevated">
            {holdings.map((h, i) => {
              const weight = holdingsValue > 0 ? (h.marketValue / holdingsValue) * 100 : 0;
              const colors = [
                "bg-emerald",
                "bg-cyan",
                "bg-amber",
                "bg-indigo-500",
                "bg-pink-500",
                "bg-purple-500",
              ];
              return (
                <div
                  key={h.symbol}
                  style={{ width: `${weight}%` }}
                  className={cn(colors[i % colors.length], "h-full transition-all")}
                  title={`${h.symbol}: ${weight.toFixed(1)}%`}
                />
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
            {holdings.map((h, i) => {
              const weight = holdingsValue > 0 ? (h.marketValue / holdingsValue) * 100 : 0;
              const colors = [
                "bg-emerald",
                "bg-cyan",
                "bg-amber",
                "bg-indigo-500",
                "bg-pink-500",
                "bg-purple-500",
              ];
              return (
                <div key={h.symbol} className="flex items-center gap-1.5">
                  <span className={cn("h-2 w-2 rounded-full shrink-0", colors[i % colors.length])} />
                  <span className="font-bold text-text-primary">{h.symbol}</span>
                  <span className="text-text-muted">({weight.toFixed(1)}%)</span>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* ─── High-Density Holdings Matrix ─────────────────────────────────── */}
      <Card className="border-border-subtle bg-surface p-0 overflow-hidden">
        <div className="border-b border-border-subtle px-4 py-3 bg-surface-elevated/40 flex items-center justify-between">
          <h3 className="text-xs font-bold text-text-primary uppercase tracking-wide">
            Open Holdings Matrix ({holdings.length})
          </h3>
          <span className="text-[11px] text-text-muted">LIVE VALUATIONS</span>
        </div>

        {holdings.length === 0 ? (
          <div className="py-16 text-center text-xs text-text-muted space-y-3">
            <p>You have no active paper trading positions.</p>
            <Link href="/markets">
              <Button size="sm" variant="primary">
                Browse Markets & Place Trade
              </Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border-subtle bg-surface-elevated/20 text-[11px] uppercase tracking-wider text-text-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Instrument</th>
                  <th className="px-4 py-3 font-semibold text-right">Shares</th>
                  <th className="px-4 py-3 font-semibold text-right">Avg. Price</th>
                  <th className="px-4 py-3 font-semibold text-right">Last / Live Price</th>
                  <th className="px-4 py-3 font-semibold text-right">Invested Value</th>
                  <th className="px-4 py-3 font-semibold text-right">Market Value</th>
                  <th className="px-4 py-3 font-semibold text-right">Unrealized P&L</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle/40">
                {holdings.map((h) => {
                  const live = livePrices[h.symbol.toUpperCase()];
                  const currentPrice = live?.price ?? h.lastPrice;
                  const currentMktVal = h.quantity * currentPrice;
                  const currentPnl = currentMktVal - h.investedValue;
                  const currentPnlPercent =
                    h.investedValue > 0 ? (currentPnl / h.investedValue) * 100 : 0;
                  const isUp = currentPnl >= 0;

                  return (
                    <tr
                      key={h.symbol}
                      className="hover:bg-surface-elevated/50 transition-colors"
                    >
                      <td className="px-4 py-3.5">
                        <Link
                          href={`/terminal/${h.symbol}`}
                          className="font-bold text-text-primary hover:text-emerald transition-colors"
                        >
                          {h.symbol}
                        </Link>
                        <p className="text-[11px] text-text-muted truncate max-w-xs font-sans">
                          {h.stockName}
                        </p>
                      </td>

                      <td className="px-4 py-3.5 text-right font-semibold tabular-nums text-text-primary">
                        {formatQuantity(h.quantity)}
                      </td>

                      <td className="px-4 py-3.5 text-right font-medium tabular-nums text-text-secondary">
                        {formatCurrency(h.averagePrice)}
                      </td>

                      <td className="px-4 py-3.5 text-right font-bold tabular-nums text-text-primary">
                        {formatCurrency(currentPrice)}
                      </td>

                      <td className="px-4 py-3.5 text-right font-medium tabular-nums text-text-secondary">
                        {formatCurrency(h.investedValue)}
                      </td>

                      <td className="px-4 py-3.5 text-right font-bold tabular-nums text-text-primary">
                        {formatCurrency(currentMktVal)}
                      </td>

                      <td
                        className={cn(
                          "px-4 py-3.5 text-right font-bold tabular-nums",
                          isUp ? "text-emerald" : "text-crimson"
                        )}
                      >
                        <div>{formatCurrency(currentPnl)}</div>
                        <div className="text-[10px] opacity-80">
                          {formatPercent(currentPnlPercent)}
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-right space-x-2">
                        <Link href={`/terminal/${h.symbol}`}>
                          <Button size="xs" variant="secondary">
                            Trade
                          </Button>
                        </Link>
                        <Button
                          size="xs"
                          variant="danger"
                          loading={sellMutation.isPending}
                          onClick={() => handleLiquidate(h.symbol, h.quantity, currentPrice)}
                        >
                          Liquidate
                        </Button>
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

