import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, createAdminSessionToken, getCurrentAdmin } from "@/lib/auth";
import { appendAuditLog, updateDb } from "@/lib/store";

const DEMO_ADMIN_EMAIL = "superadmin@dishub.bandarlampungkota.go.id";
const DEMO_ADMIN_PASS = "DishubBL2026!";
const DEMO_ADMIN_2FA = "749201";

export async function GET() {
  const admin = await getCurrentAdmin();
  return NextResponse.json({ admin });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      email?: string;
      password?: string;
      totp?: string;
    };

    const email = (body.email || "").trim().toLowerCase();
    const password = body.password || "";
    const totp = (body.totp || "").trim();

    if (email !== DEMO_ADMIN_EMAIL || password !== DEMO_ADMIN_PASS) {
      return NextResponse.json(
        { error: "Email resmi instansi atau kata sandi Super Admin tidak sesuai." },
        { status: 401 }
      );
    }

    if (!/^\d{6}$/.test(totp) || totp !== DEMO_ADMIN_2FA) {
      return NextResponse.json(
        { error: "Kode verifikasi 2FA (Authenticator) 6 digit tidak valid." },
        { status: 401 }
      );
    }

    updateDb((db) => {
      appendAuditLog(db, {
        admin_email: email,
        action: "LOGIN_ADMIN",
        entity: "SuperAdminSession",
        before_value: "unauthenticated",
        after_value: "authenticated (2FA verified)",
        ip_address: req.headers.get("x-forwarded-for") || "127.0.0.1",
      });
    });

    const token = createAdminSessionToken(email);
    const res = NextResponse.json({
      ok: true,
      admin: {
        id: "admin-1",
        nama: "Super Admin Dishub",
        email,
        role_label: "Bidang Pengendalian Dishub",
      },
    });
    res.cookies.set(ADMIN_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Autentikasi admin gagal." }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_COOKIE);
  return res;
}

