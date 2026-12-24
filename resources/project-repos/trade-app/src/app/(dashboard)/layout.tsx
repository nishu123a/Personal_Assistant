"use client";

import React from "react";
import { TraderNavbar } from "@/components/layout/trader-navbar";
import { TickerRibbon } from "@/components/layout/ticker-ribbon";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { Spinner } from "@/components/ui/spinner";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading, isAuthenticated } = useAuthGuard();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-void">
        <Spinner size="lg" label="INITIALIZING WORKSTATION SESSION..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex flex-col min-h-screen bg-void">
      <TraderNavbar />
      <TickerRibbon />
      <main className="flex-1 w-full">{children}</main>
    </div>
  );
}

