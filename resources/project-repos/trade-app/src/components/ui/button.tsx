import React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "outline" | "ghost" | "amber";
  size?: "xs" | "sm" | "md" | "lg" | "icon";
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-mono font-medium rounded-lg transition-all duration-150 cursor-pointer select-none active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald";

    const variantStyles = {
      primary:
        "bg-emerald text-black font-bold hover:bg-emerald/90 hover:shadow-[0_0_15px_rgba(0,245,155,0.35)] border border-emerald",
      secondary:
        "bg-surface hover:bg-surface-elevated text-text-primary border border-border-subtle hover:border-border-strong",
      danger:
        "bg-crimson text-white font-bold hover:bg-crimson/90 hover:shadow-[0_0_15px_rgba(255,59,105,0.35)] border border-crimson",
      outline:
        "bg-transparent text-text-primary border border-border-strong hover:bg-surface hover:border-text-secondary",
      ghost:
        "bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface border border-transparent",
      amber:
        "bg-amber text-black font-bold hover:bg-amber/90 hover:shadow-[0_0_15px_rgba(245,166,35,0.35)] border border-amber",
    };

    const sizeStyles = {
      xs: "h-7 px-2.5 text-xs gap-1.5",
      sm: "h-8 px-3 text-xs gap-1.5",
      md: "h-10 px-4 text-sm gap-2",
      lg: "h-12 px-6 text-base gap-2.5",
      icon: "h-9 w-9 p-0",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin shrink-0" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

