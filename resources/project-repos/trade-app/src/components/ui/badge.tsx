import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "emerald" | "crimson" | "amber" | "cyan" | "muted" | "outline";
  size?: "sm" | "md";
}

export function Badge({
  className,
  variant = "muted",
  size = "md",
  ...props
}: BadgeProps) {
  const variantStyles = {
    emerald:
      "bg-emerald/10 text-emerald border border-emerald/30 font-semibold",
    crimson:
      "bg-crimson/10 text-crimson border border-crimson/30 font-semibold",
    amber:
      "bg-amber/10 text-amber border border-amber/30 font-semibold",
    cyan:
      "bg-cyan/10 text-cyan border border-cyan/30 font-semibold",
    muted:
      "bg-surface-elevated text-text-secondary border border-border-subtle",
    outline:
      "bg-transparent text-text-primary border border-border-strong",
  };

  const sizeStyles = {
    sm: "px-1.5 py-0.5 text-[10px]",
    md: "px-2.5 py-1 text-xs",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md font-mono tracking-wide uppercase select-none",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    />
  );
}

