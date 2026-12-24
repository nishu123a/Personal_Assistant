import React from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: React.ReactNode;
  badge?: React.ReactNode;
  icon?: React.ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  variant?: "segmented" | "underline" | "chips";
  className?: string;
  size?: "sm" | "md";
}

export function Tabs({
  tabs,
  activeTab,
  onChange,
  variant = "segmented",
  className,
  size = "md",
}: TabsProps) {
  if (variant === "segmented") {
    return (
      <div
        className={cn(
          "inline-flex items-center rounded-lg border border-border-subtle bg-surface-elevated/80 p-1 font-mono text-xs select-none",
          className
        )}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-medium transition-all cursor-pointer",
                size === "sm" && "px-2 py-0.5 text-[11px]",
                isActive
                  ? "bg-surface text-emerald shadow-sm border border-border-strong font-bold"
                  : "text-text-secondary hover:text-text-primary hover:bg-surface/50"
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge && <span className="ml-1">{tab.badge}</span>}
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === "underline") {
    return (
      <div
        className={cn(
          "flex items-center gap-6 border-b border-border-subtle font-mono text-xs select-none",
          className
        )}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={cn(
                "relative pb-2.5 font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5",
                isActive
                  ? "text-emerald font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-emerald"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge && <span className="ml-1">{tab.badge}</span>}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-1.5 font-mono text-xs", className)}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={cn(
              "rounded-md border px-3 py-1.5 font-medium transition-all cursor-pointer",
              isActive
                ? "border-emerald bg-emerald/10 text-emerald font-bold"
                : "border-border-subtle bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary"
            )}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {tab.badge && <span className="ml-1">{tab.badge}</span>}
          </button>
        );
      })}
    </div>
  );
}

