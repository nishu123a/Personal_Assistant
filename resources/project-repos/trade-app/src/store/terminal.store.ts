import { create } from "zustand";
import type { PriceResponse } from "@/types/api.types";

interface TerminalState {
  activeSymbol: string;
  activeInterval: string;
  activeRange: string;
  livePrices: Record<string, PriceResponse>;
  commandPaletteOpen: boolean;

  setActiveSymbol: (symbol: string) => void;
  setActiveInterval: (interval: string) => void;
  setActiveRange: (range: string) => void;
  updateLivePrice: (price: PriceResponse) => void;
  setCommandPaletteOpen: (open: boolean) => void;
}

export const useTerminalStore = create<TerminalState>((set) => ({
  activeSymbol: "RELIANCE",
  activeInterval: "D",
  activeRange: "1Y",
  livePrices: {},
  commandPaletteOpen: false,

  setActiveSymbol: (symbol) => set({ activeSymbol: symbol.toUpperCase() }),
  setActiveInterval: (activeInterval) => set({ activeInterval }),
  setActiveRange: (activeRange) => set({ activeRange }),

  updateLivePrice: (price) =>
    set((state) => ({
      livePrices: {
        ...state.livePrices,
        [price.symbol.toUpperCase()]: price,
      },
    })),

  setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
}));

