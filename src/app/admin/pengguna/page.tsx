"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, ShieldAlert, Users } from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { CitizenUser, HelpTicket } from "@/lib/types";

interface AdminCitizenRow extends CitizenUser {
  complaint_count: number;
}

export default function AdminPenggunaPage() {
  const [users, setUsers] = useState<AdminCitizenRow[]>([]);
  const [helpTickets, setHelpTickets] = useState<HelpTicket[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadUsers = async () => {
    const res = await fetch("/api/admin/master");
    if (!res.ok) return;
    const data = await res.json();
    setUsers(data.users || []);
    setHelpTickets(data.help_tickets || []);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const toggleSuspend = async (u: AdminCitizenRow) => {
    const nextStatus = u.status_verifikasi === "suspended" ? "verified" : "suspended";
    const res = await fetch("/api/admin/master", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "user",
        id: u.id,
        updates: { status_verifikasi: nextStatus },
      }),
    });
    if (res.ok) {
      setFeedback(`Status akun "${u.nama || u.no_hp}" diubah menjadi ${nextStatus}.`);
      await loadUsers();
    }
  };

  return (
    <AdminShell
      title="Data Masyarakat & Penanganan Penyalahgunaan"
      subtitle="Pengelolaan akun pelapor terverifikasi dan pesan pusat bantuan warga."
    >
      <div className="space-y-6">
        {feedback && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#21865B]" />
            <span>{feedback}</span>
          </div>
        )}

        <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-200">
            <h2 className="text-base font-bold text-[#173B67] flex items-center gap-2">
              <Users className="w-4 h-4 text-[#245A91]" />
              Akun Masyarakat Terdaftar ({users.length})
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#F4F6F8] text-slate-600 uppercase">
                <tr>
                  <th className="px-4 py-3">Nama Pelapor</th>
                  <th className="px-4 py-3">No. HP / Metode</th>
                  <th className="px-4 py-3">Domisili</th>
                  <th className="px-4 py-3">Jumlah Laporan</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Moderasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="px-4 py-3 font-bold text-[#173B67]">
                      {u.nama || "(Belum dilengkapi)"}
                    </td>
                    <td className="px-4 py-3">
                      <div>{u.no_hp || u.email}</div>
                      <span className="text-[10px] uppercase text-slate-500">
                        {u.identity_provider}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      Kec. {u.kecamatan || "-"} — {u.alamat || "-"}
                    </td>
                    <td className="px-4 py-3 font-bold text-[#245A91]">{u.complaint_count}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-bold ${
                          u.status_verifikasi === "verified"
                            ? "bg-emerald-50 text-[#21865B]"
                            : u.status_verifikasi === "suspended"
                              ? "bg-red-50 text-[#C43D3D]"
                              : "bg-amber-50 text-[#D98B16]"
                        }`}
                      >
                        {u.status_verifikasi}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => toggleSuspend(u)}
                        className={`px-3 py-1 rounded-lg font-bold cursor-pointer ${
                          u.status_verifikasi === "suspended"
                            ? "bg-emerald-50 text-[#21865B] hover:bg-emerald-100"
                            : "bg-red-50 text-[#C43D3D] hover:bg-red-100"
                        }`}
                      >
                        {u.status_verifikasi === "suspended" ? "Aktifkan" : "Tangguhkan"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-3">
          <h2 className="text-base font-bold text-[#173B67] flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#D98B16]" />
            Pesan Masuk Pusat Bantuan ({helpTickets.length})
          </h2>
          {helpTickets.length === 0 ? (
            <p className="text-xs text-slate-500">
              Belum ada pesan bantuan masuk dari halaman Pusat Bantuan &amp; Email.
            </p>
          ) : (
            <div className="space-y-2.5">
              {helpTickets.map((h) => (
                <div key={h.id} className="rounded-xl bg-[#F4F6F8] border border-slate-200 p-3.5 text-xs">
                  <div className="flex items-center justify-between font-bold text-[#173B67]">
                    <span>
                      {h.reference_code} — {h.name} ({h.contact})
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#EAF3FB] text-[#245A91]">
                      {h.topic}
                    </span>
                  </div>
                  <p className="text-slate-600 mt-1">{h.message}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </AdminShell>
  );
}

