import { NextResponse } from "next/server";
import { fetchGlobalTvl } from "@/lib/api/defillama";

export const revalidate = 3600;

export async function GET() {
  try {
    const tvl = await fetchGlobalTvl();
    return NextResponse.json(tvl);
  } catch (err) {
    console.error("Failed to fetch TVL:", err);
    return NextResponse.json({ error: "Failed to fetch TVL" }, { status: 500 });
  }
}
