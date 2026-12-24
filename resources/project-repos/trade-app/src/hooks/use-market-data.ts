"use client";

import { useQuery } from "@tanstack/react-query";
import { marketApi, pricesApi, type MarketHistoryParams } from "@/services";

const MARKET_STALE_TIME = 30_000;

export function useStocks(page = 0, size = 20, q?: string) {
  return useQuery({
    queryKey: ["stocks", { page, size, q }],
    queryFn: () => marketApi.getStocks(page, size, q),
    staleTime: MARKET_STALE_TIME,
  });
}

export function useStock(symbol: string) {
  return useQuery({
    queryKey: ["stocks", symbol.toUpperCase()],
    queryFn: () => marketApi.getStock(symbol.toUpperCase()),
    enabled: Boolean(symbol),
    staleTime: MARKET_STALE_TIME,
  });
}

export function useStockSearch(query: string) {
  const trimmed = query.trim();
  return useQuery({
    queryKey: ["stocks", "search", trimmed],
    queryFn: () => marketApi.searchStocks(trimmed),
    enabled: trimmed.length >= 1,
    staleTime: 10_000,
  });
}

export function useMarketHistory(symbol: string, params?: MarketHistoryParams) {
  return useQuery({
    queryKey: [
      "market",
      "history",
      symbol?.toUpperCase(),
      params?.interval,
      params?.range,
      params?.from,
      params?.to,
    ],
    queryFn: () => marketApi.getHistory(symbol.toUpperCase(), params),
    enabled: Boolean(symbol),
    staleTime: params?.interval === "1s" ? 2_000 : 30_000,
    placeholderData: (prev) => prev,
  });
}

export function useLatestCandle(symbol: string) {
  return useQuery({
    queryKey: ["market", "candle", symbol.toUpperCase()],
    queryFn: () => marketApi.getLatestCandle(symbol.toUpperCase()),
    enabled: Boolean(symbol),
    staleTime: 15_000,
  });
}

export function useGainers() {
  return useQuery({
    queryKey: ["market", "gainers"],
    queryFn: marketApi.getGainers,
    staleTime: MARKET_STALE_TIME,
  });
}

export function useLosers() {
  return useQuery({
    queryKey: ["market", "losers"],
    queryFn: marketApi.getLosers,
    staleTime: MARKET_STALE_TIME,
  });
}

export function useTrending() {
  return useQuery({
    queryKey: ["market", "trending"],
    queryFn: marketApi.getTrending,
    staleTime: MARKET_STALE_TIME,
  });
}

export function useLatestPrices() {
  return useQuery({
    queryKey: ["prices", "latest"],
    queryFn: pricesApi.getLatestPrices,
    staleTime: 15_000,
  });
}

export function usePrice(symbol: string) {
  return useQuery({
    queryKey: ["prices", symbol.toUpperCase()],
    queryFn: () => pricesApi.getPrice(symbol.toUpperCase()),
    enabled: Boolean(symbol),
    staleTime: 15_000,
  });
}

