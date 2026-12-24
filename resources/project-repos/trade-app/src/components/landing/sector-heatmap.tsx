import { formatPercent } from "@/lib/utils";

interface SectorTile {
  name: string;
  weight: string;
  change: number;
  stocks: string[];
}

const SECTOR_DATA: SectorTile[] = [
  { name: "Energy & Petrochemicals", weight: "28%", change: 1.85, stocks: ["RELIANCE", "BPCL", "ONGC"] },
  { name: "Information Technology", weight: "22%", change: 2.15, stocks: ["TCS", "INFY", "WIPRO"] },
  { name: "Banking & Financials", weight: "24%", change: -0.45, stocks: ["HDFCBANK", "ICICIBANK", "SBIN"] },
  { name: "Automotive", weight: "14%", change: 3.2, stocks: ["TATAMOTORS", "MARUTI", "M&M"] },
  { name: "Fast Moving Consumer", weight: "12%", change: 0.25, stocks: ["ITC", "HINDUNILVR"] },
];

export function SectorHeatmap() {
  return (
    <section className="py-16 md:py-20 border-b border-border-subtle bg-void">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald">
              Market Depth Analysis
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight">
              Sector Performance Heatmap
            </h2>
          </div>
          <div className="font-mono text-xs text-text-muted">
            Live Spring Boot Aggregation · Daily Change %
          </div>
        </div>

        {/* Heatmap Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SECTOR_DATA.map((sector) => {
            const isBull = sector.change >= 0;
            return (
              <div
                key={sector.name}
                className={`rounded-xl border p-4 transition-all hover:scale-[1.01] ${
                  isBull
                    ? "border-emerald/30 bg-emerald/5 hover:border-emerald"
                    : "border-crimson/30 bg-crimson/5 hover:border-crimson"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-text-primary">
                    {sector.name}
                  </span>
                  <span
                    className={`font-mono text-xs font-bold px-1.5 py-0.5 rounded ${
                      isBull ? "bg-emerald/20 text-emerald" : "bg-crimson/20 text-crimson"
                    }`}
                  >
                    {formatPercent(sector.change)}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {sector.stocks.map((stock) => (
                    <span
                      key={stock}
                      className="rounded bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-text-secondary border border-border-subtle"
                    >
                      {stock}
                    </span>
                  ))}
                </div>

                <div className="mt-3 flex justify-between font-mono text-[10px] text-text-muted pt-2 border-t border-border-subtle">
                  <span>Index Weight: {sector.weight}</span>
                  <span>Simulated Flow</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

