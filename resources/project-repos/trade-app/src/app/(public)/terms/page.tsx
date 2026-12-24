import React from "react";
import Link from "next/link";
import { ArrowLeft, FileText, AlertTriangle } from "lucide-react";

export const metadata = {
  title: "Terms of Service | TradeApp",
  description: "Terms and conditions governing the use of TradeApp paper trading platform.",
};

export default function TermsPage() {
  return (
    <div className="py-12 md:py-20 bg-void">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-8">
        <div className="space-y-3 border-b border-border-subtle pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-text-primary mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
          <div className="inline-flex items-center gap-2 rounded-md border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-bold text-cyan">
            <FileText className="h-3.5 w-3.5" />
            <span>TERMS OF SERVICE</span>
          </div>
          <h1 className="font-mono text-3xl sm:text-4xl font-extrabold text-text-primary">
            Terms of Service
          </h1>
          <p className="text-xs font-mono text-text-muted">
            Last Updated: September 2026 · Version 1.0
          </p>
        </div>

        <div className="space-y-8 text-sm text-text-secondary leading-relaxed font-sans">
          <div className="rounded-xl border border-amber/30 bg-amber/5 p-4 font-mono text-xs text-amber flex items-start gap-3">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              IMPORTANT: TradeApp is exclusively an educational simulation tool. It does not process
              real financial transactions or hold real monetary deposits.
            </span>
          </div>

          <section className="space-y-3">
            <h2 className="font-mono text-lg font-bold text-text-primary">1. Acceptance of Terms</h2>
            <p>
              By accessing or using TradeApp, you agree to be bound by these Terms of Service.
              If you do not agree with any part of these terms, you may discontinue use of the platform.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-lg font-bold text-text-primary">2. Educational Paper Trading Only</h2>
            <p>
              All orders executed through TradeApp are simulated paper orders matched against real-time
              or synthetic market feeds. No real securities are purchased, transferred, or sold. The ₹10,00,000
              starting capital provided upon registration is purely virtual.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-lg font-bold text-text-primary">3. No Investment Advice</h2>
            <p>
              Information presented in TradeApp, including candlestick charts, market movers, technical indicators,
              and trending scores, is intended strictly for technical practice and research. Nothing on this platform
              constitutes financial, investment, legal, or tax advice.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-lg font-bold text-text-primary">4. Acceptable Platform Use</h2>
            <p>
              Traders agree not to deploy automated denial-of-service scripts, exploit algorithmic vulnerabilities,
              or reverse-engineer the underlying WebSocket communication protocols beyond normal educational inspection.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

