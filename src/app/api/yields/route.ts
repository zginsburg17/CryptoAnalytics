import { NextResponse } from "next/server";
import { fetchYields } from "@/lib/api/defillama";

export const revalidate = 300;

export async function GET() {
  try {
    const yields = await fetchYields();
    return NextResponse.json(yields);
  } catch (err) {
    console.error("Failed to fetch yields:", err);
    return NextResponse.json({ error: "Failed to fetch yields" }, { status: 500 });
  }
}
