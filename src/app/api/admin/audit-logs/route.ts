import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { readDb } from "@/lib/store";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Akses khusus Super Admin Dishub." }, { status: 401 });
  }
  const db = readDb();
  return NextResponse.json({ logs: db.audit_logs });
}

