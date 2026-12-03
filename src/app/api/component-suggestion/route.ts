import { NextResponse } from "next/server";

export async function POST() {
  if (!process.env.DISCORD_COMPONENT_SUGGESTION_WEBHOOK_URL) {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }

  return NextResponse.json({ error: "unavailable" }, { status: 503 });
}
