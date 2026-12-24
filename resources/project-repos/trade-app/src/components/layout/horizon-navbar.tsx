"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Terminal, Activity, Moon, Sun, ArrowUpRight } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { useThemeStore } from "@/store/theme.store";

export function HorizonNavbar() {
  const pathname = usePathname();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { theme, toggleTheme } = useThemeStore();

  const navLinks = [
    { href: "/terminal/RELIANCE", label: "Terminal" },
    { href: "/markets", label: "Markets" },
    { href: "#capabilities", label: "Engine Specs" },
    { href: "#matrix", label: "Benchmark" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-subtle bg-surface-glass backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Brand Section */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-emerald/30 bg-emerald/10 font-mono text-xs font-black text-emerald transition-all group-hover:border-emerald group-hover:shadow-[0_0_12px_rgba(0,245,155,0.25)]">
              T/A
            </span>
            <span className="font-mono text-sm font-bold tracking-wider text-text-primary">
              Trade<span className="text-emerald">App</span>
            </span>
          </Link>

          {/* Real-time Telemetry Status Pill */}
          <div className="hidden md:flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-2.5 py-1 text-[11px] font-mono text-text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse" />
            <span>STOMP /ws ACTIVE</span>
            <span className="text-border-strong">·</span>
            <span className="text-text-secondary">Paper Engine v1.0</span>
          </div>
        </div>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-3 py-1.5 text-xs font-mono transition-colors ${
                pathname === link.href
                  ? "bg-surface-elevated text-emerald border border-border-subtle"
                  : "text-text-secondary hover:text-text-primary hover:bg-surface"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-surface text-text-muted transition-colors hover:text-text-primary hover:border-border-strong cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          {isAuthenticated ? (
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 rounded-md border border-emerald bg-emerald/10 px-3.5 py-1.5 font-mono text-xs font-bold text-emerald transition-all hover:bg-emerald hover:text-black hover:shadow-[0_0_15px_rgba(0,245,155,0.3)]"
            >
              <Activity className="h-3.5 w-3.5" />
              <span>Dashboard</span>
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="hidden sm:inline-flex rounded-md px-3 py-1.5 font-mono text-xs text-text-secondary transition-colors hover:text-text-primary"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="flex items-center gap-1 rounded-md border border-emerald bg-emerald px-3.5 py-1.5 font-mono text-xs font-bold text-black transition-all hover:bg-emerald/90 hover:shadow-[0_0_15px_rgba(0,245,155,0.4)]"
              >
                <span>Launch Terminal</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

