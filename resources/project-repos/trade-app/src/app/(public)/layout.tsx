import React from "react";
import { HorizonNavbar } from "@/components/layout/horizon-navbar";
import { TickerRibbon } from "@/components/layout/ticker-ribbon";
import { Footer } from "@/components/layout/footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-void">
      <HorizonNavbar />
      <TickerRibbon />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

