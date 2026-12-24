import { useEffect, useState } from "react";
import { marketStream } from "@/services/market-stream";
import { useTerminalStore } from "@/store/terminal.store";
import type { PriceResponse } from "@/types/api.types";

export function useLivePrice(symbol: string): PriceResponse | null {
  const [price, setPrice] = useState<PriceResponse | null>(null);
  const updateGlobal = useTerminalStore((s) => s.updateLivePrice);

  useEffect(() => {
    if (!symbol) return;
    const unsub = marketStream.subscribe(symbol, (tick) => {
      setPrice(tick);
      updateGlobal(tick);
    });
    return unsub;
  }, [symbol, updateGlobal]);

  return price;
}

export function useLivePrices(symbols: string[]): Record<string, PriceResponse> {
  const [prices, setPrices] = useState<Record<string, PriceResponse>>({});
  const updateGlobal = useTerminalStore((s) => s.updateLivePrice);

  useEffect(() => {
    if (!symbols || symbols.length === 0) return;

    const unsubs = symbols.map((sym) =>
      marketStream.subscribe(sym, (tick) => {
        setPrices((prev) => ({ ...prev, [tick.symbol.toUpperCase()]: tick }));
        updateGlobal(tick);
      })
    );

    return () => {
      unsubs.forEach((u) => u());
    };
  }, [symbols, updateGlobal]);

  return prices;
}

