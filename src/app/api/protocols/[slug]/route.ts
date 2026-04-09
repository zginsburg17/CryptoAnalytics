import { NextResponse } from "next/server";
import { fetchProtocolDetail } from "@/lib/api/defillama";

export const revalidate = 300;

export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  try {
    const detail = await fetchProtocolDetail(params.slug);
    return NextResponse.json(detail);
  } catch (err) {
    console.error("Failed to fetch protocol detail:", err);
    return NextResponse.json({ error: "Protocol not found" }, { status: 404 });
  }
}
