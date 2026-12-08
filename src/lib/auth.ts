import crypto from "node:crypto";
import { cookies } from "next/headers";
import { readDb } from "./store";
import { AdminUser, CitizenUser, PublicCitizenUser } from "./types";

const SESSION_SECRET = process.env.LAPORPARKIR_SECRET || "laporparkir-bl-dev-secret-2026";
export const CITIZEN_COOKIE = "lpb_citizen_session";
export const ADMIN_COOKIE = "lpb_admin_session";

interface TokenPayload {
  sub: string;
  role: "citizen" | "admin";
  exp: number;
}

function signPayload(payload: TokenPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

function verifyToken(token: string | undefined): TokenPayload | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expected = crypto.createHmac("sha256", SESSION_SECRET).update(encoded).digest("base64url");
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as TokenPayload;
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function createCitizenSessionToken(userId: string): string {
  return signPayload({
    sub: userId,
    role: "citizen",
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
  });
}

export function createAdminSessionToken(email: string): string {
  return signPayload({
    sub: email,
    role: "admin",
    exp: Date.now() + 1000 * 60 * 60 * 12,
  });
}

export function sanitizeCitizenUser(user: CitizenUser): PublicCitizenUser {
  const { password_hash: _passwordHash, ...safeUser } = user;
  void _passwordHash;
  return safeUser;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export async function getCurrentCitizen(): Promise<PublicCitizenUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(CITIZEN_COOKIE)?.value;
  const payload = verifyToken(token);
  if (!payload || payload.role !== "citizen") return null;
  const db = readDb();
  const user = db.users.find((u) => u.id === payload.sub);
  if (!user || user.status_verifikasi === "suspended") return null;
  return sanitizeCitizenUser(user);
}

export async function getCurrentAdmin(): Promise<AdminUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  const payload = verifyToken(token);
  if (!payload || payload.role !== "admin") return null;
  return {
    id: "admin-1",
    nama: "Super Admin Dishub",
    email: payload.sub,
    role_label: "Bidang Pengendalian Dishub",
  };
}

export { formatPhoneDisplay, normalizePhone } from "./phone-utils";
