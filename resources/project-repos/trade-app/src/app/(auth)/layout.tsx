"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Terminal, Zap, TrendingUp } from "lucide-react";
import { useGuestGuard } from "@/hooks/use-auth-guard";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useGuestGuard();

  return (
    <div className="relative min-h-screen w-full bg-void flex flex-col justify-between overflow-hidden">
      {/* Background Architectural Grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      
      {/* Ambient Horizon Glow */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -z-10 h-96 w-full max-w-3xl -translate-x-1/2 rounded-full bg-emerald/5 blur-[140px]" />

      {/* Top Brand Bar */}
      <header className="w-full border-b border-border-subtle bg-surface-glass backdrop-blur-md px-6 py-3.5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-7 w-7 items-center justify-center rounded border border-emerald/40 bg-emerald/10 font-mono text-xs font-black text-emerald transition-all group-hover:border-emerald group-hover:shadow-[0_0_12px_rgba(0,245,155,0.25)]">
            T/A
          </span>
          <span className="font-mono text-sm font-bold tracking-wider text-text-primary">
            Trade<span className="text-emerald">App</span>
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Landing</span>
        </Link>
      </header>

      {/* Main Form Canvas */}
      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-md">
          {children}
        </div>
      </main>

      {/* Bottom Architectural Telemetry Footer */}
      <footer className="w-full border-t border-border-subtle py-4 px-6 text-center font-mono text-[11px] text-text-muted flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse" />
          <span>SECURE AUTH PROTOCOL · JWT 256-BIT</span>
        </div>
        <span>TradeApp Institutional Simulation Workstation</span>
      </footer>
    </div>
  );
}

