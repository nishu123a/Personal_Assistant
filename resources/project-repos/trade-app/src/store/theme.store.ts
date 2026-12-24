import { create } from "zustand";

interface ThemeState {
  theme: "dark" | "light";
  toggleTheme: () => void;
  setTheme: (theme: "dark" | "light") => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: "dark",

  toggleTheme: () =>
    set((state) => {
      const next = state.theme === "dark" ? "light" : "dark";
      if (typeof window !== "undefined") {
        localStorage.setItem("tradeapp_theme", next);
        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(next);
      }
      return { theme: next };
    }),

  setTheme: (theme) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("tradeapp_theme", theme);
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(theme);
    }
    set({ theme });
  },
}));

