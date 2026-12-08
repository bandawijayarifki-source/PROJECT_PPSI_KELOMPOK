import { NextRequest, NextResponse } from "next/server";
import { updateDb } from "@/lib/store";
import { HelpTicket } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      name?: string;
      contact?: string;
      topic?: string;
      message?: string;
    };

    const name = (body.name || "").trim();
    const contact = (body.contact || "").trim();
    const topic = (body.topic || "Kendala Login & Pendaftaran Akun").trim();
    const message = (body.message || "").trim();

    if (name.length < 3 || contact.length < 5 || message.length < 10) {
      return NextResponse.json(
        { error: "Nama, kontak aktif, dan uraian kendala (min. 10 karakter) wajib diisi." },
        { status: 400 }
      );
    }

    const ticket = updateDb((db) => {
      const refCode = `HLP-2026-${String(db.help_tickets.length + 101).padStart(4, "0")}`;
      const record: HelpTicket = {
        id: `hlp-${Date.now()}`,
        reference_code: refCode,
        name,
        contact,
        topic,
        message,
        status: "Diterima",
        created_at: new Date().toISOString(),
      };
      db.help_tickets.unshift(record);
      return record;
    });

    return NextResponse.json({ ok: true, helpTicket: ticket }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Gagal mengirim pesan bantuan." }, { status: 400 });
  }
}

