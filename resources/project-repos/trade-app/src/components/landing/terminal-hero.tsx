"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Terminal,
  Activity,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ChevronRight,
  Sliders,
  DollarSign,
  Cpu,
} from "lucide-react";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";

interface DemoTicker {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
}

const DEMO_TICKERS: DemoTicker[] = [
  {
    symbol: "RELIANCE",
    name: "Reliance Industries Ltd",
    price: 2940.1,
    change: 41.2,
    changePercent: 1.42,
    volume: "1.2M",
  },
  {
    symbol: "TCS",
    name: "Tata Consultancy Services",
    price: 3890.7,
    change: -25.5,
    changePercent: -0.65,
    volume: "840K",
  },
  {
    symbol: "INFY",
    name: "Infosys Limited",
    price: 1525.35,
    change: 32.1,
    changePercent: 2.15,
    volume: "2.1M",
  },
];

export function TerminalHero() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const [activeSymbol, setActiveSymbol] = useState<string>("RELIANCE");
  const [timeframe, setTimeframe] = useState<string>("1m");
  const [orderSide, setOrderSide] = useState<"BUY" | "SELL">("BUY");
  const [quantity, setQuantity] = useState<number>(10);

  // Simulated browser paper trading state
  const [simulatedPnl, setSimulatedPnl] = useState<number>(4120.0);
  const [simulatedBalance, setSimulatedBalance] = useState<number>(970599.0);
  const [executionFeedback, setExecutionFeedback] = useState<string | null>(null);

  const currentTicker = useMemo(
    () => DEMO_TICKERS.find((t) => t.symbol === activeSymbol) || DEMO_TICKERS[0],
    [activeSymbol]
  );

  const handleSimulateExecution = () => {
    const cost = quantity * currentTicker.price;
    if (orderSide === "BUY") {
      setSimulatedBalance((prev) => prev - cost);
      setSimulatedPnl((prev) => prev + quantity * 25.5);
      setExecutionFeedback(`MATCHED: BOUGHT ${quantity} ${currentTicker.symbol} @ ${formatCurrency(currentTicker.price)}`);
    } else {
      setSimulatedBalance((prev) => prev + cost);
      setSimulatedPnl((prev) => prev - quantity * 15.2);
      setExecutionFeedback(`MATCHED: SOLD ${quantity} ${currentTicker.symbol} @ ${formatCurrency(currentTicker.price)}`);
    }

    setTimeout(() => {
      setExecutionFeedback(null);
    }, 3500);
  };

  return (
    <section className="relative w-full pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden border-b border-border-subtle bg-void">
      {/* Background Architectural Grid Lines */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      {/* Subtle Top Neon Horizon Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -z-10 h-72 w-full max-w-4xl -translate-x-1/2 rounded-full bg-emerald/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Eyebrow Banner */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/30 bg-surface px-3 py-1 font-mono text-[11px] font-medium text-emerald shadow-[0_0_15px_rgba(0,245,155,0.1)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse" />
            INSTITUTIONAL PAPER TRADING TERMINAL
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-text-muted">
            <Zap className="h-3 w-3 text-amber" /> Sub-second STOMP Matching
          </span>
        </div>

        {/* Hero Title & Pitch */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-primary leading-[1.1]">
            Execute at the Speed of Market Makers.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald via-cyan to-emerald">
              Zero Risk. Pure Alpha.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-secondary leading-relaxed font-sans">
            Stress-test quantitative strategies and master price action with{" "}
            <strong className="text-text-primary font-mono font-bold">₹10,00,000</strong> in virtual capital.
            Integrated with real-time Spring Boot WebSocket feeds and professional candlestick telemetry.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={isAuthenticated ? "/dashboard" : "/register"}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald px-6 py-2.5 font-mono text-xs font-bold text-black transition-all hover:bg-emerald/90 hover:shadow-[0_0_20px_rgba(0,245,155,0.35)] cursor-pointer"
            >
              <span>{isAuthenticated ? "Enter Terminal" : "Start Paper Trading Free"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <Link
              href="/terminal/RELIANCE"
              className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 py-2.5 font-mono text-xs font-semibold text-text-primary transition-all hover:bg-surface-elevated hover:border-emerald/50"
            >
              <Terminal className="h-3.5 w-3.5 text-emerald" />
              <span>Explore Live Workstation</span>
            </Link>
          </div>
        </div>

        {/* ─── Interactive Pro Cockpit Mockup ───────────────────────────────── */}
        <div className="w-full max-w-5xl mx-auto rounded-xl border border-border-strong bg-surface shadow-2xl overflow-hidden backdrop-blur-xl">
          {/* Workstation Top Bar */}
          <div className="flex flex-wrap items-center justify-between border-b border-border-subtle bg-surface-elevated px-4 py-2.5 gap-3">
            {/* Symbol Switcher Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto">
              {DEMO_TICKERS.map((ticker) => (
                <button
                  key={ticker.symbol}
                  onClick={() => setActiveSymbol(ticker.symbol)}
                  className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer ${
                    activeSymbol === ticker.symbol
                      ? "bg-surface text-emerald border border-border-strong shadow-xs font-bold"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  <span>{ticker.symbol}</span>
                  <span
                    className={`text-[10px] ${
                      ticker.changePercent >= 0 ? "text-emerald" : "text-crimson"
                    }`}
                  >
                    {formatPercent(ticker.changePercent)}
                  </span>
                </button>
              ))}
            </div>

            {/* Interval Bar */}
            <div className="flex items-center gap-1 bg-surface rounded-md p-0.5 border border-border-subtle">
              {["1s", "1m", "5m", "1h", "1D"].map((int) => (
                <button
                  key={int}
                  onClick={() => setTimeframe(int)}
                  className={`rounded px-2 py-0.5 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                    timeframe === int
                      ? "bg-surface-elevated text-emerald font-bold"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  {int}
                </button>
              ))}
            </div>
          </div>

          {/* Workstation Cockpit Grid (Chart + Order Book + Ticket) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border-subtle">
            {/* Main Telemetry & Chart Area (7 Cols) */}
            <div className="lg:col-span-7 p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
                      {formatCurrency(currentTicker.price)}
                    </h3>
                    <p className="font-mono text-xs text-text-muted mt-0.5">
                      {currentTicker.name} · NSE Simulated
                    </p>
                  </div>
                  <div
                    className={`inline-flex items-center gap-1 font-mono text-xs font-bold px-2 py-1 rounded ${
                      currentTicker.changePercent >= 0
                        ? "bg-emerald/10 text-emerald"
                        : "bg-crimson/10 text-crimson"
                    }`}
                  >
                    <span>
                      {currentTicker.change >= 0 ? "+" : ""}
                      {currentTicker.change} ({formatPercent(currentTicker.changePercent)})
                    </span>
                  </div>
                </div>

                {/* Candlestick Visualization Canvas Stub */}
                <div className="mt-4 h-48 sm:h-56 w-full rounded-lg border border-border-subtle bg-void/70 p-3 flex flex-col justify-between relative overflow-hidden">
                  <div className="flex items-center justify-between text-[10px] font-mono text-text-muted">
                    <span>O: {currentTicker.price - 12.0}</span>
                    <span>H: {currentTicker.price + 28.5}</span>
                    <span>L: {currentTicker.price - 18.2}</span>
                    <span>C: {currentTicker.price}</span>
                    <span>VOL: {currentTicker.volume}</span>
                  </div>

                  {/* Simulated Candle Graphic SVG */}
                  <svg className="w-full h-32 stroke-emerald fill-emerald/10" viewBox="0 0 400 120">
                    <polyline
                      fill="none"
                      stroke="#00f59b"
                      strokeWidth="2"
                      points="0,80 30,75 60,85 90,65 120,70 150,50 180,55 210,40 240,45 270,30 300,38 330,25 360,32 400,18"
                    />
                    <path
                      d="M0,80 L30,75 L60,85 L90,65 L120,70 L150,50 L180,55 L210,40 L240,45 L270,30 L300,38 L330,25 L360,32 L400,18 L400,120 L0,120 Z"
                      fill="url(#emerald-grad)"
                      opacity="0.15"
                    />
                    <defs>
                      <linearGradient id="emerald-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#00f59b" />
                        <stop offset="100%" stopColor="transparent" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="flex items-center justify-between text-[10px] font-mono text-text-muted">
                    <span>09:15</span>
                    <span>11:30</span>
                    <span>13:45</span>
                    <span>15:30 IST</span>
                  </div>
                </div>
              </div>

              {/* Real-time Portfolio Snapshot Strip */}
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2 pt-3 border-t border-border-subtle">
                <div className="rounded bg-surface-elevated p-2 border border-border-subtle">
                  <span className="block font-mono text-[10px] text-text-muted">Simulated Balance</span>
                  <span className="font-mono text-xs font-bold text-text-primary">
                    {formatCurrency(simulatedBalance)}
                  </span>
                </div>
                <div className="rounded bg-surface-elevated p-2 border border-border-subtle">
                  <span className="block font-mono text-[10px] text-text-muted">Simulated P&L</span>
                  <span className="font-mono text-xs font-bold text-emerald">
                    +{formatCurrency(simulatedPnl)}
                  </span>
                </div>
                <div className="col-span-2 sm:col-span-1 rounded bg-surface-elevated p-2 border border-border-subtle">
                  <span className="block font-mono text-[10px] text-text-muted">Engine Slippage</span>
                  <span className="font-mono text-xs font-bold text-cyan">0.00% Zero Delay</span>
                </div>
              </div>
            </div>

            {/* Fast Order Ticket & Simulated Tape (5 Cols) */}
            <div className="lg:col-span-5 p-4 sm:p-5 flex flex-col justify-between bg-surface-elevated/40">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-text-primary">Fast Order Ticket</span>
                  <span className="font-mono text-[10px] text-emerald bg-emerald/10 px-1.5 py-0.5 rounded border border-emerald/20">
                    Direct Paper Match
                  </span>
                </div>

                {/* Side Toggle: Buy / Sell */}
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-surface p-1 border border-border-subtle mb-3">
                  <button
                    onClick={() => setOrderSide("BUY")}
                    className={`py-1.5 font-mono text-xs font-bold rounded transition-all cursor-pointer ${
                      orderSide === "BUY"
                        ? "bg-emerald text-black shadow-xs"
                        : "text-text-muted hover:text-text-primary"
                    }`}
                  >
                    BUY (LONG)
                  </button>
                  <button
                    onClick={() => setOrderSide("SELL")}
                    className={`py-1.5 font-mono text-xs font-bold rounded transition-all cursor-pointer ${
                      orderSide === "SELL"
                        ? "bg-crimson text-white shadow-xs"
                        : "text-text-muted hover:text-text-primary"
                    }`}
                  >
                    SELL (SHORT)
                  </button>
                </div>

                {/* Quantity Presets */}
                <div className="space-y-1.5 mb-4">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-text-muted">Order Qty:</span>
                    <span className="font-bold text-text-primary">{quantity} Shares</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[5, 10, 25, 50].map((qty) => (
                      <button
                        key={qty}
                        onClick={() => setQuantity(qty)}
                        className={`rounded border py-1 font-mono text-xs font-medium transition-colors cursor-pointer ${
                          quantity === qty
                            ? "border-emerald bg-emerald/10 text-emerald"
                            : "border-border-subtle bg-surface text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        {qty}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Estimated Order Value */}
                <div className="rounded-lg bg-surface p-2.5 border border-border-subtle space-y-1 mb-4 font-mono text-xs">
                  <div className="flex justify-between text-text-muted">
                    <span>Est. Margin Required:</span>
                    <span className="text-text-primary tabular-nums">
                      {formatCurrency(quantity * currentTicker.price)}
                    </span>
                  </div>
                  <div className="flex justify-between text-text-muted">
                    <span>Brokerage Fee:</span>
                    <span className="text-emerald font-bold">₹0.00 (Free)</span>
                  </div>
                </div>
              </div>

              {/* Execution Action Button */}
              <div>
                <button
                  onClick={handleSimulateExecution}
                  className={`w-full py-2.5 rounded-lg font-mono text-xs font-bold tracking-wider transition-all cursor-pointer ${
                    orderSide === "BUY"
                      ? "bg-emerald text-black hover:bg-emerald/90 hover:shadow-[0_0_15px_rgba(0,245,155,0.3)]"
                      : "bg-crimson text-white hover:bg-crimson/90 hover:shadow-[0_0_15px_rgba(255,59,105,0.3)]"
                  }`}
                >
                  EXECUTE PAPER {orderSide} {quantity} {currentTicker.symbol}
                </button>

                {executionFeedback && (
                  <p className="mt-2 text-center font-mono text-[11px] font-bold text-emerald animate-pulse">
                    {executionFeedback}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="rounded-lg border border-border-subtle bg-surface p-4">
            <DollarSign className="h-4 w-4 text-emerald mx-auto mb-1" />
            <div className="font-mono text-xl font-extrabold text-text-primary">₹10 Lakhs</div>
            <div className="font-mono text-xs text-text-muted">Instant Paper Margin</div>
          </div>
          <div className="rounded-lg border border-border-subtle bg-surface p-4">
            <Cpu className="h-4 w-4 text-cyan mx-auto mb-1" />
            <div className="font-mono text-xl font-extrabold text-text-primary">&lt; 50ms</div>
            <div className="font-mono text-xs text-text-muted">WebSocket Latency</div>
          </div>
          <div className="rounded-lg border border-border-subtle bg-surface p-4">
            <ShieldCheck className="h-4 w-4 text-amber mx-auto mb-1" />
            <div className="font-mono text-xl font-extrabold text-text-primary">Zero KYC</div>
            <div className="font-mono text-xs text-text-muted">Instant Sandbox Access</div>
          </div>
          <div className="rounded-lg border border-border-subtle bg-surface p-4">
            <TrendingUp className="h-4 w-4 text-emerald mx-auto mb-1" />
            <div className="font-mono text-xl font-extrabold text-text-primary">NSE / BSE</div>
            <div className="font-mono text-xs text-text-muted">Top Indian Equities</div>
          </div>
        </div>
      </div>
    </section>
  );
}

