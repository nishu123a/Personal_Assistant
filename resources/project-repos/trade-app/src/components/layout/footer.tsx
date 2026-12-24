import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface-elevated/50 py-12 text-xs font-mono text-text-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded border border-emerald/30 bg-emerald/10 font-mono text-xs font-bold text-emerald">
                T/A
              </span>
              <span className="font-mono text-sm font-bold text-text-primary tracking-wider">
                Trade<span className="text-emerald">App</span>
              </span>
            </div>
            <p className="text-text-secondary max-w-sm font-sans text-xs">
              Institutional-grade simulated stock trading workstation. High-frequency paper order matching and real-time STOMP market telemetry.
            </p>
            <div className="font-mono text-[11px] text-text-muted">
              Disclaimer: TradeApp is exclusively an educational simulation platform. It does not handle real currency or execute real market transactions.
            </div>
          </div>

          <div>
            <h4 className="font-bold text-text-primary uppercase tracking-wider mb-3">Workstation</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/terminal/RELIANCE" className="hover:text-emerald transition-colors">
                  Pro Terminal
                </Link>
              </li>
              <li>
                <Link href="/markets" className="hover:text-emerald transition-colors">
                  Market Screener
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-emerald transition-colors">
                  Bento Dashboard
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-emerald transition-colors">
                  Portfolio Vault
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-text-primary uppercase tracking-wider mb-3">System</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse" />
                <span>API Gateway: 8080</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse" />
                <span>STOMP WebSocket: Active</span>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-emerald transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-emerald transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px]">
          <span>© {new Date().getFullYear()} TradeApp Workstation. All rights reserved.</span>
          <span className="text-emerald">Powered by Trade-X Spring Boot Engine</span>
        </div>
      </div>
    </footer>
  );
}

