"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import { getAccessToken } from "@/services/api-client";

export function useAuthGuard() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    // Immediate token check from localStorage to avoid flash
    const hasToken = Boolean(getAccessToken());
    if (!isLoading && !isAuthenticated && !hasToken) {
      router.replace("/login");
    }
  }, [isAuthenticated, isLoading, router]);

  return { isAuthenticated, isLoading };
}

export function useGuestGuard() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    const hasToken = Boolean(getAccessToken());
    if (!isLoading && (isAuthenticated || hasToken)) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, isLoading, router]);

  return { isAuthenticated, isLoading };
}

