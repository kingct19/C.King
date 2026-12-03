import { NextResponse } from "next/server";
import { getVisitorCount } from "@/lib/visitor-count";

export async function GET() {
  const count = await getVisitorCount();
  return NextResponse.json(
    { count },
    {
      headers: {
        "cache-control": "public, s-maxage=900, stale-while-revalidate=900",
      },
    },
  );
}
