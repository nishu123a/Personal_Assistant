import React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  prefixElement?: React.ReactNode;
  suffixElement?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      error,
      hint,
      prefixElement,
      suffixElement,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-mono font-medium text-text-secondary tracking-wide uppercase"
          >
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {prefixElement && (
            <div className="absolute left-3 flex items-center pointer-events-none text-text-muted">
              {prefixElement}
            </div>
          )}
          <input
            id={inputId}
            ref={ref}
            className={cn(
              "w-full rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-sm text-text-primary placeholder:text-text-muted transition-colors font-sans focus:border-emerald focus:bg-surface-elevated focus:outline-none focus:ring-1 focus:ring-emerald",
              prefixElement && "pl-9",
              suffixElement && "pr-9",
              error && "border-crimson focus:border-crimson focus:ring-crimson",
              className
            )}
            {...props}
          />
          {suffixElement && (
            <div className="absolute right-3 flex items-center text-text-muted">
              {suffixElement}
            </div>
          )}
        </div>
        {error && (
          <p className="text-xs font-mono text-crimson" role="alert">
            {error}
          </p>
        )}
        {hint && !error && (
          <p className="text-xs font-mono text-text-muted">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

