"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  createChart,
  CandlestickSeries,
  HistogramSeries,
  ColorType,
  type IChartApi,
  type ISeriesApi,
  type IPriceLine,
  type UTCTimestamp,
} from "lightweight-charts";
import { Calendar, RotateCcw, X, Clock, Layers } from "lucide-react";
import type { CandleResponse, PriceResponse } from "@/types/api.types";
import { formatCurrency, formatPercent, formatVolume, cn } from "@/lib/utils";
import { useThemeStore } from "@/store/theme.store";
import { Spinner } from "@/components/ui/spinner";

export interface CandlestickCanvasProps {
  candles: CandleResponse[];
  livePrice: PriceResponse | null;
  symbol: string;
  interval: string;
  range: string;
  onIntervalChange: (interval: string) => void;
  onRangeChange: (range: string) => void;
  onCustomDateApply?: (from: string, to: string) => void;
  isLoading?: boolean;
}

const TIMEFRAME_OPTIONS = [
  { id: "1s", label: "1s" },
  { id: "1m", label: "1m" },
  { id: "1h", label: "1h" },
  { id: "D", label: "1D" },
  { id: "W", label: "1W" },
  { id: "M", label: "1M" },
];

const RANGE_OPTIONS = ["1D", "5D", "1M", "3M", "6M", "1Y", "5Y", "All"];

function toTimestamp(value: string): UTCTimestamp | null {
  const milliseconds = Date.parse(value);
  return Number.isNaN(milliseconds) ? null : (Math.floor(milliseconds / 1000) as UTCTimestamp);
}

interface HoverTelemetry {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  change: number;
  changePercent: number;
}

export function CandlestickCanvas({
  candles,
  livePrice,
  symbol,
  interval,
  range,
  onIntervalChange,
  onRangeChange,
  onCustomDateApply,
  isLoading = false,
}: CandlestickCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<"Histogram"> | null>(null);
  const priceLineRef = useRef<IPriceLine | null>(null);

  const theme = useThemeStore((s) => s.theme);
  const [hoverData, setHoverData] = useState<HoverTelemetry | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");

  // Last candle telemetry fallback
  const lastCandle = candles.length > 0 ? candles[candles.length - 1] : null;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isDark = theme === "dark";
    const bg = isDark ? "#07080b" : "#ffffff";
    const text = isDark ? "#94a3b8" : "#475569";
    const grid = isDark ? "rgba(255, 255, 255, 0.04)" : "rgba(0, 0, 0, 0.05)";
    const border = isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.08)";
    const upColor = "#00f59b";
    const downColor = "#ff3b69";

    const chart = createChart(container, {
      width: container.clientWidth,
      height: 440,
      layout: {
        background: { type: ColorType.Solid, color: bg },
        textColor: text,
        fontFamily: "'Geist Mono', 'JetBrains Mono', monospace",
        fontSize: 11,
      },
      grid: {
        vertLines: { color: grid },
        horzLines: { color: grid },
      },
      rightPriceScale: {
        borderColor: border,
        scaleMargins: {
          top: 0.12,
          bottom: 0.22,
        },
      },
      timeScale: {
        borderColor: border,
        timeVisible: true,
        secondsVisible: interval === "1s",
      },
      crosshair: {
        vertLine: {
          color: "rgba(0, 245, 155, 0.3)",
          style: 2,
          labelBackgroundColor: isDark ? "#0d0f17" : "#f1f5f9",
        },
        horzLine: {
          color: "rgba(0, 245, 155, 0.3)",
          style: 2,
          labelBackgroundColor: isDark ? "#0d0f17" : "#f1f5f9",
        },
      },
    });

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor,
      downColor,
      borderVisible: false,
      wickUpColor: upColor,
      wickDownColor: downColor,
    });

    const volumeSeries = chart.addSeries(HistogramSeries, {
      priceFormat: { type: "volume" },
      priceScaleId: "",
    });

    volumeSeries.priceScale().applyOptions({
      scaleMargins: {
        top: 0.8,
        bottom: 0,
      },
    });

    chartRef.current = chart;
    candleSeriesRef.current = candleSeries;
    volumeSeriesRef.current = volumeSeries;

    // Process & Sort Candle Data
    const formatted = candles
      .map((c) => {
        const time = toTimestamp(c.candleTime);
        return time === null
          ? null
          : {
              time,
              open: c.open,
              high: c.high,
              low: c.low,
              close: c.close,
              volume: c.volume ?? 0,
            };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .sort((a, b) => a.time - b.time);

    // Deduplicate timestamps
    const unique: typeof formatted = [];
    for (const item of formatted) {
      if (unique.length === 0 || unique[unique.length - 1].time !== item.time) {
        unique.push(item);
      } else {
        unique[unique.length - 1] = item;
      }
    }

    candleSeries.setData(
      unique.map(({ time, open, high, low, close }) => ({
        time,
        open,
        high,
        low,
        close,
      }))
    );

    volumeSeries.setData(
      unique.map(({ time, open, close, volume }) => ({
        time,
        value: volume,
        color: close >= open ? "rgba(0, 245, 155, 0.35)" : "rgba(255, 59, 105, 0.35)",
      }))
    );

    chart.timeScale().fitContent();

    // Crosshair movement listener for Telemetry HUD
    chart.subscribeCrosshairMove((param) => {
      if (!param.time || !param.seriesData) {
        setHoverData(null);
        return;
      }

      const c = param.seriesData.get(candleSeries) as
        | { open: number; high: number; low: number; close: number }
        | undefined;
      const v = param.seriesData.get(volumeSeries) as { value: number } | undefined;

      if (c) {
        const diff = c.close - c.open;
        const pct = c.open > 0 ? (diff / c.open) * 100 : 0;
        setHoverData({
          time: new Date(Number(param.time) * 1000).toLocaleString("en-IN"),
          open: c.open,
          high: c.high,
          low: c.low,
          close: c.close,
          volume: v?.value ?? 0,
          change: diff,
          changePercent: pct,
        });
      }
    });

    // Resize Observer
    const handleResize = () => {
      if (container) {
        chart.applyOptions({ width: container.clientWidth });
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.remove();
      chartRef.current = null;
      candleSeriesRef.current = null;
      volumeSeriesRef.current = null;
    };
  }, [candles, interval, theme]);

  // Update real-time price line
  useEffect(() => {
    const candleSeries = candleSeriesRef.current;
    if (!candleSeries || !livePrice?.price) return;

    if (priceLineRef.current) {
      candleSeries.removePriceLine(priceLineRef.current);
    }

    priceLineRef.current = candleSeries.createPriceLine({
      price: livePrice.price,
      color: livePrice.changePercent >= 0 ? "#00f59b" : "#ff3b69",
      lineWidth: 1,
      lineStyle: 2,
      axisLabelVisible: true,
      title: `LIVE ${formatCurrency(livePrice.price)}`,
    });
  }, [livePrice]);

  const activeTelemetry = hoverData || (lastCandle && {
    time: new Date(lastCandle.candleTime).toLocaleString("en-IN"),
    open: lastCandle.open,
    high: lastCandle.high,
    low: lastCandle.low,
    close: lastCandle.close,
    volume: lastCandle.volume ?? 0,
    change: lastCandle.close - lastCandle.open,
    changePercent: lastCandle.open > 0 ? ((lastCandle.close - lastCandle.open) / lastCandle.open) * 100 : 0,
  });

  return (
    <div className="flex flex-col h-full rounded-xl border border-border-subtle bg-surface select-none">
      {/* Chart Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle px-3 py-2">
        {/* Timeframe Chips */}
        <div className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5 text-text-muted mr-1" />
          {TIMEFRAME_OPTIONS.map((tf) => (
            <button
              key={tf.id}
              onClick={() => onIntervalChange(tf.id)}
              className={cn(
                "rounded px-2 py-0.5 font-mono text-xs font-semibold transition-colors cursor-pointer",
                interval === tf.id
                  ? "bg-emerald/15 text-emerald border border-emerald/30"
                  : "text-text-secondary hover:text-text-primary hover:bg-surface-elevated"
              )}
            >
              {tf.label}
            </button>
          ))}
        </div>

        {/* Range Presets */}
        <div className="flex items-center gap-1">
          {RANGE_OPTIONS.map((r) => (
            <button
              key={r}
              onClick={() => onRangeChange(r)}
              className={cn(
                "rounded px-2 py-0.5 font-mono text-[11px] transition-colors cursor-pointer",
                range === r
                  ? "bg-surface-elevated text-text-primary font-bold border border-border-strong"
                  : "text-text-muted hover:text-text-secondary"
              )}
            >
              {r}
            </button>
          ))}

          {/* Custom Date Range Toggle */}
          <button
            onClick={() => setShowDatePicker(!showDatePicker)}
            className="rounded p-1 text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-colors ml-1 cursor-pointer"
            aria-label="Custom Date Range"
          >
            <Calendar className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Custom Date Picker Bar */}
      {showDatePicker && (
        <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle bg-surface-elevated/50 px-3 py-2 font-mono text-xs">
          <span className="text-text-muted">From:</span>
          <input
            type="date"
            value={customFrom}
            onChange={(e) => setCustomFrom(e.target.value)}
            className="rounded border border-border-subtle bg-surface px-2 py-1 text-text-primary focus:border-emerald focus:outline-none"
          />
          <span className="text-text-muted">To:</span>
          <input
            type="date"
            value={customTo}
            onChange={(e) => setCustomTo(e.target.value)}
            className="rounded border border-border-subtle bg-surface px-2 py-1 text-text-primary focus:border-emerald focus:outline-none"
          />
          <button
            onClick={() => {
              if (customFrom && customTo && onCustomDateApply) {
                onCustomDateApply(customFrom, customTo);
              }
            }}
            className="rounded border border-emerald/40 bg-emerald/10 px-2.5 py-1 text-emerald font-bold hover:bg-emerald/20 cursor-pointer"
          >
            Apply
          </button>
          <button
            onClick={() => {
              setShowDatePicker(false);
              setCustomFrom("");
              setCustomTo("");
            }}
            className="rounded p-1 text-text-muted hover:text-text-primary cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Monospaced Crosshair Telemetry HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle/60 bg-void/50 px-3 py-1.5 font-mono text-[11px] tabular-nums">
        {activeTelemetry ? (
          <div className="flex flex-wrap items-center gap-4 text-text-secondary">
            <span>
              <span className="text-text-muted">O: </span>
              <span className="text-text-primary">{formatCurrency(activeTelemetry.open)}</span>
            </span>
            <span>
              <span className="text-text-muted">H: </span>
              <span className="text-text-primary">{formatCurrency(activeTelemetry.high)}</span>
            </span>
            <span>
              <span className="text-text-muted">L: </span>
              <span className="text-text-primary">{formatCurrency(activeTelemetry.low)}</span>
            </span>
            <span>
              <span className="text-text-muted">C: </span>
              <span className="text-text-primary">{formatCurrency(activeTelemetry.close)}</span>
            </span>
            <span>
              <span className="text-text-muted">VOL: </span>
              <span className="text-text-primary">{formatVolume(activeTelemetry.volume)}</span>
            </span>
            <span
              className={cn(
                "font-semibold",
                activeTelemetry.changePercent >= 0 ? "text-emerald" : "text-crimson"
              )}
            >
              {formatPercent(activeTelemetry.changePercent)}
            </span>
          </div>
        ) : (
          <span className="text-text-muted">Hover cursor over canvas for bar telemetry</span>
        )}

        {livePrice && (
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse" />
            <span className="text-text-muted">LTP:</span>
            <span
              className={cn(
                "font-bold",
                livePrice.changePercent >= 0 ? "text-emerald" : "text-crimson"
              )}
            >
              {formatCurrency(livePrice.price)}
            </span>
          </div>
        )}
      </div>

      {/* Canvas Area */}
      <div className="relative flex-1 min-h-[380px] w-full">
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-void/60 backdrop-blur-xs">
            <Spinner size="lg" label="STREAMING CANDLES..." />
          </div>
        )}
        <div ref={containerRef} className="w-full h-full" />
      </div>
    </div>
  );
}

