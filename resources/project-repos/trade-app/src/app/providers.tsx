"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, useEffect, type ReactNode } from "react";
import { ToastProvider } from "@/components/ui/toast";
import { CommandPalette } from "@/components/command/command-palette";
import { useAuthStore } from "@/store/auth.store";
import { useThemeStore } from "@/store/theme.store";
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";

function GlobalInitializer() {
  const fetchCurrentUser = useAuthStore((s) => s.fetchCurrentUser);
  const theme = useThemeStore((s) => s.theme);
  const setTheme = useThemeStore((s) => s.setTheme);

  useKeyboardShortcuts();

  useEffect(() => {
    // 1. Sync Theme
    const storedTheme = (localStorage.getItem("tradeapp_theme") as "dark" | "light") || "dark";
    if (storedTheme !== theme) {
      setTheme(storedTheme);
    }
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(storedTheme);

    // 2. Fetch User Profile
    void fetchCurrentUser();

    // 3. Unauthorized listener
    const handleUnauthorized = () => {
      if (typeof window !== "undefined" && !window.location.pathname.startsWith("/login")) {
        window.location.href = "/login";
      }
    };
    window.addEventListener("tradeapp:unauthorized", handleUnauthorized);
    return () => window.removeEventListener("tradeapp:unauthorized", handleUnauthorized);
  }, [fetchCurrentUser, setTheme, theme]);

  return <CommandPalette />;
}

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 15_000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <GlobalInitializer />
        {children}
      </ToastProvider>
    </QueryClientProvider>
  );
}
