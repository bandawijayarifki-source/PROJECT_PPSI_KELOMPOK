import { NextRequest, NextResponse } from "next/server";
import {
  CITIZEN_COOKIE,
  createCitizenSessionToken,
  normalizePhone,
  sanitizeCitizenUser,
  verifyPassword,
} from "@/lib/auth";
import { readDb } from "@/lib/store";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      identifier?: string;
      password?: string;
    };

    const rawIdentifier = (body.identifier || "").trim();
    const password = body.password || "";

    if (!rawIdentifier || !password) {
      return NextResponse.json(
        { error: "Email atau nomor HP dan kata sandi wajib diisi." },
        { status: 400 }
      );
    }

    const db = readDb();
    const normalizedPhone = normalizePhone(rawIdentifier);
    const lowerEmail = rawIdentifier.toLowerCase();

    const user = db.users.find(
      (u) =>
        (u.email && u.email.trim().toLowerCase() === lowerEmail) ||
        (normalizedPhone.length >= 8 && normalizePhone(u.no_hp) === normalizedPhone)
    );

    if (!user) {
      return NextResponse.json(
        { error: "Akun tidak ditemukan. Periksa kembali email/nomor HP Anda." },
        { status: 401 }
      );
    }

    if (user.status_verifikasi === "suspended") {
      return NextResponse.json(
        {
          error:
            "Akun Anda sedang dinonaktifkan sementara oleh Super Admin Dishub. Hubungi Pusat Bantuan.",
        },
        { status: 403 }
      );
    }

    if (!user.password_hash) {
      return NextResponse.json(
        {
          error:
            "Akun ini belum menggunakan kata sandi. Silakan masuk menggunakan Akun Google atau daftar akun baru.",
        },
        { status: 400 }
      );
    }

    if (!verifyPassword(password, user.password_hash)) {
      return NextResponse.json({ error: "Kata sandi tidak sesuai." }, { status: 401 });
    }

    const token = createCitizenSessionToken(user.id);
    const res = NextResponse.json({
      ok: true,
      user: sanitizeCitizenUser(user),
      needsProfileCompletion: !user.profile_completed,
    });
    res.cookies.set(CITIZEN_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Proses masuk gagal." }, { status: 400 });
  }
}
