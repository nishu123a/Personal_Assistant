"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Receipt, ChevronLeft, ChevronRight, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { useTransactions } from "@/hooks/use-portfolio-data";
import { formatCurrency, formatDateTime, cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export default function TransactionsPage() {
  const [page, setPage] = useState(0);
  const transQuery = useTransactions(page, 20);

  const transactions = transQuery.data?.content ?? [];
  const totalPages = transQuery.data?.totalPages ?? 1;
  const totalElements = transQuery.data?.totalElements ?? 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6 bg-void font-mono select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-border-subtle pb-5 gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
            Cash Ledger & Settlements
          </h1>
          <p className="mt-1 text-xs text-text-secondary font-sans">
            Complete debit and credit ledger recording all simulated cash movements.
          </p>
        </div>

        <Link href="/portfolio">
          <Button size="sm" variant="secondary">
            View Portfolio Vault
          </Button>
        </Link>
      </div>

      {/* Ledger Table */}
      <Card className="border-border-subtle bg-surface p-0 overflow-hidden">
        <div className="border-b border-border-subtle px-4 py-3 bg-surface-elevated/40 flex items-center justify-between">
          <h3 className="text-xs font-bold text-text-primary uppercase tracking-wide">
            Settlement Entries ({totalElements})
          </h3>
          <span className="text-[11px] text-text-muted">INSTANT T+0 SETTLEMENT</span>
        </div>

        {transQuery.isLoading ? (
          <div className="py-20 flex justify-center">
            <Spinner size="lg" label="PARSING SETTLEMENT LEDGER..." />
          </div>
        ) : transactions.length === 0 ? (
          <div className="py-16 text-center text-xs text-text-muted space-y-2">
            <p>No transactions found in your paper cash ledger.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border-subtle bg-surface-elevated/20 text-[11px] uppercase tracking-wider text-text-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Entry ID</th>
                  <th className="px-4 py-3 font-semibold">Timestamp</th>
                  <th className="px-4 py-3 font-semibold">Linked Order</th>
                  <th className="px-4 py-3 font-semibold">Transaction Type</th>
                  <th className="px-4 py-3 font-semibold">Description</th>
                  <th className="px-4 py-3 font-semibold text-right">Cash Movement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle/40">
                {transactions.map((tx) => {
                  const isCredit = tx.type === "SELL"; // Selling stock credits cash

                  return (
                    <tr
                      key={tx.id}
                      className="hover:bg-surface-elevated/50 transition-colors"
                    >
                      <td className="px-4 py-3.5 font-bold text-text-muted">
                        TX-#{tx.id}
                      </td>

                      <td className="px-4 py-3.5 text-text-secondary tabular-nums">
                        {formatDateTime(tx.createdAt)}
                      </td>

                      <td className="px-4 py-3.5">
                        <span className="rounded bg-surface-elevated px-2 py-0.5 text-[10px] text-text-secondary font-bold border border-border-subtle">
                          ORD-#{tx.orderId}
                        </span>
                      </td>

                      <td className="px-4 py-3.5">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-bold uppercase",
                            isCredit
                              ? "bg-emerald/15 text-emerald border border-emerald/30"
                              : "bg-crimson/15 text-crimson border border-crimson/30"
                          )}
                        >
                          {isCredit ? (
                            <ArrowDownLeft className="h-3 w-3" />
                          ) : (
                            <ArrowUpRight className="h-3 w-3" />
                          )}
                          {isCredit ? "CREDIT (INFLOW)" : "DEBIT (OUTFLOW)"}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-text-primary font-sans max-w-sm truncate">
                        {tx.description}
                      </td>

                      <td
                        className={cn(
                          "px-4 py-3.5 text-right font-bold tabular-nums text-sm",
                          isCredit ? "text-emerald" : "text-crimson"
                        )}
                      >
                        {isCredit ? "+" : "-"}
                        {formatCurrency(tx.amount)}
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
          Page {page + 1} of {totalPages} ({totalElements} ledger records)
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

