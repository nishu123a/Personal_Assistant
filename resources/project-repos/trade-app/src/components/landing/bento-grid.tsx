import { Activity, Bell, CandlestickChart, Database, Gauge, Layers, Shield, Zap } from "lucide-react";

export function BentoGrid() {
  return (
    <section id="capabilities" className="py-16 md:py-24 border-b border-border-subtle bg-void">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald">
            Workstation Infrastructure
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
            Institutional Tooling. Zero Financial Risk.
          </h2>
          <p className="mt-3 text-text-secondary text-sm sm:text-base">
            Every component in TradeApp is architected for precision, sub-second execution, and full market fidelity.
          </p>
        </div>

        {/* Asymmetric Bento Box Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Card 1 (Large - 2 Cols) */}
          <div className="md:col-span-2 rounded-xl border border-border-strong bg-surface p-6 flex flex-col justify-between group hover:border-emerald/40 transition-colors">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald/30 bg-emerald/10 text-emerald mb-4">
                <CandlestickChart className="h-5 w-5" />
              </div>
              <h3 className="font-mono text-lg font-bold text-text-primary">
                TradingView Lightweight Candlestick Canvas
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-text-secondary leading-relaxed">
                Render high-density price action across custom timeframes (`1s`, `1m`, `1h`, `1D`).
                Crosshair inspection HUD delivers tick-level open, high, low, close and volume telemetry directly from the Spring Boot historical archive.
              </p>
            </div>
            <div className="mt-6 rounded-lg bg-surface-elevated p-3 border border-border-subtle font-mono text-[11px] text-text-muted flex justify-between">
              <span>Timeframe: 1s, 1m, 1h, D, W, M</span>
              <span className="text-emerald">Zero Latency Lag</span>
            </div>
          </div>

          {/* Card 2 (1 Col) */}
          <div className="rounded-xl border border-border-strong bg-surface p-6 flex flex-col justify-between group hover:border-cyan/40 transition-colors">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan mb-4">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="font-mono text-base font-bold text-text-primary">
                Real-Time STOMP Streams
              </h3>
              <p className="mt-2 text-xs text-text-secondary leading-relaxed">
                Connect directly to the backend `/ws` broker. Subscribe to `/topic/{'{symbol}'}` for instant price ticks and micro-glow feedback.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-border-subtle font-mono text-[11px] text-cyan">
              &lt; 50ms Tick Delivery
            </div>
          </div>

          {/* Card 3 (1 Col) */}
          <div className="rounded-xl border border-border-strong bg-surface p-6 flex flex-col justify-between group hover:border-amber/40 transition-colors">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber/30 bg-amber/10 text-amber mb-4">
                <Bell className="h-5 w-5" />
              </div>
              <h3 className="font-mono text-base font-bold text-text-primary">
                Threshold Alert Webhooks
              </h3>
              <p className="mt-2 text-xs text-text-secondary leading-relaxed">
                Set custom trigger rules (`ABOVE` or `BELOW` target price). The backend automated scanner continuously matches real-time ticks.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-border-subtle font-mono text-[11px] text-amber">
              Automated Push Feeds
            </div>
          </div>

          {/* Card 4 (1 Col) */}
          <div className="rounded-xl border border-border-strong bg-surface p-6 flex flex-col justify-between group hover:border-emerald/40 transition-colors">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald/30 bg-emerald/10 text-emerald mb-4">
                <Database className="h-5 w-5" />
              </div>
              <h3 className="font-mono text-base font-bold text-text-primary">
                ₹10 Lakhs Virtual Vault
              </h3>
              <p className="mt-2 text-xs text-text-secondary leading-relaxed">
                Practice aggressive scalping or disciplined swing strategies without financial exposure. Track real-time realized and unrealized P&L.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-border-subtle font-mono text-[11px] text-emerald">
              Instant Simulated Ledger
            </div>
          </div>

          {/* Card 5 (2 Cols) */}
          <div className="md:col-span-2 rounded-xl border border-border-strong bg-surface p-6 flex flex-col justify-between group hover:border-border-strong transition-colors">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-strong bg-surface-elevated text-text-primary mb-4">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="font-mono text-lg font-bold text-text-primary">
                Enterprise Portfolio & Risk Audit
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-text-secondary leading-relaxed">
                Granular transparency over all positions. Evaluate sector exposure weights, average purchase costs, day P&L swings, and historical execution records with instant export.
              </p>
            </div>
            <div className="mt-6 rounded-lg bg-surface-elevated p-3 border border-border-subtle font-mono text-[11px] text-text-muted flex justify-between">
              <span>Full Audit Trail</span>
              <span className="text-text-primary">Tax & Slippage Free</span>
            </div>
          </div>

          {/* Card 6 (1 Col) */}
          <div className="rounded-xl border border-border-strong bg-surface p-6 flex flex-col justify-between group hover:border-emerald/40 transition-colors">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald/30 bg-emerald/10 text-emerald mb-4">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="font-mono text-base font-bold text-text-primary">
                Zero Friction Sign-In
              </h3>
              <p className="mt-2 text-xs text-text-secondary leading-relaxed">
                No Aadhaar, PAN card, or bank account required. Jump straight into the trading desk in under 30 seconds.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-border-subtle font-mono text-[11px] text-text-muted">
              100% Paper Sandbox
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

