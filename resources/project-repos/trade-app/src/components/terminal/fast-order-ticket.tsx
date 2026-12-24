"use client";

import React, { useState } from "react";
import { ArrowUpRight, ArrowDownRight, Zap, ShieldCheck, AlertCircle } from "lucide-react";
import { formatCurrency, formatNumber, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { useBuyOrder, useSellOrder, usePortfolio } from "@/hooks/use-portfolio-data";
import type { StockResponse, PriceResponse } from "@/types/api.types";
import { AxiosError } from "axios";

export interface FastOrderTicketProps {
  stock: StockResponse;
  livePrice: PriceResponse | null;
}

export function FastOrderTicket({ stock, livePrice }: FastOrderTicketProps) {
  const { toast } = useToast();
  const portfolioQuery = usePortfolio();
  const buyMutation = useBuyOrder();
  const sellMutation = useSellOrder();

  const [side, setSide] = useState<"BUY" | "SELL">("BUY");
  const [quantity, setQuantity] = useState<number>(10);
  const [customInput, setCustomInput] = useState<string>("10");

  const effectivePrice = livePrice?.price ?? stock.referencePrice;
  const portfolioSummary = portfolioQuery.data?.summary;
  const cashBalance = portfolioSummary?.cashBalance ?? 0;

  // Current holding for this stock
  const currentHolding = portfolioQuery.data?.holdings.find(
    (h) => h.symbol.toUpperCase() === stock.symbol.toUpperCase()
  );
  const ownedQuantity = currentHolding?.quantity ?? 0;

  // Financial calculations
  const totalCost = quantity * effectivePrice;
  const maxBuyQuantity = effectivePrice > 0 ? Math.floor(cashBalance / effectivePrice) : 0;
  const maxSellQuantity = ownedQuantity;

  const isBuyDisabled = side === "BUY" && (quantity <= 0 || totalCost > cashBalance);
  const isSellDisabled = side === "SELL" && (quantity <= 0 || quantity > maxSellQuantity);

  const handleQuantityPreset = (preset: number | "25%" | "50%" | "max") => {
    let target = 0;
    if (typeof preset === "number") {
      target = preset;
    } else if (preset === "25%") {
      target = side === "BUY" ? Math.floor(maxBuyQuantity * 0.25) : Math.floor(maxSellQuantity * 0.25);
    } else if (preset === "50%") {
      target = side === "BUY" ? Math.floor(maxBuyQuantity * 0.5) : Math.floor(maxSellQuantity * 0.5);
    } else if (preset === "max") {
      target = side === "BUY" ? maxBuyQuantity : maxSellQuantity;
    }

    const finalVal = Math.max(target, 0);
    setQuantity(finalVal);
    setCustomInput(finalVal.toString());
  };

  const handleInputChange = (val: string) => {
    setCustomInput(val);
    const parsed = parseInt(val, 10);
    if (!isNaN(parsed) && parsed >= 0) {
      setQuantity(parsed);
    } else {
      setQuantity(0);
    }
  };

  const handleExecute = async () => {
    if (quantity <= 0) {
      toast("error", "Invalid Quantity", "Order quantity must be at least 1 share.");
      return;
    }

    if (side === "BUY" && totalCost > cashBalance) {
      toast(
        "error",
        "Insufficient Buying Power",
        `Required ${formatCurrency(totalCost)}, but available paper cash is ${formatCurrency(cashBalance)}.`
      );
      return;
    }

    if (side === "SELL" && quantity > ownedQuantity) {
      toast(
        "error",
        "Position Limit Exceeded",
        `You currently own ${ownedQuantity} shares of ${stock.symbol}. Cannot sell ${quantity}.`
      );
      return;
    }

    try {
      if (side === "BUY") {
        await buyMutation.mutateAsync({
          symbol: stock.symbol,
          quantity,
        });
        toast(
          "success",
          "Order Matched & Executed",
          `Bought ${quantity} shares of ${stock.symbol} @ ${formatCurrency(effectivePrice)}`
        );
      } else {
        await sellMutation.mutateAsync({
          symbol: stock.symbol,
          quantity,
        });
        toast(
          "success",
          "Order Matched & Executed",
          `Sold ${quantity} shares of ${stock.symbol} @ ${formatCurrency(effectivePrice)}`
        );
      }
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      toast(
        "error",
        "Execution Rejected",
        error.response?.data?.message || "Order could not be processed by matching engine."
      );
    }
  };

  const isPending = buyMutation.isPending || sellMutation.isPending;

  return (
    <div className="flex flex-col rounded-xl border border-border-subtle bg-surface p-4 select-none font-mono">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border-subtle pb-3 mb-3">
        <div className="flex items-center gap-1.5">
          <Zap className="h-4 w-4 text-emerald" />
          <span className="text-xs font-bold text-text-primary tracking-wide uppercase">
            Fast Order Ticket
          </span>
        </div>
        <span className="text-[10px] text-text-muted">INSTANT FILL</span>
      </div>

      {/* Buy / Sell Segmented Switch */}
      <div className="grid grid-cols-2 gap-1 rounded-lg border border-border-subtle bg-surface-elevated/80 p-1 mb-4">
        <button
          type="button"
          onClick={() => setSide("BUY")}
          className={cn(
            "flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-bold transition-all cursor-pointer",
            side === "BUY"
              ? "bg-emerald text-black shadow-md shadow-emerald/20"
              : "text-text-muted hover:text-text-primary"
          )}
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
          <span>BUY / LONG</span>
        </button>

        <button
          type="button"
          onClick={() => setSide("SELL")}
          className={cn(
            "flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-bold transition-all cursor-pointer",
            side === "SELL"
              ? "bg-crimson text-white shadow-md shadow-crimson/20"
              : "text-text-muted hover:text-text-primary"
          )}
        >
          <ArrowDownRight className="h-3.5 w-3.5" />
          <span>SELL / SHORT</span>
        </button>
      </div>

      {/* Execution Price & Position Context */}
      <div className="space-y-2 mb-4 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-text-muted">Execution Price:</span>
          <span className="font-bold text-text-primary tabular-nums">
            {formatCurrency(effectivePrice)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-text-muted">Available Cash:</span>
          <span className="text-text-secondary tabular-nums">
            {formatCurrency(cashBalance)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-text-muted">Open Position:</span>
          <span className="text-text-secondary tabular-nums">
            {ownedQuantity} shares ({formatCurrency(ownedQuantity * effectivePrice)})
          </span>
        </div>
      </div>

      {/* Quantity Input */}
      <div className="space-y-1.5 mb-3">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="order-quantity" className="text-text-muted uppercase text-[11px]">
            Quantity (Shares)
          </label>
          <span className="text-[10px] text-text-muted">
            Max: {side === "BUY" ? maxBuyQuantity : maxSellQuantity}
          </span>
        </div>
        <div className="relative">
          <input
            id="order-quantity"
            type="number"
            min="1"
            value={customInput}
            onChange={(e) => handleInputChange(e.target.value)}
            className="w-full rounded-lg border border-border-subtle bg-surface-elevated px-3 py-2 text-sm font-mono text-text-primary tabular-nums focus:border-emerald focus:outline-none"
          />
        </div>
      </div>

      {/* Preset Quantity Chips */}
      <div className="grid grid-cols-5 gap-1 mb-4 text-[10px]">
        {[10, 50, 100].map((qty) => (
          <button
            key={qty}
            type="button"
            onClick={() => handleQuantityPreset(qty)}
            className="rounded border border-border-subtle bg-surface px-1.5 py-1 text-text-muted hover:border-border-strong hover:text-text-primary transition-colors cursor-pointer"
          >
            +{qty}
          </button>
        ))}
        <button
          type="button"
          onClick={() => handleQuantityPreset("50%")}
          className="rounded border border-border-subtle bg-surface px-1.5 py-1 text-text-muted hover:border-border-strong hover:text-text-primary transition-colors cursor-pointer"
        >
          50%
        </button>
        <button
          type="button"
          onClick={() => handleQuantityPreset("max")}
          className="rounded border border-border-subtle bg-surface px-1.5 py-1 text-text-muted hover:border-border-strong hover:text-text-primary transition-colors cursor-pointer"
        >
          MAX
        </button>
      </div>

      {/* Total Capital Requirement */}
      <div className="rounded-lg border border-border-subtle bg-surface-elevated/50 p-2.5 mb-4 text-xs space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-text-muted">Estimated Capital:</span>
          <span className="font-bold text-text-primary tabular-nums">
            {formatCurrency(totalCost)}
          </span>
        </div>
        {side === "BUY" && totalCost > cashBalance && (
          <p className="text-[10px] text-crimson flex items-center gap-1">
            <AlertCircle className="h-3 w-3 shrink-0" />
            Exceeds available paper cash balance
          </p>
        )}
        {side === "SELL" && quantity > ownedQuantity && (
          <p className="text-[10px] text-crimson flex items-center gap-1">
            <AlertCircle className="h-3 w-3 shrink-0" />
            Exceeds owned shares ({ownedQuantity})
          </p>
        )}
      </div>

      {/* Execution Button */}
      <Button
        type="button"
        variant={side === "BUY" ? "primary" : "danger"}
        size="lg"
        loading={isPending}
        disabled={side === "BUY" ? isBuyDisabled : isSellDisabled}
        onClick={handleExecute}
        className="w-full text-xs font-bold tracking-wider"
      >
        <span>
          {side === "BUY" ? `EXECUTE BUY ${quantity} SHARES` : `EXECUTE SELL ${quantity} SHARES`}
        </span>
      </Button>
    </div>
  );
}

