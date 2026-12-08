"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";

export function FormalSuratPrintActions({
  backHref,
  backLabel,
  ticketNumber,
}: {
  backHref: string;
  backLabel: string;
  ticketNumber: string;
}) {
  return (
    <div className="max-w-[210mm] mx-auto mb-5 flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl px-5 py-3.5 shadow-xs no-print">
      <div className="flex items-center gap-3">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-[#173B67] hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{backLabel}</span>
        </Link>
        <span className="text-xs text-slate-600 hidden sm:inline">
          Pratinjau Surat Resmi A4 — Kasus <strong>{ticketNumber}</strong>
        </span>
      </div>

      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#173B67] hover:bg-[#245A91] text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
      >
        <Printer className="w-4 h-4" />
        <span>Cetak / Simpan Format PDF</span>
      </button>
    </div>
  );
}

