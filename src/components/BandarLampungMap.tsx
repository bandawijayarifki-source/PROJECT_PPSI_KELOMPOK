"use client";

import dynamic from "next/dynamic";
import type {
  AdminMapPin,
  BandarLampungMapProps,
  KecamatanStatItem,
} from "./GoogleMapsCanvas";

export type { AdminMapPin, BandarLampungMapProps, KecamatanStatItem };

const DynamicGoogleMapsCanvas = dynamic(() => import("./GoogleMapsCanvas"), {
  ssr: false,
  loading: () => (
    <div className="rounded-xl border border-slate-200 bg-[#EAF3FB]/60 h-[380px] flex items-center justify-center text-xs font-semibold text-[#173B67]">
      Memuat peta interaktif Bandar Lampung...
    </div>
  ),
});

export function BandarLampungMap(props: BandarLampungMapProps) {
  return <DynamicGoogleMapsCanvas {...props} />;
}
