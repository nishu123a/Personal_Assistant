"use client";

import React, { useState } from "react";
import Link from "next/link";
import { History, ChevronLeft, ChevronRight, ArrowUpRight, ArrowDownRight, CheckCircle2 } from "lucide-react";
import { useOrderHistory } from "@/hooks/use-portfolio-data";
import { formatCurrency, formatDateTime, formatQuantity, cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";

export default function OrdersPage() {
  const [page, setPage] = useState(0);
  const ordersQuery = useOrderHistory(page, 20);

  const orders = ordersQuery.data?.content ?? [];
  const totalPages = ordersQuery.data?.totalPages ?? 1;
  const totalElements = ordersQuery.data?.totalElements ?? 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6 bg-void font-mono select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-border-subtle pb-5 gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
            Execution Audit & Order History
          </h1>
          <p className="mt-1 text-xs text-text-secondary font-sans">
            Immutable log of all matched paper orders with microsecond timestamp fidelity.
          </p>
        </div>

        <Link href="/terminal/RELIANCE">
          <Button size="sm" variant="primary">
            New Trade Ticket
          </Button>
        </Link>
      </div>

      {/* Orders Table */}
      <Card className="border-border-subtle bg-surface p-0 overflow-hidden">
        <div className="border-b border-border-subtle px-4 py-3 bg-surface-elevated/40 flex items-center justify-between">
          <h3 className="text-xs font-bold text-text-primary uppercase tracking-wide">
            Matched Orders Log ({totalElements})
          </h3>
          <span className="text-[11px] text-text-muted">FIFO EXECUTION</span>
        </div>

        {ordersQuery.isLoading ? (
          <div className="py-20 flex justify-center">
            <Spinner size="lg" label="RETRIEVING EXECUTION AUDIT TRAIL..." />
          </div>
        ) : orders.length === 0 ? (
          <div className="py-16 text-center text-xs text-text-muted space-y-2">
            <p>No paper orders have been executed yet.</p>
            <Link href="/markets">
              <Button size="sm" variant="secondary">
                Select an Instrument to Trade
              </Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border-subtle bg-surface-elevated/20 text-[11px] uppercase tracking-wider text-text-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Order ID</th>
                  <th className="px-4 py-3 font-semibold">Execution Time</th>
                  <th className="px-4 py-3 font-semibold">Instrument</th>
                  <th className="px-4 py-3 font-semibold">Side</th>
                  <th className="px-4 py-3 font-semibold text-right">Shares</th>
                  <th className="px-4 py-3 font-semibold text-right">Fill Price</th>
                  <th className="px-4 py-3 font-semibold text-right">Total Principal</th>
                  <th className="px-4 py-3 font-semibold text-center">Status</th>
                  <th className="px-4 py-3 font-semibold text-right">Terminal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle/40">
                {orders.map((order) => {
                  const isBuy = order.side === "BUY";

                  return (
                    <tr
                      key={order.id}
                      className="hover:bg-surface-elevated/50 transition-colors"
                    >
                      <td className="px-4 py-3.5 font-bold text-text-muted">
                        #{order.id}
                      </td>

                      <td className="px-4 py-3.5 text-text-secondary tabular-nums">
                        {formatDateTime(order.createdAt)}
                      </td>

                      <td className="px-4 py-3.5">
                        <Link
                          href={`/terminal/${order.symbol}`}
                          className="font-bold text-text-primary hover:text-emerald transition-colors"
                        >
                          {order.symbol}
                        </Link>
                        <p className="text-[10px] text-text-muted truncate max-w-xs font-sans">
                          {order.stockName}
                        </p>
                      </td>

                      <td className="px-4 py-3.5">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-bold uppercase",
                            isBuy
                              ? "bg-emerald/15 text-emerald border border-emerald/30"
                              : "bg-crimson/15 text-crimson border border-crimson/30"
                          )}
                        >
                          {isBuy ? (
                            <ArrowUpRight className="h-3 w-3" />
                          ) : (
                            <ArrowDownRight className="h-3 w-3" />
                          )}
                          {order.side}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-right font-semibold tabular-nums text-text-primary">
                        {formatQuantity(order.quantity)}
                      </td>

                      <td className="px-4 py-3.5 text-right font-medium tabular-nums text-text-secondary">
                        {formatCurrency(order.price)}
                      </td>

                      <td className="px-4 py-3.5 text-right font-bold tabular-nums text-text-primary">
                        {formatCurrency(order.totalAmount)}
                      </td>

                      <td className="px-4 py-3.5 text-center">
                        <span className="inline-flex items-center gap-1 rounded bg-surface-elevated px-2 py-0.5 text-[10px] font-bold text-emerald border border-border-subtle">
                          <CheckCircle2 className="h-2.5 w-2.5" />
                          <span>{order.status}</span>
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-right">
                        <Link href={`/terminal/${order.symbol}`}>
                          <Button size="xs" variant="secondary">
                            View
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Pagination Controls */}
      <div className="flex items-center justify-between border-t border-border-subtle pt-4 text-xs">
        <span className="text-text-muted">
          Page {page + 1} of {totalPages} ({totalElements} executed trades)
        </span>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(p - 1, 0))}
          >
            <ChevronLeft className="h-3.5 w-3.5 mr-1" />
            <span>Previous</span>
          </Button>

          <Button
            size="sm"
            variant="secondary"
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}

