import type { Metadata } from "next";
import { GlossaryPageClient } from "./GlossaryPage";

export const metadata: Metadata = {
  title: "DeFi Glossary",
  description: "Plain-English explanations of DeFi terms: TVL, APY, DEX, AMM, impermanent loss, and more.",
};

export default function GlossaryPage() {
  return <GlossaryPageClient />;
}
