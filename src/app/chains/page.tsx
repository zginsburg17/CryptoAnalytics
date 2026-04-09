import type { Metadata } from "next";
import { ChainsPage } from "./ChainsPage";

export const metadata: Metadata = {
  title: "Chain Comparison",
  description: "Compare TVL and growth across Ethereum, Solana, Base, Arbitrum, and 100+ blockchains.",
};

export default function Chains() {
  return <ChainsPage />;
}
