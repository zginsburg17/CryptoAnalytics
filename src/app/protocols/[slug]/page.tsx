import type { Metadata } from "next";
import { ProtocolDetailClient } from "./ProtocolDetail";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: `${params.slug.replace(/-/g, " ")} Protocol`,
    description: `Detailed TVL, risk analysis, and chain breakdown for ${params.slug}.`,
  };
}

export default function ProtocolDetailPage({ params }: Props) {
  return <ProtocolDetailClient slug={params.slug} />;
}
