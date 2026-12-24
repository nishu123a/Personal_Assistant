import { TerminalHero } from "@/components/landing/terminal-hero";
import { BentoGrid } from "@/components/landing/bento-grid";
import { SectorHeatmap } from "@/components/landing/sector-heatmap";
import { ComparisonMatrix } from "@/components/landing/comparison-matrix";
import { TerminalCta } from "@/components/landing/terminal-cta";

export default function LandingPage() {
  return (
    <>
      <TerminalHero />
      <BentoGrid />
      <SectorHeatmap />
      <ComparisonMatrix />
      <TerminalCta />
    </>
  );
}
