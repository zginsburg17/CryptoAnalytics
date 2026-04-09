import type { Metadata } from "next";
import { ProtocolsPageClient } from "./ProtocolsPage";

export const metadata: Metadata = {
  title: "DeFi Protocols",
  description: "Browse and compare all DeFi protocols by TVL, category, risk level, and blockchain.",
};

export default function ProtocolsPage() {
  return <ProtocolsPageClient />;
}
