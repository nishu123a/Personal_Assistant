"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Terminal,
  Activity,
  Layers,
  Briefcase,
  History,
  Receipt,
  Star,
  Bell,
  Search,
  Moon,
  Sun,
  LogOut,
  User,
  ChevronDown,
} from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { useThemeStore } from "@/store/theme.store";
import { useTerminalStore } from "@/store/terminal.store";
import { useUnreadNotificationCount } from "@/hooks/use-notifications-data";
import { marketStream } from "@/services/market-stream";

export function TraderNavbar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();
  const setCommandPaletteOpen = useTerminalStore((s) => s.setCommandPaletteOpen);
  const unreadQuery = useUnreadNotificationCount();
  const unreadCount = unreadQuery.data?.count ?? 0;

  const [menuOpen, setMenuOpen] = useState(false);
  const [streamStatus, setStreamStatus] = useState(marketStream.getStatus());

  React.useEffect(() => {
    return marketStream.onStatusChange((status) => {
      setStreamStatus(status);
    });
  }, []);

  const navLinks = [
    { href: "/terminal/RELIANCE", label: "Terminal", icon: <Terminal className="h-3.5 w-3.5" /> },
    { href: "/dashboard", label: "Dashboard", icon: <Activity className="h-3.5 w-3.5" /> },
    { href: "/markets", label: "Markets", icon: <Layers className="h-3.5 w-3.5" /> },
    { href: "/portfolio", label: "Portfolio", icon: <Briefcase className="h-3.5 w-3.5" /> },
    { href: "/orders", label: "Orders", icon: <History className="h-3.5 w-3.5" /> },
    { href: "/transactions", label: "Transactions", icon: <Receipt className="h-3.5 w-3.5" /> },
    { href: "/watchlist", label: "Watchlist", icon: <Star className="h-3.5 w-3.5" /> },
    { href: "/alerts", label: "Alerts", icon: <Bell className="h-3.5 w-3.5" /> },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-subtle bg-surface-glass backdrop-blur-md select-none">
      <div className="flex h-12 w-full items-center justify-between px-3 sm:px-6">
        {/* Left: Brand & Telemetry */}
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="flex items-center gap-2 group shrink-0">
            <span className="flex h-6 w-6 items-center justify-center rounded border border-emerald/40 bg-emerald/10 font-mono text-[11px] font-black text-emerald transition-all group-hover:border-emerald group-hover:shadow-[0_0_10px_rgba(0,245,155,0.3)]">
              T/A
            </span>
            <span className="hidden md:inline font-mono text-xs font-bold tracking-wider text-text-primary">
              Trade<span className="text-emerald">App</span>
            </span>
          </Link>

          {/* Real-Time Telemetry Pill */}
          <div className="hidden lg:flex items-center gap-2 rounded-md border border-border-subtle bg-surface-elevated/70 px-2 py-0.5 font-mono text-[10px] text-text-muted">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                streamStatus === "connected"
                  ? "bg-emerald animate-pulse"
                  : streamStatus === "connecting"
                  ? "bg-amber animate-ping"
                  : "bg-crimson"
              }`}
            />
            <span className="text-text-secondary uppercase">
              {streamStatus === "connected"
                ? "STOMP LIVE"
                : streamStatus === "connecting"
                ? "CONNECTING"
                : "DISCONNECTED"}
            </span>
            <span className="text-border-strong">·</span>
            <span>PAPER ₹10L</span>
          </div>
        </div>

        {/* Center: Horizon Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/terminal/RELIANCE"
                ? pathname.startsWith("/terminal")
                : pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                  isActive
                    ? "bg-surface-elevated text-emerald font-bold border border-border-subtle shadow-xs"
                    : "text-text-secondary hover:text-text-primary hover:bg-surface"
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions Cluster */}
        <div className="flex items-center gap-2">
          {/* Quick Command Bar Trigger */}
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="flex items-center gap-2 rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono text-xs text-text-muted hover:border-border-strong hover:text-text-primary transition-colors cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search...</span>
            <kbd className="hidden sm:inline rounded border border-border-subtle bg-surface-elevated px-1 text-[10px]">
              ⌘K
            </kbd>
          </button>

          {/* Notifications Bell */}
          <Link
            href="/notifications"
            className="relative flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-surface text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="h-3.5 w-3.5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-crimson px-1 font-mono text-[9px] font-bold text-white">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </Link>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-surface text-text-muted hover:text-text-primary hover:border-border-strong transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 rounded-md border border-border-subtle bg-surface px-2 py-1 hover:border-border-strong transition-colors cursor-pointer"
            >
              <div className="flex h-5 w-5 items-center justify-center rounded bg-emerald/20 font-mono text-[10px] font-bold text-emerald">
                {user?.fullName?.charAt(0).toUpperCase() || "U"}
              </div>
              <span className="hidden sm:inline font-mono text-xs text-text-primary max-w-[100px] truncate">
                {user?.fullName || "Trader"}
              </span>
              <ChevronDown className="h-3 w-3 text-text-muted" />
            </button>

            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setMenuOpen(false)}
                />
                <div className="absolute right-0 mt-1.5 w-48 rounded-lg border border-border-strong bg-surface py-1 shadow-xl z-50 font-mono text-xs">
                  <div className="border-b border-border-subtle px-3 py-2">
                    <p className="font-bold text-text-primary truncate">
                      {user?.fullName || "Active Trader"}
                    </p>
                    <p className="text-[10px] text-text-muted truncate font-sans">
                      {user?.email || "trader@tradeapp.io"}
                    </p>
                  </div>

                  <Link
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-text-secondary hover:bg-surface-elevated hover:text-text-primary transition-colors"
                  >
                    <User className="h-3.5 w-3.5" />
                    <span>Profile & Settings</span>
                  </Link>

                  <div className="border-t border-border-subtle my-1" />

                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      void logout();
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-crimson hover:bg-surface-elevated transition-colors cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Secondary Scrollable Sub-bar */}
      <div className="flex xl:hidden overflow-x-auto border-t border-border-subtle px-3 py-1 gap-1 bg-surface scrollbar-none">
        {navLinks.map((link) => {
          const isActive =
            link.href === "/terminal/RELIANCE"
              ? pathname.startsWith("/terminal")
              : pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`inline-flex items-center gap-1 shrink-0 rounded px-2 py-1 font-mono text-[11px] whitespace-nowrap ${
                isActive
                  ? "bg-surface-elevated text-emerald font-bold"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          );
        })}
      </div>
    </header>
  );
}

