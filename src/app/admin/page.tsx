"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Clock,
  CopyCheck,
  Flame,
  MapPin,
  Printer,
  Search,
  Send,
  ShieldAlert,
  User,
  X,
  XCircle,
} from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { StatusBadge } from "@/components/StatusBadge";
import { ALL_COMPLAINT_STATUSES } from "@/lib/constants";
import { HotspotLocation } from "@/lib/store";
import { Complaint, ComplaintStatus, FieldTeam } from "@/lib/types";

interface AdminComplaintRow extends Complaint {
  reporter: {
    id: string;
    nama: string;
    no_hp: string;
    alamat: string;
    kecamatan: string;
  } | null;
}

interface AdminStats {
  kpi: {
    total: number;
    baru: number;
    menunggu: number;
    diproses: number;
    selesai: number;
    ditolak: number;
    overdue: number;
  };
}

function makeFollowupProofSvg(ticket: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
    <rect width="600" height="360" fill="#ECFDF5"/>
    <rect x="30" y="30" width="540" height="300" rx="16" fill="#FFFFFF" stroke="#21865B" stroke-width="3"/>
    <rect x="60" y="64" width="480" height="46" rx="10" fill="#173B67"/>
    <text x="80" y="93" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#F2C230">BUKTI TINDAK LANJUT DISHUB BANDAR LAMPUNG</text>
    <text x="60" y="152" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#173B67">Tiket: ${ticket}</text>
    <text x="60" y="182" font-family="Arial, sans-serif" font-size="14" fill="#21865B">Penanganan lapangan selesai &amp; lokasi kembali tertib.</text>
    <rect x="60" y="216" width="220" height="72" rx="10" fill="#EAF3FB"/>
    <text x="78" y="248" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#173B67">Tervalidasi Super Admin</text>
    <text x="78" y="270" font-family="Arial, sans-serif" font-size="12" fill="#475569">Dokumentasi Lapangan Dishub</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export default function AdminDashboardPage() {
  const [complaints, setComplaints] = useState<AdminComplaintRow[]>([]);
  const [hotspots, setHotspots] = useState<HotspotLocation[]>([]);
  const [fieldTeams, setFieldTeams] = useState<FieldTeam[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  const [searchQ, setSearchQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [corridorFilter, setCorridorFilter] = useState("all");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const [bulkModalSpot, setBulkModalSpot] = useState<HotspotLocation | null>(null);
  const [bulkTeamId, setBulkTeamId] = useState("");
  const [bulkStatus, setBulkStatus] = useState<ComplaintStatus>("Disposisi");
  const [bulkNotePublic, setBulkNotePublic] = useState("");
  const [bulkNoteInternal, setBulkNoteInternal] = useState("");

  const [selectedTicket, setSelectedTicket] = useState<string>("LPB-2026-00412");
  const [selectedTeamId, setSelectedTeamId] = useState("");
  const [internalNote, setInternalNote] = useState("");
  const [publicNote, setPublicNote] = useState("");
  const [duplicateOf, setDuplicateOf] = useState("");
  const [followupProof, setFollowupProof] = useState<{
    file_name: string;
    data_url: string;
    mime_type: string;
    file_size: number;
  } | null>(null);

  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [actionFeedback, setActionFeedback] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);
  const [saving, setSaving] = useState(false);

  const loadComplaints = async () => {
    const params = new URLSearchParams();
    if (searchQ.trim()) params.set("q", searchQ.trim());
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (corridorFilter !== "all") params.set("corridor", corridorFilter);

    const res = await fetch(`/api/admin/complaints?${params.toString()}`);
    if (!res.ok) return;
    const data = await res.json();
    setComplaints(data.complaints || []);
    setHotspots(data.hotspots || []);
    setStats(data.stats || null);
    setFieldTeams(data.fieldTeams || []);
    setLoading(false);
  };

  useEffect(() => {
    loadComplaints();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, corridorFilter]);

  const activeRow =
    complaints.find((c) => c.ticket_number === selectedTicket) ?? complaints[0] ?? null;

  useEffect(() => {
    if (activeRow) {
      setSelectedTeamId(activeRow.assignment?.field_team_id || fieldTeams[0]?.id || "");
      setInternalNote(activeRow.assignment?.note || "");
      const latest = activeRow.timeline[activeRow.timeline.length - 1];
      setPublicNote(latest?.note_public || "");
      setFollowupProof(null);
    }
  }, [activeRow?.ticket_number, fieldTeams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    loadComplaints();
  };

  const handleFollowupUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFollowupProof({
        file_name: file.name,
        data_url: String(reader.result),
        mime_type: file.type || "image/jpeg",
        file_size: file.size,
      });
    };
    reader.readAsDataURL(file);
  };

  const runAdminAction = async (
    nextStatus: ComplaintStatus,
    extra?: Record<string, unknown>
  ) => {
    if (!activeRow) return;
    setSaving(true);
    setActionFeedback(null);
    try {
      const res = await fetch(
        `/api/admin/complaints/${encodeURIComponent(activeRow.ticket_number)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: nextStatus,
            note_public: publicNote,
            note_internal: internalNote,
            field_team_id: selectedTeamId || undefined,
            ...extra,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setActionFeedback({ type: "err", text: data.error || "Aksi gagal." });
      } else {
        setActionFeedback({
          type: "ok",
          text: `Tiket ${activeRow.ticket_number} diperbarui ke status "${nextStatus}" dan tercatat di Audit Log.`,
        });
        setShowRejectModal(false);
        setRejectReason("");
        await loadComplaints();
      }
    } catch {
      setActionFeedback({ type: "err", text: "Kesalahan jaringan saat memperbarui tiket." });
    } finally {
      setSaving(false);
    }
  };

  const handleBulkHotspotAction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkModalSpot) return;
    setSaving(true);
    setActionFeedback(null);
    try {
      const res = await fetch("/api/admin/complaints/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          corridor: bulkModalSpot.corridor,
          kecamatan: bulkModalSpot.kecamatan,
          status: bulkStatus,
          field_team_id: bulkTeamId || undefined,
          note_public: bulkNotePublic,
          note_internal: bulkNoteInternal,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setActionFeedback({ type: "err", text: data.error || "Tindak lanjut lokasi gagal." });
      } else {
        setActionFeedback({
          type: "ok",
          text: `${data.count} tiket di ${bulkModalSpot.corridor} (${data.tickets.join(", ")}) berhasil ditindaklanjuti ke status "${bulkStatus}" dan tercatat di Audit Log.`,
        });
        setBulkModalSpot(null);
        await loadComplaints();
      }
    } catch {
      setActionFeedback({ type: "err", text: "Gagal menghubungi server tindak lanjut lokasi." });
    } finally {
      setSaving(false);
    }
  };

  const totalPages = Math.max(1, Math.ceil(complaints.length / pageSize));
  const pagedRows = complaints.slice((page - 1) * pageSize, page * pageSize);

  return (
    <AdminShell
      title="Dashboard & Manajemen Pengaduan"
      subtitle="Pemantauan SLA, verifikasi laporan, disposisi tim lapangan, dan bukti tindak lanjut."
    >
      <div className="space-y-6">
        {/* 7 KPI Cards */}
        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-3">
            {[
              { label: "Total Pengaduan", value: stats.kpi.total, color: "text-[#173B67]" },
              { label: "Laporan Baru", value: stats.kpi.baru, color: "text-[#245A91]" },
              { label: "Menunggu Verifikasi", value: stats.kpi.menunggu, color: "text-[#D98B16]" },
              { label: "Sedang Diproses", value: stats.kpi.diproses, color: "text-[#245A91]" },
              { label: "Selesai", value: stats.kpi.selesai, color: "text-[#21865B]" },
              { label: "Ditolak", value: stats.kpi.ditolak, color: "text-[#C43D3D]" },
              { label: "Melewati SLA", value: stats.kpi.overdue, color: "text-[#C43D3D]" },
            ].map((k) => (
              <div
                key={k.label}
                className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs"
              >
                <div className="text-[11px] font-semibold text-slate-500">{k.label}</div>
                <div className={`text-2xl font-extrabold mt-1 ${k.color}`}>
                  {k.value.toLocaleString("id-ID")}
                </div>
              </div>
            ))}
          </div>
        )}

        {actionFeedback && (
          <div
            className={`rounded-xl px-4 py-3 text-sm font-medium border flex flex-wrap items-center justify-between gap-2 ${
              actionFeedback.type === "ok"
                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                : "bg-red-50 border-red-200 text-[#C43D3D]"
            }`}
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{actionFeedback.text}</span>
            </span>
            {activeRow && activeRow.status === "Selesai" && (
              <Link
                href={`/surat-bukti/${encodeURIComponent(activeRow.ticket_number)}`}
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#173B67] hover:bg-[#245A91] text-white text-xs font-bold"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Cetak Surat Bukti PDF</span>
              </Link>
            )}
          </div>
        )}

        {/* Hotspot / Repeated Locations Section */}
        {hotspots.length > 0 && (
          <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[#173B67] flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#D98B16]" />
                  Titik Lokasi Sering Terjadi Pengaduan (Prioritas Dishub)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Pantau ruas jalan yang berulang kali dilaporkan warga dan lakukan disposisi tim
                  secara cepat atau terpadu.
                </p>
              </div>
              <div className="flex items-center gap-2">
                {corridorFilter !== "all" && (
                  <button
                    type="button"
                    onClick={() => {
                      setCorridorFilter("all");
                      setPage(1);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    Reset Filter: {corridorFilter}
                  </button>
                )}
                <Link
                  href="/admin/peta"
                  className="px-3.5 py-1.5 rounded-lg bg-[#EAF3FB] text-[#173B67] text-xs font-bold hover:bg-blue-100"
                >
                  Buka Peta Titik Rawan →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
              {hotspots.slice(0, 6).map((spot) => {
                const isActive = corridorFilter === spot.corridor;
                return (
                  <div
                    key={spot.id}
                    className={`rounded-xl border p-4 flex flex-col justify-between gap-3 transition-all ${
                      isActive
                        ? "border-[#245A91] bg-[#EAF3FB]/60 ring-2 ring-[#245A91]/20"
                        : "border-slate-200 bg-[#F4F6F8]/60 hover:border-blue-200"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#173B67]">
                          <MapPin className="w-4 h-4 text-[#C43D3D] shrink-0" />
                          <span>{spot.corridor}</span>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                            spot.riskLevel === "Tinggi"
                              ? "bg-red-50 text-[#C43D3D] border border-red-200"
                              : "bg-amber-50 text-[#D98B16] border border-amber-200"
                          }`}
                        >
                          Rawan {spot.riskLevel}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Kec. {spot.kecamatan} • Dominan: {spot.dominantCategory}
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-2 text-[11px]">
                        <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-bold text-[#173B67]">
                          {spot.totalFrequency}x kejadian
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded font-bold ${
                            spot.pendingLiveCount > 0
                              ? "bg-amber-100 text-amber-900"
                              : "bg-emerald-50 text-[#21865B]"
                          }`}
                        >
                          {spot.pendingLiveCount} tiket aktif menunggu/proses
                        </span>
                        {spot.overdueCount > 0 && (
                          <span className="px-2 py-0.5 rounded bg-red-100 text-[#C43D3D] font-bold">
                            {spot.overdueCount} lewat SLA
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-200/80">
                      <button
                        type="button"
                        onClick={() => {
                          setCorridorFilter(isActive ? "all" : spot.corridor);
                          setPage(1);
                          if (spot.tickets[0]) setSelectedTicket(spot.tickets[0]);
                        }}
                        className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-[11px] font-bold text-[#173B67] cursor-pointer"
                      >
                        {isActive ? "Tampilkan Semua" : `Lihat Tiket (${spot.activeLiveCount})`}
                      </button>
                      {spot.pendingLiveCount > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setBulkModalSpot(spot);
                            setBulkTeamId(spot.recommendedTeamId || fieldTeams[0]?.id || "");
                            setBulkStatus("Disposisi");
                            setBulkNotePublic(
                              `Tim Dishub diterjunkan untuk penertiban terpadu di ${spot.corridor}.`
                            );
                            setBulkNoteInternal(
                              `Penanganan hotspot berulang di ${spot.corridor} (${spot.pendingLiveCount} tiket aktif).`
                            );
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-[#173B67] hover:bg-[#245A91] text-white text-[11px] font-bold cursor-pointer"
                        >
                          Tindak Lanjut Lokasi
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left Table */}
          <div className="xl:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-bold text-[#173B67]">Daftar Pengaduan Masuk</h2>
                <span className="text-xs text-slate-500">
                  {complaints.length} tiket aktif ditemukan
                </span>
              </div>

              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQ}
                    onChange={(e) => setSearchQ(e.target.value)}
                    placeholder="Cari tiket / pelapor / jalan..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Filter status pengaduan"
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm bg-white"
                >
                  <option value="all">Semua Status</option>
                  {ALL_COMPLAINT_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#173B67] text-white text-xs font-bold cursor-pointer"
                >
                  Cari
                </button>
              </form>
            </div>

            {loading ? (
              <div className="p-8 text-center text-sm text-slate-500">Memuat laporan...</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#F4F6F8] text-[11px] font-bold text-slate-600 uppercase">
                    <tr>
                      <th className="px-4 py-3">Tiket</th>
                      <th className="px-4 py-3">Pelapor</th>
                      <th className="px-4 py-3">Kategori &amp; Wilayah</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {pagedRows.map((row) => {
                      const isSelected = activeRow?.ticket_number === row.ticket_number;
                      return (
                        <tr
                          key={row.ticket_number}
                          onClick={() => setSelectedTicket(row.ticket_number)}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? "bg-[#EAF3FB]/70" : "hover:bg-slate-50"
                          }`}
                        >
                          <td className="px-4 py-3 font-extrabold text-[#173B67] whitespace-nowrap">
                            <div>{row.ticket_number}</div>
                            {row.is_overdue && (
                              <span className="inline-flex items-center gap-1 text-[10px] text-[#C43D3D] font-bold">
                                <Clock className="w-3 h-3" /> SLA Lewat
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-semibold text-[#263445]">
                              {row.reporter?.nama || "-"}
                            </div>
                            {row.privacy_level === "private" && (
                              <span className="text-[10px] text-amber-700 font-semibold">
                                Mode Privat
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-semibold text-[#173B67]">
                              {row.category_name}
                            </div>
                            <div className="text-slate-500">{row.kecamatan}</div>
                          </td>
                          <td className="px-4 py-3">
                            <StatusBadge status={row.status} />
                          </td>
                          <td className="px-4 py-3 text-right whitespace-nowrap space-x-1.5">
                            {row.status === "Selesai" && (
                              <Link
                                href={`/surat-bukti/${encodeURIComponent(row.ticket_number)}`}
                                target="_blank"
                                onClick={(e) => e.stopPropagation()}
                                title="Cetak Surat Bukti Penyelesaian (PDF)"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 text-[#21865B] border border-emerald-200 font-bold hover:bg-emerald-100"
                              >
                                <Printer className="w-3.5 h-3.5" />
                                <span>PDF</span>
                              </Link>
                            )}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedTicket(row.ticket_number);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-[#EAF3FB] text-[#173B67] font-bold hover:bg-blue-100 cursor-pointer"
                            >
                              {row.status === "Menunggu" ? "Verifikasi" : "Detail"}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="px-4 py-3 border-t border-slate-200 bg-[#F4F6F8] flex items-center justify-between text-xs text-slate-600">
              <span>
                Halaman {page} dari {totalPages} ({complaints.length} laporan aktif)
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1 rounded-lg bg-white border border-slate-200 disabled:opacity-50 cursor-pointer"
                >
                  Sebelumnya
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="px-3 py-1 rounded-lg bg-white border border-slate-200 disabled:opacity-50 cursor-pointer"
                >
                  Berikutnya
                </button>
              </div>
            </div>
          </div>

          {/* Right Detail & Action Panel */}
          <div className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4">
            {!activeRow ? (
              <div className="text-sm text-slate-500 text-center py-8">
                Pilih laporan dari tabel di sebelah kiri.
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <div className="text-xs text-slate-500">Detail &amp; Verifikasi Laporan</div>
                    <div className="text-lg font-extrabold text-[#173B67]">
                      {activeRow.ticket_number}
                    </div>
                  </div>
                  <StatusBadge status={activeRow.status} size="md" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-[#F4F6F8] border border-slate-200 p-3">
                    <div className="text-slate-500 font-semibold flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-[#245A91]" />
                      Pelapor (Khusus Admin)
                    </div>
                    <div className="font-bold text-[#173B67] mt-1">
                      {activeRow.reporter?.nama || "-"}
                    </div>
                    <div className="text-slate-600">{activeRow.reporter?.no_hp || "-"}</div>
                  </div>
                  <div className="rounded-xl bg-[#F4F6F8] border border-slate-200 p-3">
                    <div className="text-slate-500 font-semibold">Tim Lapangan Ditugaskan</div>
                    <select
                      value={selectedTeamId}
                      onChange={(e) => setSelectedTeamId(e.target.value)}
                      aria-label="Pilih tim lapangan"
                      className="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#173B67]"
                    >
                      <option value="">-- Pilih Tim Lapangan --</option>
                      {fieldTeams
                        .filter((t) => t.active)
                        .map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.name}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>

                <div className="text-xs space-y-1">
                  <div className="font-bold text-[#173B67]">
                    {activeRow.category_name} • Kec. {activeRow.kecamatan}
                  </div>
                  <div className="text-slate-600">
                    {activeRow.address} ({activeRow.latitude}, {activeRow.longitude})
                  </div>
                  <p className="text-slate-700 bg-[#F4F6F8] p-3 rounded-xl border border-slate-200 leading-relaxed mt-1.5">
                    {activeRow.description}
                  </p>
                </div>

                {/* Photos */}
                {activeRow.media.length > 0 && (
                  <div className="grid grid-cols-2 gap-2">
                    {activeRow.media.map((m) => (
                      <div
                        key={m.id}
                        className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50"
                      >
                        <img
                          src={m.data_url}
                          alt={m.file_name}
                          className="w-full h-24 object-cover"
                        />
                        <div className="px-2 py-1 text-[10px] font-semibold text-slate-600 truncate">
                          {m.kind === "followup" ? "Bukti Selesai" : "Bukti Pelapor"}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Internal vs Public notes */}
                <div className="space-y-3 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-[#173B67] mb-1">
                      Catatan Internal Admin (Tidak Tampil Publik)
                    </label>
                    <textarea
                      rows={2}
                      value={internalNote}
                      onChange={(e) => setInternalNote(e.target.value)}
                      placeholder="Contoh: Sudah dikoordinasikan dengan Regu II Patroli Parkir."
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-amber-50/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#173B67] mb-1">
                      Tanggapan Publik (Tampil di Pelacakan Tiket)
                    </label>
                    <textarea
                      rows={2}
                      value={publicNote}
                      onChange={(e) => setPublicNote(e.target.value)}
                      placeholder="Contoh: Tim lapangan sedang menertibkan parkir di ruas Jl. Radin Intan."
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-[#EAF3FB]/40"
                    />
                  </div>
                </div>

                {/* Follow-up proof attachment for Selesai */}
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-[#21865B]">
                    <span className="flex items-center gap-1.5">
                      <Camera className="w-4 h-4" />
                      Bukti Tindak Lanjut Lapangan (Wajib sebelum Selesai)
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setFollowupProof({
                          file_name: `bukti_lapangan_${activeRow.ticket_number}.svg`,
                          data_url: makeFollowupProofSvg(activeRow.ticket_number),
                          mime_type: "image/svg+xml",
                          file_size: 42000,
                        })
                      }
                      className="text-[11px] underline text-[#173B67] cursor-pointer"
                    >
                      Gunakan Bukti Simulasi
                    </button>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFollowupUpload}
                    className="block w-full text-xs text-slate-600"
                  />
                  {followupProof && (
                    <div className="text-[11px] font-semibold text-[#21865B]">
                      Siap diunggah: {followupProof.file_name}
                    </div>
                  )}
                </div>

                {/* Action buttons */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => runAdminAction("Verifikasi")}
                    className="px-3 py-2 rounded-xl bg-[#EAF3FB] hover:bg-blue-100 text-[#173B67] text-xs font-bold cursor-pointer"
                  >
                    Verifikasi
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => runAdminAction("Disposisi")}
                    className="px-3 py-2 rounded-xl bg-[#245A91] hover:bg-[#173B67] text-white text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Koordinasi / Disposisi
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => runAdminAction("Tindak Lanjut")}
                    className="px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer"
                  >
                    Tindak Lanjut
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() =>
                      runAdminAction("Selesai", {
                        followup_media: followupProof ? [followupProof] : undefined,
                      })
                    }
                    className="px-3 py-2 rounded-xl bg-[#21865B] hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                  >
                    Selesaikan + Bukti
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() =>
                      runAdminAction("Perlu Dilengkapi", {
                        clarification_request:
                          publicNote ||
                          "Mohon lengkapi patokan lokasi atau foto tambahan yang lebih jelas.",
                      })
                    }
                    className="px-3 py-2 rounded-xl border border-amber-300 bg-white hover:bg-amber-50 text-amber-900 text-xs font-bold cursor-pointer"
                  >
                    Minta Kelengkapan
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => setShowRejectModal(true)}
                    className="px-3 py-2 rounded-xl border border-red-300 bg-white hover:bg-red-50 text-[#C43D3D] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Tolak dengan Alasan
                  </button>
                </div>

                {/* Formal PDF Evidence Letter Button (Highlighted when Selesai) */}
                {activeRow.status === "Selesai" ? (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 space-y-2">
                    <div className="text-xs font-bold text-[#21865B] flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Pengaduan Telah Diselesaikan — Surat Bukti Siap Dicetak</span>
                    </div>
                    <Link
                      href={`/surat-bukti/${encodeURIComponent(activeRow.ticket_number)}`}
                      target="_blank"
                      className="w-full py-2.5 px-4 rounded-xl bg-[#173B67] hover:bg-[#245A91] text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-xs"
                    >
                      <Printer className="w-4 h-4 text-[#F2C230]" />
                      <span>Cetak Surat Bukti Berkas Laporan (Format PDF)</span>
                    </Link>
                  </div>
                ) : (
                  <div className="pt-1">
                    <Link
                      href={`/surat-bukti/${encodeURIComponent(activeRow.ticket_number)}`}
                      target="_blank"
                      className="w-full py-2 px-3 rounded-xl border border-slate-300 bg-[#F4F6F8] hover:bg-slate-100 text-[#173B67] text-xs font-bold inline-flex items-center justify-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Pratinjau / Cetak Berkas Kasus (PDF)</span>
                    </Link>
                  </div>
                )}

                {/* Duplicate link helper */}
                <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                  <input
                    type="text"
                    value={duplicateOf}
                    onChange={(e) => setDuplicateOf(e.target.value)}
                    placeholder="Tiket utama (mis. LPB-2026-00412)"
                    className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                  />
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() =>
                      runAdminAction("Duplikat", {
                        duplicate_of: duplicateOf,
                      })
                    }
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <CopyCheck className="w-3.5 h-3.5" />
                    Tandai Duplikat
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation modal for Reject */}
      {showRejectModal && activeRow && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-2.5 text-[#C43D3D]">
              <ShieldAlert className="w-6 h-6" />
              <h3 className="text-lg font-bold">Konfirmasi Penolakan Laporan</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Anda akan menolak laporan <strong>{activeRow.ticket_number}</strong>. Sesuai aturan
              layanan Dishub, penolakan wajib menyertakan alasan yang dapat dipahami oleh pelapor
              dan dicatat pada Audit Log.
            </p>
            <textarea
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Tuliskan alasan penolakan yang jelas..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowRejectModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  runAdminAction("Ditolak", {
                    rejection_reason: rejectReason,
                    note_public: rejectReason,
                  })
                }
                className="px-4 py-2 rounded-xl bg-[#C43D3D] hover:bg-red-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                Konfirmasi Tolak Laporan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Hotspot Follow-Up Modal */}
      {bulkModalSpot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleBulkHotspotAction}
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D98B16]">
                  Tindak Lanjut Lokasi Rawan Berulang
                </span>
                <h3 className="text-lg font-extrabold text-[#173B67]">
                  {bulkModalSpot.corridor} — Kec. {bulkModalSpot.kecamatan}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBulkModalSpot(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl bg-[#EAF3FB] border border-blue-200 p-3 text-xs text-[#173B67]">
              Tindakan ini akan memperbarui <strong>{bulkModalSpot.pendingLiveCount} tiket aktif</strong>{" "}
              di ruas {bulkModalSpot.corridor} sekaligus dan mencatat setiap tiket ke Audit Log.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#173B67] mb-1">
                  Status Baru
                </label>
                <select
                  value={bulkStatus}
                  onChange={(e) => setBulkStatus(e.target.value as ComplaintStatus)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
                >
                  <option value="Verifikasi">Verifikasi</option>
                  <option value="Koordinasi">Koordinasi</option>
                  <option value="Disposisi">Disposisi</option>
                  <option value="Proses">Proses</option>
                  <option value="Tindak Lanjut">Tindak Lanjut</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#173B67] mb-1">
                  Tugaskan Tim Lapangan
                </label>
                <select
                  value={bulkTeamId}
                  onChange={(e) => setBulkTeamId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
                >
                  {fieldTeams
                    .filter((t) => t.active)
                    .map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#173B67] mb-1">
                Tanggapan Publik (Tampil di Pelacakan Tiket Warga)
              </label>
              <textarea
                rows={2}
                required
                value={bulkNotePublic}
                onChange={(e) => setBulkNotePublic(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#173B67] mb-1">
                Catatan Internal Dishub
              </label>
              <textarea
                rows={2}
                value={bulkNoteInternal}
                onChange={(e) => setBulkNoteInternal(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-amber-50/40"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setBulkModalSpot(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-xl bg-[#173B67] hover:bg-[#245A91] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                {saving ? "Memproses..." : "Proses Lokasi Sekarang"}
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminShell>
  );
}

