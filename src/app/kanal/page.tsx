"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bus,
  CheckCircle2,
  Construction,
  FileCheck,
  ParkingSquare,
  ShieldAlert,
  Signpost,
  Ticket,
  TrafficCone,
} from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { KANAL_GUIDES } from "@/lib/constants";

function getKanalIcon(iconName: string) {
  switch (iconName) {
    case "parking":
      return ParkingSquare;
    case "ticket":
      return Ticket;
    case "signpost":
      return Signpost;
    case "traffic":
      return TrafficCone;
    case "bus":
      return Bus;
    default:
      return Construction;
  }
}

export default function KanalPage() {
  const [activeSlug, setActiveSlug] = useState(KANAL_GUIDES[0].slug);
  const current = KANAL_GUIDES.find((k) => k.slug === activeSlug) ?? KANAL_GUIDES[0];
  const Icon = getKanalIcon(current.iconName);

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        <div className="text-xs text-slate-500 flex items-center gap-2">
          <Link href="/" className="hover:text-[#173B67]">
            Beranda
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#173B67]">Cakupan Layanan Pengaduan</span>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B67]">
            Kanal & Panduan Pengaduan Layanan Dishub
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-3xl">
            Pilih salah satu tab kategori di bawah ini untuk melihat cakupan masalah, syarat bukti
            foto, dasar ketentuan, serta alur penanganan sebelum Anda membuat laporan.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {KANAL_GUIDES.map((g) => {
            const active = g.slug === activeSlug;
            return (
              <button
                key={g.slug}
                type="button"
                onClick={() => setActiveSlug(g.slug)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#173B67] text-white shadow-xs"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-[#EAF3FB]"
                }`}
              >
                {g.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Active Guide Panel */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-7">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#EAF3FB] text-[#245A91] flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#EAF3FB] text-[#173B67]">
                    {current.badge}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-[#D98B16] border border-amber-200">
                    {current.slaTag}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#173B67]">
                  {current.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                  {current.summary}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                href={`/kanal/${current.slug}`}
                className="px-4 py-2.5 rounded-xl border border-[#245A91] text-[#245A91] text-sm font-bold hover:bg-[#EAF3FB]"
              >
                Halaman Detail
              </Link>
              <Link
                href={`/buat-pengaduan?category=${encodeURIComponent(current.categoryId)}`}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#173B67] hover:bg-[#245A91] text-white text-sm font-bold"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-[#F4F6F8] border border-slate-200 p-5 space-y-3">
              <h3 className="text-sm font-bold text-[#173B67] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#21865B]" />
                Contoh Kasus yang Dapat Dilaporkan
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {current.examples.map((ex, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#245A91] mt-2 shrink-0" />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#F4F6F8] border border-slate-200 p-5 space-y-3">
              <h3 className="text-sm font-bold text-[#173B67] flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#245A91]" />
                Syarat Bukti Foto & Informasi
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {current.evidenceRequirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#21865B] mt-2 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
              {current.safetyOrPrivacyNote && (
                <div className="mt-3 rounded-lg bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950 flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#D98B16] shrink-0 mt-0.5" />
                  <span>{current.safetyOrPrivacyNote}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-base font-bold text-[#173B67] mb-4">{current.workflowTitle}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {current.workflowSteps.map((st) => (
                <div
                  key={st.stage}
                  className="rounded-xl border border-slate-200 bg-[#EAF3FB]/40 p-4"
                >
                  <div className="text-[11px] font-extrabold text-[#245A91] uppercase">
                    {st.stage}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#173B67]">{st.title}</div>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{st.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}

