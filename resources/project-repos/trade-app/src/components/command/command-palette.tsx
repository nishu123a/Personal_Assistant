"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Terminal,
  Activity,
  Layers,
  Briefcase,
  History,
  Receipt,
  Star,
  Bell,
  User,
  Sun,
  Moon,
  LogOut,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { useTerminalStore } from "@/store/terminal.store";
import { useThemeStore } from "@/store/theme.store";
import { useAuthStore } from "@/store/auth.store";
import { useStockSearch } from "@/hooks/use-market-data";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { Dialog } from "@/components/ui/dialog";

interface CommandItem {
  id: string;
  category: "Navigation" | "Action" | "Stock";
  label: string;
  description?: string;
  icon: React.ReactNode;
  onSelect: () => void;
  badge?: string;
}

export function CommandPalette() {
  const router = useRouter();
  const open = useTerminalStore((s) => s.commandPaletteOpen);
  const setOpen = useTerminalStore((s) => s.setCommandPaletteOpen);
  const { theme, toggleTheme } = useThemeStore();
  const logout = useAuthStore((s) => s.logout);

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const searchResults = useStockSearch(query);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const navCommands: CommandItem[] = [
    {
      id: "nav-terminal",
      category: "Navigation",
      label: "Pro Trading Terminal",
      description: "Jump into active 3-pane trading cockpit",
      icon: <Terminal className="h-4 w-4 text-emerald" />,
      onSelect: () => {
        router.push("/terminal/RELIANCE");
        setOpen(false);
      },
    },
    {
      id: "nav-dashboard",
      category: "Navigation",
      label: "Bento Command Center",
      description: "Executive KPI strip & market movers",
      icon: <Activity className="h-4 w-4 text-cyan" />,
      onSelect: () => {
        router.push("/dashboard");
        setOpen(false);
      },
    },
    {
      id: "nav-markets",
      category: "Navigation",
      label: "Market Screener",
      description: "Institutional stock screener & heatmap",
      icon: <Layers className="h-4 w-4 text-emerald" />,
      onSelect: () => {
        router.push("/markets");
        setOpen(false);
      },
    },
    {
      id: "nav-portfolio",
      category: "Navigation",
      label: "Portfolio & Holdings",
      description: "Asset allocation treemap & P&L matrix",
      icon: <Briefcase className="h-4 w-4 text-amber" />,
      onSelect: () => {
        router.push("/portfolio");
        setOpen(false);
      },
    },
    {
      id: "nav-orders",
      category: "Navigation",
      label: "Order History & Audit",
      description: "Executed paper trades log",
      icon: <History className="h-4 w-4 text-cyan" />,
      onSelect: () => {
        router.push("/orders");
        setOpen(false);
      },
    },
    {
      id: "nav-transactions",
      category: "Navigation",
      label: "Ledger & Cash Flow",
      description: "Cash debits and credits",
      icon: <Receipt className="h-4 w-4 text-text-secondary" />,
      onSelect: () => {
        router.push("/transactions");
        setOpen(false);
      },
    },
    {
      id: "nav-watchlist",
      category: "Navigation",
      label: "Watchlist",
      description: "Pinned high-frequency instruments",
      icon: <Star className="h-4 w-4 text-amber" />,
      onSelect: () => {
        router.push("/watchlist");
        setOpen(false);
      },
    },
    {
      id: "nav-alerts",
      category: "Navigation",
      label: "Price Alerts",
      description: "Automated price threshold webhooks",
      icon: <Bell className="h-4 w-4 text-crimson" />,
      onSelect: () => {
        router.push("/alerts");
        setOpen(false);
      },
    },
    {
      id: "nav-profile",
      category: "Navigation",
      label: "Profile & Security",
      description: "Manage credentials and account settings",
      icon: <User className="h-4 w-4 text-text-secondary" />,
      onSelect: () => {
        router.push("/profile");
        setOpen(false);
      },
    },
  ];

  const actionCommands: CommandItem[] = [
    {
      id: "action-theme",
      category: "Action",
      label: `Toggle Theme (Current: ${theme})`,
      icon: theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
      onSelect: () => {
        toggleTheme();
        setOpen(false);
      },
    },
    {
      id: "action-logout",
      category: "Action",
      label: "Sign Out",
      description: "Terminate session and return to login",
      icon: <LogOut className="h-4 w-4 text-crimson" />,
      onSelect: () => {
        setOpen(false);
        void logout();
      },
    },
  ];

  const stockCommands: CommandItem[] = (searchResults.data ?? []).map((stock) => ({
    id: `stock-${stock.symbol}`,
    category: "Stock",
    label: `${stock.symbol} — ${stock.name}`,
    description: `${stock.exchange} · ${stock.sector}`,
    badge: formatCurrency(stock.referencePrice),
    icon: <TrendingUp className="h-4 w-4 text-emerald" />,
    onSelect: () => {
      router.push(`/terminal/${stock.symbol}`);
      setOpen(false);
    },
  }));

  const allItems = query.trim()
    ? [
        ...stockCommands,
        ...navCommands.filter(
          (c) =>
            c.label.toLowerCase().includes(query.toLowerCase()) ||
            c.description?.toLowerCase().includes(query.toLowerCase())
        ),
        ...actionCommands.filter((c) =>
          c.label.toLowerCase().includes(query.toLowerCase())
        ),
      ]
    : [...navCommands, ...actionCommands];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (allItems.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + allItems.length) % (allItems.length || 1));
    } else if (e.key === "Enter" && allItems[selectedIndex]) {
      e.preventDefault();
      allItems[selectedIndex].onSelect();
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      size="lg"
      className="p-0 overflow-hidden border-border-strong bg-surface"
    >
      <div className="flex items-center border-b border-border-subtle px-4 py-3">
        <Search className="h-5 w-5 text-text-muted shrink-0 mr-3" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedIndex(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search stock symbol, command, or jump to route..."
          className="w-full bg-transparent text-sm font-sans text-text-primary placeholder:text-text-muted focus:outline-none"
        />
        <span className="rounded border border-border-subtle bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-text-muted">
          ESC
        </span>
      </div>

      <div className="max-h-80 overflow-y-auto p-2 select-none">
        {allItems.length === 0 ? (
          <div className="py-8 text-center font-mono text-xs text-text-muted">
            No matching instruments or commands found for &ldquo;{query}&rdquo;
          </div>
        ) : (
          allItems.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <div
                key={item.id}
                onClick={item.onSelect}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-surface-elevated text-text-primary border border-border-strong shadow-sm"
                    : "text-text-secondary hover:bg-surface-elevated/50"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="shrink-0">{item.icon}</div>
                  <div className="min-w-0">
                    <p
                      className={`font-mono text-xs truncate ${
                        isSelected ? "text-emerald font-bold" : "text-text-primary font-medium"
                      }`}
                    >
                      {item.label}
                    </p>
                    {item.description && (
                      <p className="text-[11px] text-text-muted truncate font-sans">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 ml-3">
                  {item.badge && (
                    <span className="font-mono text-xs tabular-nums text-text-primary">
                      {item.badge}
                    </span>
                  )}
                  {isSelected && (
                    <ArrowRight className="h-3.5 w-3.5 text-emerald shrink-0" />
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="flex items-center justify-between border-t border-border-subtle bg-surface-elevated/40 px-4 py-2 font-mono text-[10px] text-text-muted">
        <div className="flex items-center gap-3">
          <span>↑↓ to navigate</span>
          <span>↵ to select</span>
        </div>
        <span>TradeApp Command Palette</span>
      </div>
    </Dialog>
  );
}

