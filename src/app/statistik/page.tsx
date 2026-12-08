"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BarChart3, Filter, ShieldCheck } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { BandarLampungMap, KecamatanStatItem } from "@/components/BandarLampungMap";
import { StatusBadge } from "@/components/StatusBadge";
import { ALL_COMPLAINT_STATUSES } from "@/lib/constants";
import { Category, PublicComplaintSummary } from "@/lib/types";

interface StatsPayload {
  kpi: {
    total: number;
    selesai: number;
    diproses: number;
    menunggu: number;
    completionRate: number;
  };
  categoryBreakdown: Array<{ id: string; name: string; count: number; percentage: number }>;
  kecamatanStats: KecamatanStatItem[];
  dailyTrend: Array<{ day: string; count: number }>;
  monthlyTrend: Array<{ month: string; count: number }>;
  recentPublic: PublicComplaintSummary[];
  categories: Category[];
}

export default function StatistikPage() {
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [data, setData] = useState<StatsPayload | null>(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (categoryFilter !== "all") params.set("category", categoryFilter);
    if (statusFilter !== "all") params.set("status", statusFilter);
    fetch(`/api/stats?${params.toString()}`)
      .then((r) => r.json())
      .then((res) => setData(res));
  }, [categoryFilter, statusFilter]);

  const maxDaily = data ? Math.max(...data.dailyTrend.map((d) => d.count), 1) : 60;
  const maxMonthly = data ? Math.max(...data.monthlyTrend.map((m) => m.count), 1) : 250;

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#245A91] uppercase tracking-wider mb-1">
              <BarChart3 className="w-4 h-4" />
              Transparansi Publik Dishub Bandar Lampung
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B67]">
              Data Statistik & Peta Persebaran Laporan
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Ringkasan kinerja penanganan pengaduan perhubungan Kota Bandar Lampung (data contoh
              simulasi & laporan sistem aktif).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 bg-white p-2.5 rounded-xl border border-slate-200">
            <Filter className="w-4 h-4 text-slate-500 ml-1" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter kategori"
              className="text-xs sm:text-sm font-medium text-[#173B67] bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5"
            >
              <option value="all">Semua Kategori</option>
              {data?.categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter status"
              className="text-xs sm:text-sm font-medium text-[#173B67] bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5"
            >
              <option value="all">Semua Status</option>
              {ALL_COMPLAINT_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {!data ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-sm text-slate-500">
            Memuat statistik dan peta persebaran...
          </div>
        ) : (
          <>
            {/* 5 KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <div className="text-xs text-slate-500 font-semibold">Total Laporan</div>
                <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#173B67]">
                  {data.kpi.total.toLocaleString("id-ID")}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-emerald-200 p-5">
                <div className="text-xs text-[#21865B] font-semibold">Selesai</div>
                <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#21865B]">
                  {data.kpi.selesai.toLocaleString("id-ID")}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-blue-200 p-5">
                <div className="text-xs text-[#245A91] font-semibold">Diproses</div>
                <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#245A91]">
                  {data.kpi.diproses.toLocaleString("id-ID")}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-amber-200 p-5">
                <div className="text-xs text-[#D98B16] font-semibold">Menunggu</div>
                <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#D98B16]">
                  {data.kpi.menunggu.toLocaleString("id-ID")}
                </div>
              </div>
              <div className="bg-[#173B67] rounded-2xl p-5 text-white col-span-2 sm:col-span-1">
                <div className="text-xs text-sky-200 font-semibold">Persentase Selesai</div>
                <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#F2C230]">
                  {data.kpi.completionRate}%
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h2 className="text-base font-bold text-[#173B67] mb-1">
                  Tren Laporan Harian (7 Hari Terakhir)
                </h2>
                <p className="text-xs text-slate-500 mb-6">
                  Volume laporan harian masyarakat per hari dalam seminggu.
                </p>
                <div className="h-48 flex items-end justify-between gap-3 pt-4 border-b border-slate-200">
                  {data.dailyTrend.map((d) => {
                    const heightPct = Math.round((d.count / maxDaily) * 100);
                    return (
                      <div key={d.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <span className="text-xs font-bold text-[#173B67]">{d.count}</span>
                        <div
                          className="w-full max-w-[44px] rounded-t-lg bg-[#245A91] hover:bg-[#173B67] transition-colors"
                          style={{ height: `${Math.max(12, heightPct)}%` }}
                        />
                        <span className="text-xs font-medium text-slate-600 pb-2">{d.day}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h2 className="text-base font-bold text-[#173B67] mb-1">
                  Laporan Bulanan (Semester II 2026)
                </h2>
                <p className="text-xs text-slate-500 mb-5">
                  Rekap laporan bulanan periode Juli – Desember 2026.
                </p>
                <div className="space-y-3.5">
                  {data.monthlyTrend.map((m) => (
                    <div key={m.month} className="flex items-center gap-3">
                      <span className="w-9 text-xs font-bold text-slate-600">{m.month}</span>
                      <div className="flex-1 h-6 rounded-lg bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-lg bg-gradient-to-r from-[#173B67] to-[#245A91]"
                          style={{ width: `${Math.round((m.count / maxMonthly) * 100)}%` }}
                        />
                      </div>
                      <span className="w-10 text-right text-xs font-extrabold text-[#173B67]">
                        {m.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Map + Public Recent Summaries */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-[#173B67]">
                      Peta Sebaran Bandar Lampung (Anonim)
                    </h2>
                    <p className="text-xs text-slate-500">
                      Tanpa Data Pribadi Pelapor — agregasi per kecamatan.
                    </p>
                  </div>
                  <Link href="/peta" className="text-xs font-bold text-[#245A91] hover:underline">
                    Fokus Peta →
                  </Link>
                </div>
                <BandarLampungMap mode="public" kecamatanStats={data.kecamatanStats} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {data.kecamatanStats.slice(0, 6).map((k) => (
                    <div
                      key={k.name}
                      className="rounded-xl bg-[#F4F6F8] border border-slate-200 p-3 flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="text-xs font-bold text-[#173B67]">Kec. {k.name}</div>
                        <div className="text-[11px] text-slate-500">Dominan: {k.dominantCategory}</div>
                      </div>
                      <span className="text-sm font-extrabold text-[#245A91]">{k.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-[#173B67]">
                    Ringkasan Laporan Publik Terbaru
                  </h2>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#21865B]">
                    <ShieldCheck className="w-3.5 h-3.5" /> Anonim
                  </span>
                </div>

                <div className="space-y-3">
                  {data.recentPublic.map((item) => (
                    <Link
                      key={item.ticket_number}
                      href={`/lacak?ticket=${encodeURIComponent(item.ticket_number)}`}
                      className="block rounded-xl border border-slate-200 hover:border-blue-300 bg-[#F4F6F8]/60 p-3.5 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-extrabold text-[#173B67]">
                          {item.ticket_number}
                        </span>
                        <StatusBadge status={item.status} />
                      </div>
                      <div className="text-xs font-semibold text-[#263445]">
                        {item.category_name} — Kec. {item.kecamatan}
                      </div>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">{item.summary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </main>
      <PublicFooter />
    </div>
  );
}

