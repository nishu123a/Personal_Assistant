"use client";

import React, { useState, useEffect } from "react";
import { formatCurrency, formatNumber, cn } from "@/lib/utils";
import type { PriceResponse } from "@/types/api.types";

export interface DepthTapeSimulatorProps {
  basePrice: number;
  livePrice: PriceResponse | null;
}

interface DepthLevel {
  price: number;
  size: number;
  total: number;
  depthPct: number;
}

interface TapePrint {
  id: string;
  time: string;
  price: number;
  size: number;
  side: "BUY" | "SELL";
}

export function DepthTapeSimulator({
  basePrice,
  livePrice,
}: DepthTapeSimulatorProps) {
  const [activeTab, setActiveTab] = useState<"book" | "tape">("book");
  const [tapePrints, setTapePrints] = useState<TapePrint[]>([]);

  const centerPrice = livePrice?.price ?? basePrice;

  // Generate dynamic Level 2 book based on current price
  const bids: DepthLevel[] = [
    { price: centerPrice * 0.9995, size: 450, total: 450, depthPct: 85 },
    { price: centerPrice * 0.9988, size: 320, total: 770, depthPct: 65 },
    { price: centerPrice * 0.9980, size: 680, total: 1450, depthPct: 100 },
    { price: centerPrice * 0.9972, size: 210, total: 1660, depthPct: 40 },
    { price: centerPrice * 0.9965, size: 540, total: 2200, depthPct: 75 },
  ];

  const asks: DepthLevel[] = [
    { price: centerPrice * 1.0005, size: 380, total: 380, depthPct: 60 },
    { price: centerPrice * 1.0012, size: 520, total: 900, depthPct: 90 },
    { price: centerPrice * 1.0020, size: 290, total: 1190, depthPct: 45 },
    { price: centerPrice * 1.0028, size: 610, total: 1800, depthPct: 95 },
    { price: centerPrice * 1.0035, size: 440, total: 2240, depthPct: 70 },
  ];

  // Simulated Time & Sales prints
  useEffect(() => {
    const interval = setInterval(() => {
      const isUp = Math.random() > 0.48;
      const variation = (Math.random() * 0.6 - 0.28) / 100;
      const tradePrice = +(centerPrice * (1 + variation)).toFixed(2);
      const tradeSize = Math.floor(Math.random() * 80) * 5 + 10;
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(
        now.getMinutes()
      ).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;

      const print: TapePrint = {
        id: `${Date.now()}-${Math.random()}`,
        time: timeStr,
        price: tradePrice,
        size: tradeSize,
        side: isUp ? "BUY" : "SELL",
      };

      setTapePrints((prev) => [print, ...prev.slice(0, 11)]);
    }, 2200);

    return () => clearInterval(interval);
  }, [centerPrice]);

  return (
    <div className="flex flex-col rounded-xl border border-border-subtle bg-surface p-3 font-mono text-[11px] select-none">
      {/* Sub tabs: Order Book vs Tape */}
      <div className="flex items-center justify-between border-b border-border-subtle pb-2 mb-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("book")}
            className={cn(
              "rounded px-2 py-0.5 text-[10px] font-bold transition-colors cursor-pointer",
              activeTab === "book"
                ? "bg-surface-elevated text-emerald border border-border-subtle"
                : "text-text-muted hover:text-text-primary"
            )}
          >
            ORDER BOOK (L2)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("tape")}
            className={cn(
              "rounded px-2 py-0.5 text-[10px] font-bold transition-colors cursor-pointer",
              activeTab === "tape"
                ? "bg-surface-elevated text-emerald border border-border-subtle"
                : "text-text-muted hover:text-text-primary"
            )}
          >
            TIME & SALES
          </button>
        </div>

        <span className="text-[10px] text-text-muted">NSE DEPTH</span>
      </div>

      {activeTab === "book" ? (
        <div className="space-y-1">
          {/* Table Header */}
          <div className="grid grid-cols-3 text-text-muted text-[10px] pb-1 border-b border-border-subtle/50">
            <span>PRICE</span>
            <span className="text-right">SIZE</span>
            <span className="text-right">TOTAL</span>
          </div>

          {/* Asks (Red) */}
          <div className="space-y-0.5">
            {asks.slice().reverse().map((ask, i) => (
              <div
                key={`ask-${i}`}
                className="relative grid grid-cols-3 py-0.5 px-1 tabular-nums text-text-secondary overflow-hidden"
              >
                <div
                  className="absolute right-0 top-0 bottom-0 bg-crimson/10 pointer-events-none"
                  style={{ width: `${ask.depthPct}%` }}
                />
                <span className="text-crimson font-medium relative z-10">
                  {ask.price.toFixed(2)}
                </span>
                <span className="text-right relative z-10">{ask.size}</span>
                <span className="text-right text-text-muted relative z-10">{ask.total}</span>
              </div>
            ))}
          </div>

          {/* Spread Ribbon */}
          <div className="flex items-center justify-between py-1 px-1 bg-surface-elevated rounded text-[10px] my-1 text-text-muted">
            <span>SPREAD: 0.10 (0.01%)</span>
            <span className="font-bold text-text-primary">{centerPrice.toFixed(2)}</span>
          </div>

          {/* Bids (Green) */}
          <div className="space-y-0.5">
            {bids.map((bid, i) => (
              <div
                key={`bid-${i}`}
                className="relative grid grid-cols-3 py-0.5 px-1 tabular-nums text-text-secondary overflow-hidden"
              >
                <div
                  className="absolute right-0 top-0 bottom-0 bg-emerald/10 pointer-events-none"
                  style={{ width: `${bid.depthPct}%` }}
                />
                <span className="text-emerald font-medium relative z-10">
                  {bid.price.toFixed(2)}
                </span>
                <span className="text-right relative z-10">{bid.size}</span>
                <span className="text-right text-text-muted relative z-10">{bid.total}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Time & Sales Tape */
        <div className="space-y-1">
          <div className="grid grid-cols-4 text-text-muted text-[10px] pb-1 border-b border-border-subtle/50">
            <span>TIME</span>
            <span>SIDE</span>
            <span className="text-right">PRICE</span>
            <span className="text-right">QTY</span>
          </div>

          <div className="space-y-0.5 max-h-[220px] overflow-y-auto">
            {tapePrints.length === 0 ? (
              <p className="text-center py-4 text-text-muted">Listening to trade stream...</p>
            ) : (
              tapePrints.map((p) => (
                <div
                  key={p.id}
                  className="grid grid-cols-4 py-0.5 px-1 tabular-nums text-[10px] border-b border-border-subtle/30"
                >
                  <span className="text-text-muted">{p.time}</span>
                  <span
                    className={cn(
                      "font-bold",
                      p.side === "BUY" ? "text-emerald" : "text-crimson"
                    )}
                  >
                    {p.side}
                  </span>
                  <span className="text-right text-text-primary">{p.price.toFixed(2)}</span>
                  <span className="text-right text-text-secondary">{p.size}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

