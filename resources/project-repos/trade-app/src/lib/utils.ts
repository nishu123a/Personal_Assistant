import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatCurrency(
  value: number | null | undefined,
  currency: string = "INR",
  minimumFractionDigits: number = 2
): string {
  if (value === null || value === undefined || isNaN(value)) return "₹0.00";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    minimumFractionDigits,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercent(value: number | null | undefined): string {
  if (value === null || value === undefined || isNaN(value)) return "0.00%";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function formatNumber(value: number | null | undefined): string {
  if (value === null || value === undefined || isNaN(value)) return "0";
  return new Intl.NumberFormat("en-IN").format(value);
}

export function formatQuantity(value: number | null | undefined): string {
  if (value === null || value === undefined || isNaN(value)) return "0";
  return new Intl.NumberFormat("en-IN").format(value);
}

export function formatVolume(volume: number | null | undefined): string {
  if (!volume) return "0";
  if (volume >= 10_000_000) return `${(volume / 10_000_000).toFixed(2)} Cr`;
  if (volume >= 100_000) return `${(volume / 100_000).toFixed(2)} L`;
  if (volume >= 1_000) return `${(volume / 1_000).toFixed(1)} K`;
  return volume.toString();
}

export function formatDateTime(isoString: string | null | undefined): string {
  if (!isoString) return "—";
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat("en-IN", {
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(date);
  } catch {
    return isoString;
  }
}

export function getPnlColor(value: number | null | undefined): string {
  if (!value) return "text-trade-text-muted";
  return value > 0 ? "text-emerald" : "text-crimson";
}

