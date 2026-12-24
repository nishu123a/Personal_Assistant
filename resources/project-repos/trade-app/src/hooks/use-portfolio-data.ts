"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  portfolioApi,
  ordersApi,
  transactionsApi,
} from "@/services";
import type { OrderRequest } from "@/types/api.types";

export function usePortfolio() {
  return useQuery({
    queryKey: ["portfolio"],
    queryFn: portfolioApi.getPortfolio,
    staleTime: 10_000,
  });
}

export function usePortfolioSummary() {
  return useQuery({
    queryKey: ["portfolio", "summary"],
    queryFn: portfolioApi.getSummary,
    staleTime: 10_000,
  });
}

export function useHoldings() {
  return useQuery({
    queryKey: ["portfolio", "holdings"],
    queryFn: portfolioApi.getHoldings,
    staleTime: 10_000,
  });
}

export function useOrderHistory(page = 0, size = 20) {
  return useQuery({
    queryKey: ["orders", "history", page, size],
    queryFn: () => ordersApi.getHistory(page, size),
    staleTime: 10_000,
  });
}

export function useTransactions(page = 0, size = 20) {
  return useQuery({
    queryKey: ["transactions", page, size],
    queryFn: () => transactionsApi.getTransactions(page, size),
    staleTime: 15_000,
  });
}

export function useBuyOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: OrderRequest) => ordersApi.buy(data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["portfolio"] }),
        queryClient.invalidateQueries({ queryKey: ["orders"] }),
        queryClient.invalidateQueries({ queryKey: ["transactions"] }),
        queryClient.invalidateQueries({ queryKey: ["notifications"] }),
        queryClient.invalidateQueries({ queryKey: ["dashboard"] }),
      ]);
    },
  });
}

export function useSellOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: OrderRequest) => ordersApi.sell(data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["portfolio"] }),
        queryClient.invalidateQueries({ queryKey: ["orders"] }),
        queryClient.invalidateQueries({ queryKey: ["transactions"] }),
        queryClient.invalidateQueries({ queryKey: ["notifications"] }),
        queryClient.invalidateQueries({ queryKey: ["dashboard"] }),
      ]);
    },
  });
}

