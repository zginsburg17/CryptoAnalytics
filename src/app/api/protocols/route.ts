import { NextResponse } from "next/server";
import { fetchProtocols } from "@/lib/api/defillama";

export const revalidate = 300;

export async function GET() {
  try {
    const protocols = await fetchProtocols();
    return NextResponse.json(protocols);
  } catch (err) {
    console.error("Failed to fetch protocols:", err);
    return NextResponse.json({ error: "Failed to fetch protocols" }, { status: 500 });
  }
}
