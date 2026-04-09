import type { Metadata } from "next";
import { YieldsPageClient } from "./YieldsPage";

export const metadata: Metadata = {
  title: "Yield Finder",
  description: "Find the best DeFi yields and APYs, filtered by risk level, chain, and strategy.",
};

export default function Yields() {
  return <YieldsPageClient />;
}
