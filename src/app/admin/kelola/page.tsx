"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Plus, Users, Wrench } from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { Category, FieldTeam, PublicContent, Region } from "@/lib/types";

export default function AdminKelolaPage() {
  const [teams, setTeams] = useState<FieldTeam[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [regions, setRegions] = useState<Region[]>([]);
  const [contents, setContents] = useState<PublicContent[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Quick Add states
  const [showTeamForm, setShowTeamForm] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [teamArea, setTeamArea] = useState("");
  const [teamContact, setTeamContact] = useState("");

  const [showCatForm, setShowCatForm] = useState(false);
  const [catName, setCatName] = useState("");

  const [showContentForm, setShowContentForm] = useState(false);
  const [cntType, setCntType] = useState<"pengumuman" | "faq" | "kanal">("pengumuman");
  const [cntTitle, setCntTitle] = useState("");
  const [cntBody, setCntBody] = useState("");

  const loadMaster = async () => {
    const res = await fetch("/api/admin/master");
    if (!res.ok) return;
    const data = await res.json();
    setTeams(data.field_teams || []);
    setCategories(data.categories || []);
    setRegions(data.regions || []);
    setContents(data.contents || []);
  };

  useEffect(() => {
    loadMaster();
  }, []);

  const handleAddTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/master", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "field_team",
        payload: { name: teamName, area: teamArea, contact: teamContact },
      }),
    });
    if (res.ok) {
      setTeamName("");
      setTeamArea("");
      setTeamContact("");
      setShowTeamForm(false);
      setFeedback("Tim lapangan baru berhasil ditambahkan dan dicatat di Audit Log.");
      await loadMaster();
    }
  };

  const toggleTeamStatus = async (team: FieldTeam) => {
    await fetch("/api/admin/master", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "field_team",
        id: team.id,
        updates: { active: !team.active },
      }),
    });
    setFeedback(`Status tim "${team.name}" diperbarui.`);
    await loadMaster();
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/master", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "category",
        payload: { name: catName },
      }),
    });
    if (res.ok) {
      setCatName("");
      setShowCatForm(false);
      setFeedback("Kategori pengaduan baru ditambahkan.");
      await loadMaster();
    }
  };

  const toggleCategory = async (cat: Category) => {
    await fetch("/api/admin/master", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "category",
        id: cat.id,
        updates: { active: !cat.active },
      }),
    });
    await loadMaster();
  };

  const handleAddContent = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/master", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "content",
        payload: { type: cntType, title: cntTitle, body: cntBody },
      }),
    });
    if (res.ok) {
      setCntTitle("");
      setCntBody("");
      setShowContentForm(false);
      setFeedback("Konten publik baru dipublikasikan dan tampil di portal masyarakat.");
      await loadMaster();
    }
  };

  const toggleContentStatus = async (item: PublicContent) => {
    await fetch("/api/admin/master", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "content",
        id: item.id,
        updates: { status: item.status === "published" ? "draft" : "published" },
      }),
    });
    await loadMaster();
  };

  return (
    <AdminShell
      title="Manajemen Tim Lapangan, Kategori, Wilayah & Konten"
      subtitle="Data referensi operasional Dishub Bandar Lampung (tim lapangan tanpa akun login)."
    >
      <div className="space-y-6">
        {feedback && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#21865B]" />
            <span>{feedback}</span>
          </div>
        )}

        {/* 1. Data Referensi Tim Lapangan */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#173B67] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#245A91]" />
                Data Referensi Tim Lapangan (Tanpa Akun Login)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Digunakan Super Admin untuk pencatatan disposisi dan penugasan lapangan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowTeamForm(!showTeamForm)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#173B67] hover:bg-[#245A91] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Tim Lapangan</span>
            </button>
          </div>

          {showTeamForm && (
            <form
              onSubmit={handleAddTeam}
              className="rounded-xl bg-[#EAF3FB]/70 border border-blue-200 p-4 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
            >
              <div>
                <label className="block text-[11px] font-bold text-[#173B67] mb-1">Nama Tim *</label>
                <input
                  type="text"
                  required
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Tim Patroli Selatan"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#173B67] mb-1">Wilayah Kerja *</label>
                <input
                  type="text"
                  required
                  value={teamArea}
                  onChange={(e) => setTeamArea(e.target.value)}
                  placeholder="Teluk Betung & Panjang"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#173B67] mb-1">Kontak Koordinator *</label>
                <input
                  type="text"
                  required
                  value={teamContact}
                  onChange={(e) => setTeamContact(e.target.value)}
                  placeholder="0812-7100-5505"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#21865B] text-white text-xs font-bold cursor-pointer"
              >
                Simpan Tim
              </button>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#F4F6F8] text-slate-600 uppercase">
                <tr>
                  <th className="px-4 py-3">Nama Tim</th>
                  <th className="px-4 py-3">Wilayah Kerja</th>
                  <th className="px-4 py-3">Kontak Koordinator</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {teams.map((t) => (
                  <tr key={t.id}>
                    <td className="px-4 py-3 font-bold text-[#173B67]">{t.name}</td>
                    <td className="px-4 py-3 text-slate-600">{t.area}</td>
                    <td className="px-4 py-3 font-mono text-slate-700">{t.contact}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-bold ${
                          t.active
                            ? "bg-emerald-50 text-[#21865B]"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {t.active ? "Aktif" : "Nonaktif"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => toggleTeamStatus(t)}
                        className="px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 font-semibold text-[#173B67] cursor-pointer"
                      >
                        {t.active ? "Nonaktifkan" : "Aktifkan"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. Kategori & Wilayah */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#173B67] flex items-center gap-2">
                <Wrench className="w-4 h-4 text-[#245A91]" />
                Kategori Pengaduan
              </h2>
              <button
                type="button"
                onClick={() => setShowCatForm(!showCatForm)}
                className="text-xs font-bold text-[#245A91] hover:underline cursor-pointer"
              >
                + Tambah Kategori
              </button>
            </div>

            {showCatForm && (
              <form onSubmit={handleAddCategory} className="flex gap-2">
                <input
                  type="text"
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="Nama kategori baru..."
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-xs"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#173B67] text-white text-xs font-bold cursor-pointer"
                >
                  Simpan
                </button>
              </form>
            )}

            <div className="divide-y divide-slate-100 text-xs">
              {categories.map((c) => (
                <div key={c.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-[#173B67]">{c.name}</div>
                    <div className="text-[11px] text-slate-500">Target SLA: {c.sla_hours} jam</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCategory(c)}
                    className={`px-2.5 py-1 rounded-full font-bold cursor-pointer ${
                      c.active
                        ? "bg-emerald-50 text-[#21865B]"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {c.active ? "Aktif" : "Nonaktif"}
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#173B67]">
                Wilayah Administrasi ({regions.length} Kecamatan)
              </h2>
            </div>
            <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 text-xs pr-1">
              {regions.map((r) => (
                <div key={r.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-[#173B67]">Kec. {r.kecamatan}</div>
                    <div className="text-[11px] text-slate-500">{r.sample_corridors}</div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EAF3FB] text-[#245A91] font-bold shrink-0">
                    {r.kelurahan_count} Kelurahan
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 3. Manajemen Konten Publik */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#173B67]">Manajemen Konten Publik</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Kelola berita, pengumuman, FAQ, informasi layanan, dan kanal pengaduan resmi.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowContentForm(!showContentForm)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#173B67] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Buat Konten Baru</span>
            </button>
          </div>

          {showContentForm && (
            <form
              onSubmit={handleAddContent}
              className="rounded-xl bg-[#EAF3FB]/70 border border-blue-200 p-4 space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select
                  value={cntType}
                  onChange={(e) =>
                    setCntType(e.target.value as "pengumuman" | "faq" | "kanal")
                  }
                  className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold"
                >
                  <option value="pengumuman">Pengumuman / Berita</option>
                  <option value="faq">FAQ</option>
                  <option value="kanal">Kanal Pengaduan</option>
                </select>
                <input
                  type="text"
                  required
                  value={cntTitle}
                  onChange={(e) => setCntTitle(e.target.value)}
                  placeholder="Judul konten / pertanyaan FAQ..."
                  className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
                />
              </div>
              <textarea
                rows={3}
                required
                value={cntBody}
                onChange={(e) => setCntBody(e.target.value)}
                placeholder="Isi ringkas konten publik..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#21865B] text-white text-xs font-bold cursor-pointer"
              >
                Publikasikan Konten
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {contents.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-[#F4F6F8]/60 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#EAF3FB] text-[#245A91]">
                      {item.type}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleContentStatus(item)}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full cursor-pointer ${
                        item.status === "published"
                          ? "bg-emerald-50 text-[#21865B]"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {item.status === "published" ? "Dipublikasikan" : "Draf"}
                    </button>
                  </div>
                  <div className="text-xs font-bold text-[#173B67]">{item.title}</div>
                  <p className="text-[11px] text-slate-600 mt-1 line-clamp-3">{item.body}</p>
                </div>
                <div className="text-[10px] text-slate-500">
                  {new Date(item.published_at).toLocaleDateString("id-ID", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AdminShell>
  );
}

