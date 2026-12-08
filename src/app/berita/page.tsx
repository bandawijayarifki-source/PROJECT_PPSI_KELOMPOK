import React from "react";
import Link from "next/link";
import { CalendarDays, Megaphone } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { readDb } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function BeritaPage() {
  const db = readDb();
  const announcements = db.contents.filter(
    (c) => c.type === "pengumuman" && c.status === "published"
  );

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#245A91] uppercase tracking-wider mb-1">
            <Megaphone className="w-4 h-4" />
            Informasi & Pengumuman Resmi
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B67]">
            Berita & Pengumuman Dishub Bandar Lampung
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Pembaruan informasi penertiban parkir, pemeliharaan APILL, dan kebijakan layanan publik.
          </p>
        </div>

        <div className="space-y-4">
          {announcements.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="px-2.5 py-0.5 rounded-full bg-[#EAF3FB] text-[#173B67] font-bold">
                  {item.meta || "Pengumuman Dishub"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="w-3.5 h-3.5" />
                  {new Date(item.published_at).toLocaleDateString("id-ID", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
              <h2 className="text-lg font-bold text-[#173B67]">{item.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
            </article>
          ))}
        </div>

        <div className="pt-2">
          <Link href="/" className="text-sm font-bold text-[#245A91] hover:underline">
            ← Kembali ke Beranda
          </Link>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}

