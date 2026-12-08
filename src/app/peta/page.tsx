import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { BandarLampungMap } from "@/components/BandarLampungMap";
import { computeAggregatedStats, readDb } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function PetaPage() {
  const db = readDb();
  const stats = computeAggregatedStats(db);

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#245A91] uppercase tracking-wider mb-1">
              <MapPin className="w-4 h-4" />
              Peta Persebaran Kota Bandar Lampung
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B67]">
              Peta Sebaran Pengaduan (20 Kecamatan)
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Menampilkan data teragregasi per kecamatan. Titik presisi, foto bukti mentah, dan
              identitas pelapor tidak pernah ditampilkan pada peta publik.
            </p>
          </div>
          <Link
            href="/statistik"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#173B67] text-white text-xs font-bold hover:bg-[#245A91]"
          >
            <span>Lihat Grafik Statistik Lengkap</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-emerald-900">
          <ShieldCheck className="w-5 h-5 text-[#21865B] shrink-0" />
          <span>
            <strong>Kebijakan Privasi Peta Publik:</strong> Sesuai UU PDP dan aturan privasi
            LAPORPARKIR BL, koordinat rumah atau identitas pelapor disamarkan secara otomatis.
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
            <BandarLampungMap mode="public" kecamatanStats={stats.kecamatanStats} />
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
            <h2 className="text-base font-bold text-[#173B67] mb-3">
              Agregasi 20 Kecamatan Bandar Lampung
            </h2>
            <div className="max-h-[420px] overflow-y-auto divide-y divide-slate-100 pr-1">
              {stats.kecamatanStats
                .slice()
                .sort((a, b) => b.count - a.count)
                .map((k) => (
                  <div key={k.name} className="py-2.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold text-[#173B67]">Kec. {k.name}</div>
                      <div className="text-xs text-slate-500">
                        {k.kelurahanCount} Kel. • {k.corridors}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-extrabold text-[#245A91]">{k.count}</div>
                      <div className="text-[10px] text-slate-500">laporan</div>
                    </div>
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

