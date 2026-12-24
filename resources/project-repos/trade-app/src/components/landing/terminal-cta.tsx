"use client";

import Link from "next/link";
import { ArrowRight, Terminal } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function TerminalCta() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      router.push(`/register?email=${encodeURIComponent(email)}`);
    } else {
      router.push("/register");
    }
  };

  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-void">
      <div className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-72 w-full max-w-4xl -translate-x-1/2 rounded-full bg-emerald/10 blur-[140px]" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-surface px-3 py-1 font-mono text-xs text-emerald mb-6">
          <Terminal className="h-3.5 w-3.5" />
          <span>ZERO-KYC INSTANT WORKSTATION LAUNCH</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight">
          Ready to Trade Like an Institutional Desk?
        </h2>
        <p className="mt-4 text-sm sm:text-base text-text-secondary max-w-xl mx-auto">
          Create your paper trading account in 30 seconds. Access ₹10,00,000 in simulated liquidity and master your edge.
        </p>

        {/* Action Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-2 max-w-md mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your trader email..."
            className="w-full rounded-lg border border-border-strong bg-surface px-4 py-2.5 font-mono text-xs text-text-primary placeholder:text-text-muted focus:border-emerald focus:outline-none"
          />
          <button
            type="submit"
            className="w-full sm:w-auto shrink-0 rounded-lg bg-emerald px-6 py-2.5 font-mono text-xs font-bold text-black transition-all hover:bg-emerald/90 hover:shadow-[0_0_20px_rgba(0,245,155,0.4)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Launch</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>

        <p className="mt-4 font-mono text-[11px] text-text-muted">
          100% Risk-Free Simulation · No credit card · Instant reset available
        </p>
      </div>
    </section>
  );
}

