import { NextResponse } from "next/server";
import { fetchStablecoins } from "@/lib/api/defillama";

export const revalidate = 300;

export async function GET() {
  try {
    const stablecoins = await fetchStablecoins();
    return NextResponse.json(stablecoins);
  } catch (err) {
    console.error("Failed to fetch stablecoins:", err);
    return NextResponse.json({ error: "Failed to fetch stablecoins" }, { status: 500 });
  }
}
