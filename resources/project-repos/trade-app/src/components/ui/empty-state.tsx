import React from "react";
import { Terminal, AlertCircle } from "lucide-react";
import { Button } from "./button";
import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
  isError?: boolean;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className,
  isError = false,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-8 text-center rounded-xl border border-dashed border-border-subtle bg-surface/40 select-none",
        isError && "border-crimson/30 bg-crimson/5",
        className
      )}
    >
      <div
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-muted mb-3.5",
          isError && "border-crimson/40 text-crimson bg-crimson/10"
        )}
      >
        {icon ? (
          icon
        ) : isError ? (
          <AlertCircle className="h-6 w-6" />
        ) : (
          <Terminal className="h-6 w-6" />
        )}
      </div>
      <h4 className="font-mono text-sm font-bold text-text-primary tracking-tight">
        {title}
      </h4>
      {description && (
        <p className="mt-1 max-w-sm text-xs text-text-secondary leading-relaxed font-sans">
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <div className="mt-4">
          <Button
            size="sm"
            variant={isError ? "danger" : "secondary"}
            onClick={onAction}
          >
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

