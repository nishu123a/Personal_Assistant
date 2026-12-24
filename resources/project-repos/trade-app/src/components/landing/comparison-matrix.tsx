import { Check, X } from "lucide-react";

export function ComparisonMatrix() {
  const rows = [
    {
      feature: "Market Data Streaming",
      tradeApp: "Sub-second STOMP WebSocket",
      legacy: "15-minute polling or delayed",
    },
    {
      feature: "Candlestick Telemetry",
      tradeApp: "TradingView Lightweight Canvas (1s, 1m, 1h, D)",
      legacy: "Static SVG line graphs",
    },
    {
      feature: "Account Verification (KYC)",
      tradeApp: "Zero KYC, instant 30-second access",
      legacy: "Aadhaar, PAN & broker linkage required",
    },
    {
      feature: "Execution Latency",
      tradeApp: "< 50ms direct in-memory matching",
      legacy: "2 to 5 second simulated delay",
    },
    {
      feature: "Custom Threshold Alerts",
      tradeApp: "Rule-based push notifications (ABOVE / BELOW)",
      legacy: "Unavailable or email digest only",
    },
    {
      feature: "Simulated Margin Vault",
      tradeApp: "₹10,00,000 risk-free capital with instant reset",
      legacy: "Limited ₹50,000 or rigid limits",
    },
  ];

  return (
    <section id="matrix" className="py-16 md:py-24 border-b border-border-subtle bg-void">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald">
            Performance Benchmark
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
            Built for Serious Execution.
          </h2>
          <p className="mt-3 text-text-secondary text-sm sm:text-base">
            See how TradeApp outperforms traditional retail paper simulators.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border-strong bg-surface">
          <table className="w-full text-left border-collapse font-mono text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-border-strong bg-surface-elevated">
                <th className="p-4 sm:p-5 text-text-muted font-medium">Capability</th>
                <th className="p-4 sm:p-5 text-emerald font-bold bg-emerald/5 border-x border-border-subtle">
                  TradeApp Workstation
                </th>
                <th className="p-4 sm:p-5 text-text-muted font-medium">Traditional Paper Simulators</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {rows.map((row, idx) => (
                <tr key={idx} className="hover:bg-surface-elevated/50 transition-colors">
                  <td className="p-4 sm:p-5 text-text-primary font-medium">{row.feature}</td>
                  <td className="p-4 sm:p-5 text-text-primary bg-emerald/5 border-x border-border-subtle font-semibold">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald shrink-0" />
                      <span>{row.tradeApp}</span>
                    </div>
                  </td>
                  <td className="p-4 sm:p-5 text-text-secondary">
                    <div className="flex items-center gap-2">
                      <X className="h-4 w-4 text-crimson shrink-0" />
                      <span>{row.legacy}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

