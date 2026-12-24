import React from "react";
import { cn } from "@/lib/utils";

export interface SpinnerProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  label?: string;
}

export function Spinner({ size = "md", className, label }: SpinnerProps) {
  const sizeStyles = {
    sm: "h-4 w-4 border-[1.5px]",
    md: "h-6 w-6 border-2",
    lg: "h-8 w-8 border-2",
    xl: "h-12 w-12 border-[2.5px]",
  };

  return (
    <div className={cn("inline-flex flex-col items-center justify-center gap-2", className)}>
      <div
        className={cn(
          "rounded-full border-border-strong border-t-emerald animate-spin",
          sizeStyles[size]
        )}
        role="status"
        aria-label={label || "Loading"}
      />
      {label && (
        <span className="font-mono text-xs text-text-muted tracking-wider uppercase">
          {label}
        </span>
      )}
    </div>
  );
}

