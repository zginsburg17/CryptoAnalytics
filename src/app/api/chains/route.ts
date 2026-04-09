import { NextResponse } from "next/server";
import { fetchChains } from "@/lib/api/defillama";

export const revalidate = 300;

export async function GET() {
  try {
    const chains = await fetchChains();
    return NextResponse.json(chains);
  } catch (err) {
    console.error("Failed to fetch chains:", err);
    return NextResponse.json({ error: "Failed to fetch chains" }, { status: 500 });
  }
}
