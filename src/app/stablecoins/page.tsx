import type { Metadata } from "next";
import { StablecoinsPageClient } from "./StablecoinsPage";

export const metadata: Metadata = {
  title: "Stablecoins",
  description: "Track all major stablecoins by circulating supply, peg type, and blockchain.",
};

export default function StablecoinsPage() {
  return <StablecoinsPageClient />;
}
