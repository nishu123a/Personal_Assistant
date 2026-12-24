"use client";

import React, { useState, type FormEvent } from "react";
import { Bell, Trash2, Plus, AlertCircle, CheckCircle2, TrendingUp, TrendingDown } from "lucide-react";
import { useAlerts, useCreateAlert, useDeleteAlert } from "@/hooks/use-notifications-data";
import { formatCurrency, formatDateTime, cn } from "@/lib/utils";
import type { AlertCondition } from "@/types/api.types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useToast } from "@/components/ui/toast";
import { AxiosError } from "axios";

export default function AlertsPage() {
  const { toast } = useToast();
  const alertsQuery = useAlerts();
  const createMutation = useCreateAlert();
  const deleteMutation = useDeleteAlert();

  const [symbol, setSymbol] = useState("");
  const [targetPrice, setTargetPrice] = useState("");
  const [condition, setCondition] = useState<AlertCondition>("ABOVE");
  const [formError, setFormError] = useState<string>();

  const alerts = alertsQuery.data ?? [];
  const activeAlerts = alerts.filter((a) => a.status === "ACTIVE");
  const triggeredAlerts = alerts.filter((a) => a.status === "TRIGGERED");

  const handleCreateAlert = async (e: FormEvent) => {
    e.preventDefault();
    const price = parseFloat(targetPrice);

    if (!symbol.trim() || isNaN(price) || price <= 0) {
      setFormError("Enter a valid stock symbol and target price greater than ₹0.");
      return;
    }

    setFormError(undefined);
    try {
      await createMutation.mutateAsync({
        symbol: symbol.trim().toUpperCase(),
        targetPrice: price,
        condition,
      });

      toast(
        "success",
        "Price Alert Armed",
        `Alert armed for ${symbol.trim().toUpperCase()} when price crosses ${condition.toLowerCase()} ${formatCurrency(price)}.`
      );
      setSymbol("");
      setTargetPrice("");
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      toast(
        "error",
        "Could Not Create Alert",
        error.response?.data?.message || "Please check symbol and try again."
      );
    }
  };

  const handleDeleteAlert = async (id: number, sym: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast("info", "Alert Disarmed", `Price alert for ${sym} deleted.`);
    } catch {
      toast("error", "Delete Failed", "Could not delete alert.");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6 bg-void font-mono select-none">
      {/* Header */}
      <div className="border-b border-border-subtle pb-5">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-amber" />
          <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
            Price Alert Rule Engine
          </h1>
        </div>
        <p className="mt-1 text-xs text-text-secondary font-sans">
          Server-side automated webhooks continuously evaluating tick-by-tick STOMP price triggers.
        </p>
      </div>

      {/* Alert Rule Builder Form */}
      <Card className="p-5 border-border-strong bg-surface">
        <h2 className="text-xs font-bold text-text-primary uppercase tracking-wide mb-3 flex items-center gap-1.5">
          <Plus className="h-4 w-4 text-emerald" />
          <span>Deploy New Price Alert Rule</span>
        </h2>

        <form onSubmit={handleCreateAlert} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <Input
              id="alert-symbol"
              label="Stock Symbol"
              placeholder="e.g. RELIANCE"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value.toUpperCase())}
              maxLength={15}
              required
            />
          </div>

          <div>
            <Input
              id="alert-target"
              label="Target Price (₹)"
              type="number"
              step="0.05"
              min="0.01"
              placeholder="2950.00"
              value={targetPrice}
              onChange={(e) => setTargetPrice(e.target.value)}
              required
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="alert-condition"
              className="block text-xs font-mono font-medium text-text-secondary tracking-wide uppercase"
            >
              Trigger Condition
            </label>
            <select
              id="alert-condition"
              value={condition}
              onChange={(e) => setCondition(e.target.value as AlertCondition)}
              className="w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-mono text-text-primary focus:border-emerald focus:outline-none cursor-pointer"
            >
              <option value="ABOVE">Moves ABOVE Target (≥)</option>
              <option value="BELOW">Moves BELOW Target (≤)</option>
            </select>
          </div>

          <div>
            <Button
              type="submit"
              variant="primary"
              loading={createMutation.isPending}
              className="w-full text-xs font-bold"
            >
              Arm Alert Rule
            </Button>
          </div>
        </form>

        {formError && (
          <p className="mt-3 text-xs text-crimson font-mono flex items-center gap-1.5">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{formError}</span>
          </p>
        )}
      </Card>

      {/* Active Alerts Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Rules */}
        <Card className="border-border-subtle bg-surface p-0 overflow-hidden">
          <div className="border-b border-border-subtle px-4 py-3 bg-surface-elevated/40 flex items-center justify-between">
            <h3 className="text-xs font-bold text-emerald uppercase tracking-wide flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald animate-pulse" />
              <span>Armed & Active ({activeAlerts.length})</span>
            </h3>
            <span className="text-[10px] text-text-muted">CONTINUOUS MONITOR</span>
          </div>

          {alertsQuery.isLoading ? (
            <div className="py-12 flex justify-center">
              <Spinner size="md" label="FETCHING ACTIVE RULES..." />
            </div>
          ) : activeAlerts.length === 0 ? (
            <div className="py-12 text-center text-xs text-text-muted">
              No active price alerts armed.
            </div>
          ) : (
            <ul className="divide-y divide-border-subtle/40 text-xs">
              {activeAlerts.map((alert) => (
                <li
                  key={alert.id}
                  className="flex items-center justify-between px-4 py-3 hover:bg-surface-elevated/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-text-primary">{alert.symbol}</span>
                      <span className="text-[10px] text-text-muted font-sans truncate max-w-[140px]">
                        {alert.stockName}
                      </span>
                    </div>
                    <p className="text-[11px] text-text-secondary mt-0.5 tabular-nums">
                      Trigger: {alert.condition === "ABOVE" ? "Above" : "Below"}{" "}
                      <span className="text-text-primary font-bold">
                        {formatCurrency(alert.targetPrice)}
                      </span>
                    </p>
                    <p className="text-[10px] text-text-muted mt-0.5">
                      Armed {formatDateTime(alert.createdAt)}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteAlert(alert.id, alert.symbol)}
                    className="rounded p-1.5 text-text-muted hover:text-crimson transition-colors cursor-pointer"
                    title="Disarm Alert"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Triggered Alerts History */}
        <Card className="border-border-subtle bg-surface p-0 overflow-hidden">
          <div className="border-b border-border-subtle px-4 py-3 bg-surface-elevated/40 flex items-center justify-between">
            <h3 className="text-xs font-bold text-amber uppercase tracking-wide flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-amber" />
              <span>Triggered History ({triggeredAlerts.length})</span>
            </h3>
            <span className="text-[10px] text-text-muted">EXECUTED WEBHOOKS</span>
          </div>

          {triggeredAlerts.length === 0 ? (
            <div className="py-12 text-center text-xs text-text-muted">
              No alerts have triggered yet.
            </div>
          ) : (
            <ul className="divide-y divide-border-subtle/40 text-xs">
              {triggeredAlerts.map((alert) => (
                <li
                  key={alert.id}
                  className="flex items-center justify-between px-4 py-3 hover:bg-surface-elevated/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-text-primary">{alert.symbol}</span>
                      <span className="rounded bg-amber/15 text-amber border border-amber/30 px-1.5 py-0.2 text-[9px] font-bold uppercase">
                        TRIGGERED
                      </span>
                    </div>
                    <p className="text-[11px] text-amber mt-0.5 tabular-nums font-semibold">
                      Crossed at {formatCurrency(alert.triggeredPrice ?? alert.targetPrice)}
                    </p>
                    <p className="text-[10px] text-text-muted mt-0.5">
                      Triggered {formatDateTime(alert.triggeredAt ?? alert.createdAt)}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteAlert(alert.id, alert.symbol)}
                    className="rounded p-1.5 text-text-muted hover:text-crimson transition-colors cursor-pointer"
                    title="Delete Triggered Record"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

