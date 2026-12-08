"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Filter, Flame, MapPin, Send } from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { AdminMapPin, BandarLampungMap } from "@/components/BandarLampungMap";
import { StatusBadge } from "@/components/StatusBadge";
import { ALL_COMPLAINT_STATUSES } from "@/lib/constants";
import { HotspotLocation } from "@/lib/store";
import { Complaint, ComplaintStatus, FieldTeam } from "@/lib/types";

export default function AdminPetaPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [hotspots, setHotspots] = useState<HotspotLocation[]>([]);
  const [fieldTeams, setFieldTeams] = useState<FieldTeam[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [corridorFilter, setCorridorFilter] = useState("all");
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);

  const [quickTeamId, setQuickTeamId] = useState("");
  const [quickStatus, setQuickStatus] = useState<ComplaintStatus>("Disposisi");
  const [quickNote, setQuickNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadMapData = async () => {
    const params = new URLSearchParams();
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (corridorFilter !== "all") params.set("corridor", corridorFilter);
    const res = await fetch(`/api/admin/complaints?${params.toString()}`);
    if (!res.ok) return;
    const data = await res.json();
    const list: Complaint[] = data.complaints || [];
    setComplaints(list);
    setHotspots(data.hotspots || []);
    setFieldTeams(data.fieldTeams || []);
    if (list[0] && (!selectedTicket || !list.some((c) => c.ticket_number === selectedTicket))) {
      setSelectedTicket(list[0].ticket_number);
    }
  };

  useEffect(() => {
    loadMapData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, corridorFilter]);

  const active = complaints.find((c) => c.ticket_number === selectedTicket) ?? complaints[0];

  useEffect(() => {
    if (active) {
      setQuickTeamId(active.assignment?.field_team_id || fieldTeams[0]?.id || "");
      setQuickStatus(active.status === "Menunggu" ? "Disposisi" : "Tindak Lanjut");
      setQuickNote("");
    }
  }, [active?.ticket_number, fieldTeams]);

  const handleQuickProcess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!active) return;
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch(
        `/api/admin/complaints/${encodeURIComponent(active.ticket_number)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: quickStatus,
            field_team_id: quickTeamId || undefined,
            note_public:
              quickNote.trim() ||
              `Laporan ditindaklanjuti ke tahap ${quickStatus} di lokasi ${active.road_corridor}.`,
          }),
        }
      );
      const data = await res.json();
      if (res.ok) {
        setFeedback(
          `Tiket ${active.ticket_number} berhasil diproses ke status "${quickStatus}" dan tercatat di Audit Log.`
        );
        await loadMapData();
      } else {
        setFeedback(data.error || "Gagal memproses tiket.");
      }
    } finally {
      setSaving(false);
    }
  };

  const pins: AdminMapPin[] = complaints.map((c) => ({
    ticket_number: c.ticket_number,
    category_name: c.category_name,
    kecamatan: c.kecamatan,
    address: c.address,
    status: c.status,
    latitude: c.latitude,
    longitude: c.longitude,
    is_overdue: c.is_overdue,
  }));

  return (
    <AdminShell
      title="Peta Laporan & Titik Rawan (Dishub)"
      subtitle="Pemetaan koordinat presisi laporan warga, lokasi sering terjadi pengaduan, dan tindak lanjut langsung."
    >
      <div className="space-y-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <MapPin className="w-4 h-4 text-[#245A91]" />
            <span>
              Menampilkan <strong>{pins.length}</strong> titik laporan
              {corridorFilter !== "all" ? ` pada ${corridorFilter}` : " di seluruh Bandar Lampung"}.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="w-4 h-4 text-slate-500" />
            <select
              value={corridorFilter}
              onChange={(e) => setCorridorFilter(e.target.value)}
              aria-label="Filter lokasi rawan"
              className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold text-[#173B67] bg-white"
            >
              <option value="all">Semua Lokasi / Ruas Jalan</option>
              {hotspots.map((h) => (
                <option key={h.id} value={h.corridor}>
                  {h.corridor} ({h.activeLiveCount} aktif)
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter status"
              className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold text-[#173B67] bg-white"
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

        {feedback && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#21865B] shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <BandarLampungMap
                mode="admin"
                adminPins={pins}
                onSelectPin={(ticket) => setSelectedTicket(ticket)}
              />
              <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#D98B16]" /> Menunggu / Proses
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#21865B]" /> Selesai
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#C43D3D]" /> Ditolak / Melewati SLA
                </span>
              </div>
            </div>

            {/* Hotspot Ranking List */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <h2 className="text-sm font-bold text-[#173B67] flex items-center gap-2">
                <Flame className="w-4 h-4 text-[#D98B16]" />
                Lokasi yang Sering Terjadi Pengaduan
              </h2>
              <div className="divide-y divide-slate-100 text-xs">
                {hotspots.slice(0, 6).map((h) => (
                  <div
                    key={h.id}
                    className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-bold text-[#173B67]">
                        {h.corridor} — Kec. {h.kecamatan}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Dominan: {h.dominantCategory} • {h.totalFrequency}x kejadian total
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-900 font-bold">
                        {h.pendingLiveCount} perlu tindak lanjut
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setCorridorFilter(corridorFilter === h.corridor ? "all" : h.corridor)
                        }
                        className="px-2.5 py-1 rounded-lg bg-[#EAF3FB] text-[#173B67] font-bold hover:bg-blue-100 cursor-pointer"
                      >
                        {corridorFilter === h.corridor ? "Reset" : "Fokus Lokasi"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <h2 className="text-sm font-bold text-[#173B67]">
              Detail &amp; Tindak Lanjut Titik Terpilih
            </h2>
            {active ? (
              <div className="space-y-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-base font-extrabold text-[#173B67]">
                    {active.ticket_number}
                  </span>
                  <StatusBadge status={active.status} />
                </div>
                <div className="font-semibold text-[#245A91]">{active.category_name}</div>
                <div className="text-slate-600">
                  Kec. {active.kecamatan} — {active.address}
                </div>
                <div className="font-mono text-[11px] bg-[#F4F6F8] px-2.5 py-1.5 rounded-lg">
                  Koordinat: {active.latitude}, {active.longitude}
                </div>
                <p className="text-slate-700 leading-relaxed bg-[#F4F6F8] p-3 rounded-xl border border-slate-200">
                  {active.description}
                </p>

                <form
                  onSubmit={handleQuickProcess}
                  className="pt-3 border-t border-slate-100 space-y-3"
                >
                  <div className="font-bold text-[#173B67]">
                    Proses Cepat dari Peta Dishub
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <select
                      value={quickStatus}
                      onChange={(e) => setQuickStatus(e.target.value as ComplaintStatus)}
                      className="px-2.5 py-2 rounded-xl border border-slate-300 bg-white font-semibold"
                    >
                      <option value="Verifikasi">Verifikasi</option>
                      <option value="Koordinasi">Koordinasi</option>
                      <option value="Disposisi">Disposisi</option>
                      <option value="Proses">Proses</option>
                      <option value="Tindak Lanjut">Tindak Lanjut</option>
                      <option value="Validasi">Validasi</option>
                    </select>
                    <select
                      value={quickTeamId}
                      onChange={(e) => setQuickTeamId(e.target.value)}
                      className="px-2.5 py-2 rounded-xl border border-slate-300 bg-white font-semibold"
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
                  <textarea
                    rows={2}
                    value={quickNote}
                    onChange={(e) => setQuickNote(e.target.value)}
                    placeholder="Tanggapan publik untuk warga (opsional)..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex-1 py-2.5 rounded-xl bg-[#173B67] hover:bg-[#245A91] text-white font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {saving ? "Memproses..." : "Simpan Tindak Lanjut"}
                    </button>
                    <Link
                      href="/admin"
                      className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-[#173B67] font-bold hover:bg-slate-50"
                    >
                      Detail Penuh
                    </Link>
                  </div>
                </form>
              </div>
            ) : (
              <p className="text-xs text-slate-500">Klik pin pada peta untuk melihat detail.</p>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
