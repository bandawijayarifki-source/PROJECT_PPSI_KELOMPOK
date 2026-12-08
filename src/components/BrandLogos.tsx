import React from "react";

export function DishubLogo({
  size = 38,
  darkBg = false,
  compact = false,
}: {
  size?: number;
  darkBg?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className="inline-flex items-center gap-2 shrink-0 whitespace-nowrap"
      aria-label="Logo Dinas Perhubungan Kota Bandar Lampung"
    >
      <div
        className={`shrink-0 flex items-center justify-center ${
          darkBg ? "bg-white rounded-lg p-1 shadow-2xs" : ""
        }`}
      >
        <img
          src="/logos/dishub.png"
          alt="Logo Dinas Perhubungan"
          style={{ width: size, height: size }}
          className="object-contain"
        />
      </div>
      <div className="leading-tight whitespace-nowrap">
        <div
          className={`${
            compact ? "text-[10px]" : "text-[11px]"
          } font-semibold uppercase tracking-wider ${
            darkBg ? "text-sky-200" : "text-[#245A91]"
          }`}
        >
          Dinas Perhubungan
        </div>
        <div
          className={`${compact ? "text-xs" : "text-xs sm:text-sm"} font-bold ${
            darkBg ? "text-white" : "text-[#173B67]"
          }`}
        >
          Kota Bandar Lampung
        </div>
      </div>
    </div>
  );
}

export function LaporParkirLogo({
  size = 38,
  darkBg = false,
  compact = false,
}: {
  size?: number;
  darkBg?: boolean;
  compact?: boolean;
}) {
  const heightPx = compact ? Math.max(28, size) : Math.max(40, size + 6);
  return (
    <div
      className="inline-flex items-center gap-2 shrink-0"
      aria-label="Logo Produk LAPORPARKIR BL"
    >
      <div
        className={`shrink-0 flex items-center justify-center ${
          darkBg ? "bg-white rounded-lg px-2 py-1 shadow-2xs" : ""
        }`}
      >
        <img
          src="/logos/laporparkir-bl.png"
          alt="LAPORPARKIR BL"
          style={{ height: heightPx, width: "auto" }}
          className="object-contain"
        />
      </div>
    </div>
  );
}

export function DualBrandLockup({
  darkBg = false,
  compact = false,
}: {
  darkBg?: boolean;
  compact?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 flex-nowrap shrink-0">
      <DishubLogo size={compact ? 28 : 38} darkBg={darkBg} compact={compact} />
      <span
        aria-hidden="true"
        className={`h-6 w-px shrink-0 ${darkBg ? "bg-white/25" : "bg-slate-300"}`}
      />
      <LaporParkirLogo size={compact ? 28 : 36} darkBg={darkBg} compact={compact} />
    </div>
  );
}

export function ServiceIllustration({ variant = "hero" }: { variant?: "hero" | "login" }) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#EAF3FB] via-white to-[#DCEBFA] border border-blue-100 p-4 sm:p-5 shadow-sm">
      <svg
        viewBox="0 0 560 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto rounded-xl"
        role="img"
        aria-label="Ilustrasi lingkungan pelayanan perhubungan dan parkir di Kota Bandar Lampung"
      >
        <rect width="560" height="360" rx="16" fill="#EAF3FB" />
        {/* Sky & Bandar Lampung skyline */}
        <circle cx="465" cy="68" r="34" fill="#F2C230" fillOpacity="0.28" />
        <circle cx="465" cy="68" r="20" fill="#F2C230" fillOpacity="0.55" />
        <rect x="42" y="130" width="68" height="125" rx="6" fill="#C7DCF0" />
        <rect x="122" y="96" width="84" height="159" rx="6" fill="#B2CFE9" />
        <rect x="355" y="114" width="76" height="141" rx="6" fill="#B2CFE9" />
        <rect x="442" y="142" width="72" height="113" rx="6" fill="#C7DCF0" />
        {/* Tugu Adipura silhouette */}
        <rect x="256" y="128" width="48" height="127" rx="4" fill="#173B67" fillOpacity="0.16" />
        <path d="M266 128L280 78L294 128H266Z" fill="#173B67" fillOpacity="0.25" />
        <circle cx="280" cy="74" r="10" fill="#F2C230" />

        {/* Road & Zebra Crossing */}
        <rect x="0" y="252" width="560" height="108" fill="#263445" />
        <rect x="0" y="246" width="560" height="8" fill="#94A3B8" />
        <line x1="20" y1="305" x2="540" y2="305" stroke="#F2C230" strokeWidth="4" strokeDasharray="24 18" />
        <rect x="190" y="256" width="16" height="40" rx="2" fill="#FFFFFF" fillOpacity="0.8" />
        <rect x="218" y="256" width="16" height="40" rx="2" fill="#FFFFFF" fillOpacity="0.8" />
        <rect x="246" y="256" width="16" height="40" rx="2" fill="#FFFFFF" fillOpacity="0.8" />

        {/* Traffic Light (APILL) */}
        <rect x="492" y="138" width="8" height="110" fill="#173B67" />
        <rect x="478" y="100" width="36" height="72" rx="8" fill="#173B67" />
        <circle cx="496" cy="116" r="6" fill="#C43D3D" />
        <circle cx="496" cy="136" r="6" fill="#F2C230" />
        <circle cx="496" cy="156" r="6" fill="#21865B" />

        {/* No Parking Sign */}
        <rect x="74" y="168" width="6" height="80" fill="#475569" />
        <circle cx="77" cy="156" r="22" fill="#FFFFFF" stroke="#C43D3D" strokeWidth="5" />
        <text x="69" y="164" fontFamily="Arial, sans-serif" fontSize="22" fontWeight="bold" fill="#173B67">P</text>
        <line x1="63" y1="142" x2="91" y2="170" stroke="#C43D3D" strokeWidth="4.5" />

        {/* Dishub Patrol Vehicle */}
        <rect x="310" y="264" width="136" height="46" rx="10" fill="#FFFFFF" stroke="#173B67" strokeWidth="2.5" />
        <path d="M328 264L344 240H408L428 264H328Z" fill="#245A91" />
        <rect x="352" y="245" width="22" height="14" rx="2" fill="#EAF3FB" />
        <rect x="380" y="245" width="22" height="14" rx="2" fill="#EAF3FB" />
        <rect x="368" y="232" width="22" height="8" rx="4" fill="#F2C230" />
        <rect x="312" y="282" width="132" height="10" fill="#173B67" />
        <text x="342" y="290" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="bold" fill="#F2C230">DISHUB BANDAR LAMPUNG</text>
        <circle cx="342" cy="312" r="13" fill="#1E293B" />
        <circle cx="342" cy="312" r="6" fill="#CBD5E1" />
        <circle cx="414" cy="312" r="13" fill="#1E293B" />
        <circle cx="414" cy="312" r="6" fill="#CBD5E1" />

        {/* Citizen Mobile UI Floating Card */}
        <rect x="130" y="72" width="164" height="156" rx="14" fill="#FFFFFF" stroke="#245A91" strokeWidth="2" />
        <rect x="142" y="86" width="140" height="24" rx="6" fill="#173B67" />
        <text x="152" y="102" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#FFFFFF">LAPORPARKIR BL</text>
        <rect x="142" y="120" width="140" height="44" rx="8" fill="#EAF3FB" />
        <circle cx="164" cy="142" r="11" fill="#245A91" />
        <path d="M164 136V145M164 148H164.01" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="182" y="131" width="88" height="8" rx="4" fill="#173B67" />
        <rect x="182" y="145" width="66" height="6" rx="3" fill="#64748B" />
        <rect x="142" y="176" width="84" height="10" rx="5" fill="#CBD5E1" />
        <rect x="142" y="194" width="140" height="22" rx="6" fill="#F2C230" />
        <text x="164" y="209" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#173B67">
          {variant === "login" ? "MASUK & VERIFIKASI" : "KIRIM PENGADUAN"}
        </text>
      </svg>
      <p className="mt-2.5 text-[11px] text-slate-500 text-center">
        Aset sementara: ilustrasi lingkungan pelayanan perhubungan (bukan foto resmi kantor Dishub Bandar Lampung).
      </p>
    </div>
  );
}

