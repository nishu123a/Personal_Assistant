import React from "react";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | TradeApp",
  description: "TradeApp privacy and data protection policies for simulated trading accounts.",
};

export default function PrivacyPage() {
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
          <div className="inline-flex items-center gap-2 rounded-md border border-emerald/30 bg-emerald/10 px-3 py-1 font-mono text-xs font-bold text-emerald">
            <Shield className="h-3.5 w-3.5" />
            <span>DATA PRIVACY POLICY</span>
          </div>
          <h1 className="font-mono text-3xl sm:text-4xl font-extrabold text-text-primary">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-text-muted">
            Last Updated: September 2026 · Version 1.0
          </p>
        </div>

        <div className="space-y-8 text-sm text-text-secondary leading-relaxed font-sans">
          <section className="space-y-3">
            <h2 className="font-mono text-lg font-bold text-text-primary">1. Information We Collect</h2>
            <p>
              TradeApp operates as a zero-KYC simulated trading platform. We do not collect government identification,
              bank account numbers, tax identification, or payment card data. The only information collected
              includes your account name, email address, and encrypted authentication credentials.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-lg font-bold text-text-primary">2. Simulation Data & Telemetry</h2>
            <p>
              Simulated trades, portfolio balances, watchlist entries, and price alert rules created within
              TradeApp are stored securely on our database instances solely to provide you with continuous
              access to your paper trading history across devices.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-lg font-bold text-text-primary">3. Data Security & Storage</h2>
            <p>
              User passwords are salted and hashed using industry-standard BCrypt algorithms before persistence.
              All network transmissions occur over TLS 1.3 / HTTPS and WSS (secure WebSockets).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-lg font-bold text-text-primary">4. Cookies & Local Storage</h2>
            <p>
              TradeApp uses local browser storage exclusively for holding authentication tokens
              (`tradeapp_access_token` and `tradeapp_refresh_token`) and your active theme preference (`tradeapp_theme`).
              We do not utilize tracking cookies or third-party behavioral profiling.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

