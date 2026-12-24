import React from "react";
import Link from "next/link";
import {
  Terminal,
  Cpu,
  Zap,
  ShieldCheck,
  TrendingUp,
  Activity,
  Layers,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About | TradeApp Institutional Paper Workstation",
  description:
    "Learn about TradeApp — an institutional-grade simulated paper trading workstation designed for active execution practice and quantitative strategy stress-testing.",
};

export default function AboutPage() {
  return (
    <div className="relative py-12 md:py-20 overflow-hidden bg-void">
      {/* Background Architectural Grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Header Header */}
        <div className="space-y-4 border-b border-border-subtle pb-8">
          <div className="inline-flex items-center gap-2 rounded-md border border-emerald/30 bg-emerald/10 px-3 py-1 font-mono text-xs font-bold text-emerald">
            <Sparkles className="h-3.5 w-3.5" />
            <span>ARCHITECTURAL SPECIFICATION</span>
          </div>

          <h1 className="font-mono text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary">
            The Institutional Paper Workstation
          </h1>

          <p className="text-base sm:text-lg text-text-secondary font-sans leading-relaxed">
            TradeApp was conceived to bridge the gap between consumer fintech toy simulators
            and high-frequency institutional trading desks.
          </p>
        </div>

        {/* Story Section */}
        <div className="mt-12 space-y-12">
          <section className="space-y-4">
            <h2 className="font-mono text-xl sm:text-2xl font-bold text-text-primary">
              Our Philosophy
            </h2>
            <p className="text-sm leading-relaxed text-text-secondary font-sans">
              Traditional paper trading applications suffer from two debilitating flaws:
              unrealistic 15-minute delayed data feeds that disguise real market volatility,
              and clunky consumer SaaS interfaces that fail to prepare traders for real execution speed.
            </p>
            <p className="text-sm leading-relaxed text-text-secondary font-sans">
              TradeApp redefines the training sandbox. Powered by a high-throughput Spring Boot
              microservices backend and connected to a direct STOMP WebSocket broker over native TCP,
              TradeApp streams sub-second ticks directly to an Obsidian Pro terminal interface.
            </p>
          </section>

          {/* Core Architecture Grid */}
          <section className="space-y-6">
            <h2 className="font-mono text-xl sm:text-2xl font-bold text-text-primary">
              System Architecture
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-border-strong bg-surface p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald/30 bg-emerald/10 text-emerald mb-3">
                  <Zap className="h-4 w-4" />
                </div>
                <h3 className="font-mono text-sm font-bold text-text-primary">
                  Sub-Second STOMP Engine
                </h3>
                <p className="mt-1.5 text-xs text-text-secondary leading-relaxed">
                  Real-time price streams over native WebSocket (/ws) with topic subscriptions.
                  Immediate 400ms visual glow feedback on every tick up or down.
                </p>
              </div>

              <div className="rounded-xl border border-border-strong bg-surface p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan mb-3">
                  <Activity className="h-4 w-4" />
                </div>
                <h3 className="font-mono text-sm font-bold text-text-primary">
                  TradingView Lightweight Charts
                </h3>
                <p className="mt-1.5 text-xs text-text-secondary leading-relaxed">
                  Hardware-accelerated canvas candlestick and volume histogram engine with
                  multi-timeframe granularities (1s, 1m, 1h, D, W, M) and hover crosshairs.
                </p>
              </div>

              <div className="rounded-xl border border-border-strong bg-surface p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber/30 bg-amber/10 text-amber mb-3">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <h3 className="font-mono text-sm font-bold text-text-primary">
                  Instant ₹10,00,000 Vault
                </h3>
                <p className="mt-1.5 text-xs text-text-secondary leading-relaxed">
                  Zero KYC required. Every new trader receives ten lakhs in simulated margin
                  to practice risk management, position sizing, and stop executions.
                </p>
              </div>

              <div className="rounded-xl border border-border-strong bg-surface p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald/30 bg-emerald/10 text-emerald mb-3">
                  <Terminal className="h-4 w-4" />
                </div>
                <h3 className="font-mono text-sm font-bold text-text-primary">
                  Floating Command Bar (⌘K)
                </h3>
                <p className="mt-1.5 text-xs text-text-secondary leading-relaxed">
                  Keyboard-first ergonomic navigation. Jump across symbols, screeners,
                  portfolio matrices, and trigger order executions without leaving your keys.
                </p>
              </div>
            </div>
          </section>

          {/* Educational Disclaimer */}
          <section className="rounded-xl border border-amber/30 bg-amber/5 p-6 font-mono text-xs">
            <h3 className="text-amber font-bold flex items-center gap-2 mb-2">
              <span>LEGAL & SIMULATION DISCLAIMER</span>
            </h3>
            <p className="text-text-secondary leading-relaxed font-sans">
              TradeApp is an educational paper trading simulation software. All funds, balances,
              holdings, and transactions depicted within this application are strictly virtual
              and possess no real monetary value. TradeApp does not provide investment advice,
              brokerage services, or execute actual market orders on financial exchanges.
            </p>
          </section>

          {/* CTA */}
          <div className="pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-mono text-base font-bold text-text-primary">
                Ready to test your execution speed?
              </h4>
              <p className="text-xs text-text-secondary">
                Deploy your paper capital in less than 30 seconds.
              </p>
            </div>
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto text-black font-bold">
                <span>Launch Terminal</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

