"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  UserCheck,
} from "lucide-react";
import { DualBrandLockup } from "@/components/BrandLogos";
import { normalizePhone } from "@/lib/phone-utils";

function DaftarContent() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [alreadyAuthedIncomplete, setAlreadyAuthedIncomplete] = useState(false);
  const [phoneLocked, setPhoneLocked] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [registeredSuccess, setRegisteredSuccess] = useState(false);

  // Registration fields
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [noHp, setNoHp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.user) {
          if (data.user.profile_completed) {
            router.replace("/");
            return;
          }
          setAlreadyAuthedIncomplete(true);
          setPhoneLocked(Boolean(data.user.no_hp));
          setNama(data.user.nama || "");
          setNoHp(data.user.no_hp || "");
          setEmail(data.user.email || "");
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [router]);

  const validateForm = (): string | null => {
    if (nama.trim().length < 3) {
      return "Nama lengkap wajib diisi minimal 3 karakter.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Masukkan alamat email aktif yang valid.";
    }
    const cleanPhone = normalizePhone(noHp);
    if (!/^08\d{8,12}$/.test(cleanPhone)) {
      return "Format nomor HP tidak valid. Gunakan awalan 08 (10–14 digit).";
    }
    if (password.length < 8) {
      return "Password minimal harus 8 karakter.";
    }
    if (password !== confirmPassword) {
      return "Password dan konfirmasi password tidak sama.";
    }
    return null;
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErr = validateForm();
    if (validationErr) {
      setError(validationErr);
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama: nama.trim(),
          email: email.trim(),
          no_hp: noHp,
          password,
          confirm_password: confirmPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Pendaftaran akun gagal diproses.");
        return;
      }

      setRegisteredSuccess(true);
    } catch {
      setError("Gagal menghubungi server pendaftaran.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleIncompleteProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama,
          no_hp: noHp,
          email,
          privacy_accepted: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menyimpan profil.");
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("Gagal menghubungi server.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-slate-500">
        Memuat formulir pendaftaran akun...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F8]">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between text-xs sm:text-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-semibold text-[#173B67] hover:text-[#245A91]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
          <span className="text-slate-500 font-medium">
            Pendaftaran Akun Masyarakat • Bandar Lampung
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left info panel */}
        <div className="lg:col-span-5 bg-[#173B67] text-white rounded-2xl p-6 sm:p-8 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#F2C230] text-xs font-bold">
            <UserCheck className="w-4 h-4" />
            Pendaftaran Akun Masyarakat
          </span>

          <div>
            <h1 className="text-2xl font-extrabold leading-snug">
              {alreadyAuthedIncomplete
                ? "Lengkapi Data Akun Anda"
                : "Daftar Akun Baru LAPORPARKIR BL"}
            </h1>
            <p className="mt-2 text-sm text-sky-100/90 leading-relaxed">
              Buat akun masyarakat dengan cepat dalam satu langkah. Setelah mendaftar, akun Anda
              langsung aktif untuk masuk dan menyampaikan laporan pengaduan parkir maupun lalu
              lintas di Kota Bandar Lampung.
            </p>
          </div>

          <div className="space-y-3 pt-1 text-sm text-sky-100">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#F2C230] shrink-0 mt-0.5" />
              <span>Akun langsung aktif setelah formulir pendaftaran dikirim.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#F2C230] shrink-0 mt-0.5" />
              <span>
                Data domisili dan foto profil dapat dilengkapi kapan saja di halaman Profil
                Masyarakat.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#F2C230] shrink-0 mt-0.5" />
              <span>Pantau status tindak lanjut laporan Dishub secara real-time.</span>
            </div>
          </div>

          <div className="rounded-xl bg-white/10 border border-white/15 p-4 text-xs text-sky-100 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#F2C230] shrink-0 mt-0.5" />
            <span>
              Kata sandi disimpan menggunakan hashing kriptografi yang aman. Data pribadi pelapor
              dilindungi dan tidak dipublikasikan pada peta atau pelacakan umum.
            </span>
          </div>
        </div>

        {/* Right card */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="pb-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <DualBrandLockup compact />
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#EAF3FB] text-[#245A91]">
              Registrasi Akun
            </span>
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-[#C43D3D]">
              {error}
            </div>
          )}

          {registeredSuccess ? (
            <div className="space-y-6 py-2">
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#21865B] text-white flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="text-xl font-extrabold text-[#173B67]">
                  Pendaftaran Berhasil! Akun Anda berhasil dibuat.
                </h2>
                <p className="text-sm text-emerald-950/90 leading-relaxed">
                  Akun atas nama <strong>{nama}</strong> ({email}) telah aktif dan siap digunakan.
                  Silakan masuk menggunakan email atau nomor HP beserta password yang baru saja Anda
                  daftarkan.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/login"
                  className="flex-1 py-3 px-5 rounded-xl bg-[#173B67] hover:bg-[#245A91] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Menuju Halaman Login</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/"
                  className="py-3 px-5 rounded-xl border border-slate-300 text-[#173B67] hover:bg-slate-50 font-bold text-sm inline-flex items-center justify-center transition-colors"
                >
                  Ke Beranda
                </Link>
              </div>
            </div>
          ) : alreadyAuthedIncomplete ? (
            <form onSubmit={handleIncompleteProfileSubmit} className="space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#173B67]">Lengkapi Data Akun</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Konfirmasi nama, email, dan nomor HP aktif Anda untuk mengaktifkan akun.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#173B67] mb-1.5">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: Siti Rahmawati"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#173B67] mb-1.5">
                    Email Aktif *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#173B67] mb-1.5">
                    Nomor HP *
                  </label>
                  <input
                    type="tel"
                    required
                    disabled={phoneLocked}
                    value={noHp}
                    onChange={(e) => setNoHp(e.target.value)}
                    placeholder="081234567890"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${
                      phoneLocked
                        ? "border-slate-200 bg-slate-100 text-slate-600"
                        : "border-slate-300 bg-white"
                    }`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-[#173B67] hover:bg-[#245A91] text-white font-bold text-sm cursor-pointer disabled:opacity-60"
              >
                {submitting ? "Menyimpan..." : "Simpan & Lanjutkan"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#173B67]">Daftar Akun Baru</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Lengkapi formulir di bawah ini untuk membuat akun masyarakat LAPORPARKIR BL.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#173B67] mb-1.5">
                  Nama Lengkap *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Contoh: Siti Rahmawati"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#173B67]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#173B67] mb-1.5">
                    Email Aktif *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#173B67]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#173B67] mb-1.5">
                    Nomor HP *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={noHp}
                      onChange={(e) => setNoHp(e.target.value)}
                      placeholder="Contoh: 081234567890"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-[#173B67]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#173B67] mb-1.5">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimal 8 karakter"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 text-sm text-[#173B67]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {password.length > 0 && password.length < 8 && (
                    <p className="text-[11px] text-[#C43D3D] mt-1">
                      Password minimal 8 karakter.
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#173B67] mb-1.5">
                    Konfirmasi Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      minLength={8}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Ulangi password"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 text-sm text-[#173B67]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      aria-label={
                        showConfirmPassword
                          ? "Sembunyikan konfirmasi password"
                          : "Lihat konfirmasi password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {confirmPassword.length > 0 && confirmPassword !== password && (
                    <p className="text-[11px] text-[#C43D3D] mt-1">
                      Konfirmasi password belum cocok.
                    </p>
                  )}
                </div>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                Dengan mendaftar, Anda menyetujui{" "}
                <Link href="/privasi" className="font-semibold text-[#245A91] underline">
                  Kebijakan Privasi dan Ketentuan Layanan
                </Link>{" "}
                LAPORPARKIR BL Dinas Perhubungan Kota Bandar Lampung.
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-[#173B67] hover:bg-[#245A91] text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 transition-colors"
              >
                <span>{submitting ? "Memproses Pendaftaran..." : "Daftar Akun"}</span>
                {!submitting && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          )}

          {!registeredSuccess && (
            <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
              Sudah memiliki akun terdaftar?{" "}
              <Link href="/login" className="font-bold text-[#245A91] hover:underline">
                Masuk di sini
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default function DaftarPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">Memuat...</div>}>
      <DaftarContent />
    </Suspense>
  );
}
