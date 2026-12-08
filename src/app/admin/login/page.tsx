"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { KeyRound, Lock, Mail, ShieldAlert, ShieldCheck } from "lucide-react";
import { DualBrandLockup } from "@/components/BrandLogos";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("superadmin@dishub.bandarlampungkota.go.id");
  const [password, setPassword] = useState("DishubBL2026!");
  const [totp, setTotp] = useState("749201");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, totp }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Autentikasi gagal.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Gagal menghubungi server autentikasi admin.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#173B67] via-[#1C477A] to-[#245A91] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl border border-blue-100 p-6 sm:p-8 space-y-6">
        <div className="pb-5 border-b border-slate-100 space-y-3">
          <DualBrandLockup compact />
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF3FB] text-[#173B67] text-xs font-extrabold border border-blue-200">
            <ShieldCheck className="w-4 h-4 text-[#245A91]" />
            <span>Portal Super Admin Dishub</span>
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold text-[#245A91] uppercase tracking-wider">
            Akses Khusus Pengelola Sistem
          </div>
          <h1 className="text-2xl font-extrabold text-[#173B67] mt-1">
            Portal Super Admin Dishub
          </h1>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Dinas Perhubungan Kota Bandar Lampung. Halaman ini hanya untuk Super Admin Dishub
            terotorisasi. Seluruh aktivitas masuk dan perubahan data dicatat dalam Audit Log.
          </p>
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-[#C43D3D]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#173B67] mb-1.5">
              Email Resmi Instansi
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-[#173B67]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#173B67] mb-1.5">Kata Sandi</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#173B67] mb-1.5">
              Kode Verifikasi 2FA (Authenticator)
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={totp}
                onChange={(e) => setTotp(e.target.value.replace(/\D/g, ""))}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono font-bold tracking-widest text-[#173B67]"
              />
            </div>
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-[11px] text-amber-950 space-y-1.5">
            <div className="flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-[#D98B16] shrink-0 mt-0.5" />
              <div>
                <strong>Akun Khusus Pihak Dishub (Terpisah dari Akun Masyarakat):</strong>
                <br />
                Email: <code>superadmin@dishub.bandarlampungkota.go.id</code>
                <br />
                Sandi: <code>DishubBL2026!</code> • 2FA: <code>749201</code>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#173B67] hover:bg-[#245A91] text-white font-bold text-sm cursor-pointer disabled:opacity-60"
          >
            {loading ? "Memverifikasi Akses..." : "Masuk ke Portal Admin Dishub"}
          </button>
        </form>

        <div className="pt-2 text-center">
          <Link href="/" className="text-xs font-semibold text-[#245A91] hover:underline">
            ← Kembali ke Portal Publik Masyarakat
          </Link>
        </div>
      </div>
    </div>
  );
}

