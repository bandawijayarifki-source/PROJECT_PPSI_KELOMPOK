import { NextRequest, NextResponse } from "next/server";
import { computeAggregatedStats, readDb } from "@/lib/store";

export async function GET(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category") ?? undefined;
  const status = req.nextUrl.searchParams.get("status") ?? undefined;
  const db = readDb();
  const stats = computeAggregatedStats(db, category, status);

  return NextResponse.json({
    ...stats,
    categories: db.categories.filter((c) => c.active),
    announcements: db.contents.filter((c) => c.type === "pengumuman" && c.status === "published"),
    faqs: db.contents.filter((c) => c.type === "faq" && c.status === "published"),
    channels: db.contents.filter((c) => c.type === "kanal" && c.status === "published"),
  });
}

