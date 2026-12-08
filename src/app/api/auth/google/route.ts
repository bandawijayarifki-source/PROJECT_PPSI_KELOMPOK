import { NextRequest, NextResponse } from "next/server";
import { CITIZEN_COOKIE, createCitizenSessionToken, sanitizeCitizenUser } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/store";

export async function GET() {
  const db = readDb();
  const accounts = db.users
    .filter((u) => Boolean(u.email && u.email.trim()) && u.status_verifikasi !== "suspended")
    .map((u) => ({
      id: u.id,
      nama: u.nama || u.email!.split("@")[0],
      email: u.email!,
      profile_completed: u.profile_completed,
      identity_provider: u.identity_provider,
    }));

  return NextResponse.json({ accounts });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: string; nama?: string };
    const email = (body.email || "").trim().toLowerCase();
    const nama = (body.nama || "").trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Masukkan alamat email Google yang valid (contoh: nama@gmail.com)." },
        { status: 400 }
      );
    }

    const result = updateDb((db) => {
      const existing = db.users.find((u) => u.email?.toLowerCase() === email);
      if (existing) {
        if (existing.status_verifikasi === "suspended") {
          return {
            error: "Akun ini sedang dinonaktifkan sementara oleh pengelola sistem.",
            status: 403 as const,
          };
        }
        return { user: existing };
      }

      if (nama.length < 2) {
        return {
          error: "Nama lengkap wajib diisi untuk menambahkan akun Google baru.",
          status: 400 as const,
        };
      }

      const created = {
        id: `usr-${Date.now()}`,
        nama,
        no_hp: "",
        email,
        kecamatan: "",
        alamat: "",
        identity_provider: "google" as const,
        status_verifikasi: "verified" as const,
        profile_completed: false,
        privacy_accepted: false,
        created_at: new Date().toISOString(),
      };
      db.users.push(created);
      return { user: created };
    });

    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    const token = createCitizenSessionToken(result.user.id);
    const res = NextResponse.json({
      ok: true,
      user: sanitizeCitizenUser(result.user),
      needsProfileCompletion: !result.user.profile_completed,
    });
    res.cookies.set(CITIZEN_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Login Google gagal diproses." }, { status: 400 });
  }
}
