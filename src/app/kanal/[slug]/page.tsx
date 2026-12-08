import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, FileCheck, ShieldAlert } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { KANAL_GUIDES } from "@/lib/constants";

export function generateStaticParams() {
  return KANAL_GUIDES.map((g) => ({ slug: g.slug }));
}

export default async function KanalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = KANAL_GUIDES.find((g) => g.slug === slug);
  if (!guide) return notFound();

  const others = KANAL_GUIDES.filter((g) => g.slug !== slug);

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-7">
        <div className="text-xs text-slate-500 flex items-center gap-2">
          <Link href="/" className="hover:text-[#173B67]">
            Beranda
          </Link>
          <span>/</span>
          <Link href="/kanal" className="hover:text-[#173B67]">
            Cakupan Layanan
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#173B67]">{guide.title}</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#EAF3FB] text-[#173B67]">
                  {guide.badge}
                </span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-[#D98B16] border border-amber-200">
                  {guide.slaTag}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B67]">
                Layanan Pengaduan {guide.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-3xl leading-relaxed">
                {guide.summary}
              </p>
            </div>

            <Link
              href={`/buat-pengaduan?category=${encodeURIComponent(guide.categoryId)}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#173B67] hover:bg-[#245A91] text-white font-bold text-sm shrink-0"
            >
              <span>{guide.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-[#F4F6F8] border border-slate-200 p-5 space-y-3">
              <h2 className="text-sm font-bold text-[#173B67] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#21865B]" />
                Contoh Kasus yang Dapat Dilaporkan
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {guide.examples.map((ex, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#245A91] mt-2 shrink-0" />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#F4F6F8] border border-slate-200 p-5 space-y-3">
              <h2 className="text-sm font-bold text-[#173B67] flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#245A91]" />
                Syarat Bukti Foto & Informasi
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {guide.evidenceRequirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#21865B] mt-2 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
              {guide.safetyOrPrivacyNote && (
                <div className="mt-3 rounded-lg bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950 flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#D98B16] shrink-0 mt-0.5" />
                  <span>{guide.safetyOrPrivacyNote}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-base font-bold text-[#173B67] mb-4">{guide.workflowTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {guide.workflowSteps.map((st) => (
                <div
                  key={st.stage}
                  className="rounded-xl border border-slate-200 bg-[#EAF3FB]/45 p-4"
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

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-sm font-bold text-[#173B67] mb-3">
            Lihat Layanan Pengaduan Lainnya
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/kanal/${o.slug}`}
                className="px-4 py-2 rounded-xl bg-[#F4F6F8] hover:bg-[#EAF3FB] border border-slate-200 text-xs sm:text-sm font-semibold text-[#173B67]"
              >
                {o.title}
              </Link>
            ))}
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}

