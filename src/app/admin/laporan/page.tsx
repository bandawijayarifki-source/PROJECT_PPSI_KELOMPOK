"use client";

import React, { useEffect, useState } from "react";
import { Download, FileSpreadsheet, Lock, Printer } from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { ALL_COMPLAINT_STATUSES } from "@/lib/constants";
import { AdminAuditLog } from "@/lib/types";

export default function AdminLaporanPage() {
  const [logs, setLogs] = useState<AdminAuditLog[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");

  const loadLogs = async () => {
    const res = await fetch("/api/admin/audit-logs");
    if (!res.ok) return;
    const data = await res.json();
    setLogs(data.logs || []);
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const handleExport = (format: "csv" | "excel") => {
    window.open(
      `/api/admin/export?format=${format}&status=${encodeURIComponent(statusFilter)}`,
      "_blank"
    );
    setTimeout(loadLogs, 500);
  };

  return (
    <AdminShell
      title="Laporan & Audit Log"
      subtitle="Ekspor laporan pengaduan berdasarkan periode/filter dan catatan aktivitas Super Admin."
    >
      <div className="space-y-6">
        {/* Export Bar */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
          <div>
            <h2 className="text-base font-bold text-[#173B67] flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-[#245A91]" />
              Ekspor Rekapitulasi Laporan Pengaduan
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Periode: Desember 2026 • Seluruh ekspor tercatat otomatis di Audit Log.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
            >
              <option value="all">Semua Status</option>
              {ALL_COMPLAINT_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => handleExport("csv")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#173B67] hover:bg-[#245A91] text-white text-xs font-bold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Ekspor CSV</span>
            </button>
            <button
              type="button"
              onClick={() => handleExport("excel")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#21865B] hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Ekspor Excel</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#245A91] text-[#245A91] hover:bg-[#EAF3FB] text-xs font-bold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Ekspor PDF / Cetak</span>
            </button>
          </div>
        </section>

        {/* Read-Only Audit Log */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#173B67]">
                Audit Log Sistem (Tidak Dapat Diubah)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Catatan otomatis seluruh aktivitas Super Admin, perubahan status laporan, dan
                pengelolaan data master.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold">
              <Lock className="w-3.5 h-3.5 text-[#173B67]" />
              Read-Only
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#F4F6F8] text-slate-600 uppercase">
                <tr>
                  <th className="px-4 py-3">Waktu</th>
                  <th className="px-4 py-3">Super Admin</th>
                  <th className="px-4 py-3">Tindakan</th>
                  <th className="px-4 py-3">Entitas &amp; Perubahan Data</th>
                  <th className="px-4 py-3">IP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                      {new Date(log.created_at).toLocaleString("id-ID", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#173B67]">{log.admin_email}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded bg-[#EAF3FB] text-[#245A91] font-mono font-bold">
                        {log.action}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#263445]">{log.entity}</div>
                      <div className="text-slate-500">
                        {log.before_value} → <strong className="text-[#173B67]">{log.after_value}</strong>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-500">{log.ip_address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}

