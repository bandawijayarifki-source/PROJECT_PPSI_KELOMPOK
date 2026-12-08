import { NextRequest, NextResponse } from "next/server";
import {
  hashPassword,
  normalizePhone,
  sanitizeCitizenUser,
} from "@/lib/auth";
import { updateDb } from "@/lib/store";
import { CitizenUser } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      nama?: string;
      email?: string;
      no_hp?: string;
      password?: string;
      confirm_password?: string;
    };

    const nama = (body.nama || "").trim();
    const email = (body.email || "").trim().toLowerCase();
    const phone = normalizePhone(body.no_hp || "");
    const password = body.password || "";
    const confirmPassword = body.confirm_password ?? "";

    if (nama.length < 3) {
      return NextResponse.json(
        { error: "Nama lengkap wajib diisi minimal 3 karakter." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Alamat email aktif wajib diisi dengan format yang valid." },
        { status: 400 }
      );
    }
    if (!/^08\d{8,12}$/.test(phone)) {
      return NextResponse.json(
        { error: "Nomor HP wajib diisi dengan format yang valid (awalan 08, 10–14 digit)." },
        { status: 400 }
      );
    }
    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password wajib diisi minimal 8 karakter." },
        { status: 400 }
      );
    }
    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: "Password dan konfirmasi password tidak sama." },
        { status: 400 }
      );
    }

    const result = updateDb((db) => {
      const existingEmail = db.users.find(
        (u) => (u.email || "").trim().toLowerCase() === email
      );
      if (existingEmail) {
        return {
          error: "Email sudah digunakan oleh akun lain. Gunakan email lain atau silakan Login.",
          status: 409 as const,
        };
      }

      const existingPhone = db.users.find(
        (u) => u.no_hp && normalizePhone(u.no_hp) === phone
      );
      if (existingPhone) {
        return {
          error: "Nomor HP sudah terdaftar pada akun lain. Silakan Login atau gunakan nomor lain.",
          status: 409 as const,
        };
      }

      const newUser: CitizenUser = {
        id: `usr-${Date.now()}`,
        nama,
        no_hp: phone,
        email,
        password_hash: hashPassword(password),
        kecamatan: "",
        kelurahan: "",
        alamat: "",
        jenis_kelamin: "",
        tanggal_lahir: "",
        pekerjaan: "",
        identity_provider: "password",
        status_verifikasi: "verified",
        profile_completed: true,
        privacy_accepted: true,
        created_at: new Date().toISOString(),
      };
      db.users.push(newUser);
      return { user: newUser };
    });

    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Pendaftaran Berhasil! Akun Anda berhasil dibuat.",
        user: sanitizeCitizenUser(result.user),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Pendaftaran akun gagal diproses." }, { status: 400 });
  }
}
