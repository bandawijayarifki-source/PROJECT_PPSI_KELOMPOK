"use client";

import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Compass, Layers, MapPin, ShieldCheck } from "lucide-react";
import { BANDAR_LAMPUNG_KECAMATAN } from "@/lib/constants";
import { ComplaintStatus } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";

export interface KecamatanStatItem {
  name: string;
  shortName: string;
  kelurahanCount: number;
  lat: number;
  lng: number;
  svgX: number;
  svgY: number;
  corridors: string;
  count: number;
  dominantCategory: string;
}

export interface AdminMapPin {
  ticket_number: string;
  category_name: string;
  kecamatan: string;
  address: string;
  status: ComplaintStatus;
  latitude: number;
  longitude: number;
  is_overdue?: boolean;
}

export interface BandarLampungMapProps {
  mode: "public" | "admin" | "picker";
  kecamatanStats?: KecamatanStatItem[];
  adminPins?: AdminMapPin[];
  onSelectPin?: (ticketNumber: string) => void;
  pickedLat?: number;
  pickedLng?: number;
  onPickCoordinate?: (lat: number, lng: number, nearestKecamatan: string) => void;
}

function makePinIcon(color: string, label?: string, size = 34): L.DivIcon {
  const html = `
    <div style="position:relative;width:${size}px;height:${size + 8}px;display:flex;align-items:center;justify-content:center;">
      <svg width="${size}" height="${size + 8}" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 3px 5px rgba(0,0,0,0.35));">
        <path d="M18 1C8.6 1 1 8.6 1 18C1 30.2 16.3 42.3 17.4 43.1C17.8 43.4 18.2 43.4 18.6 43.1C19.7 42.3 35 30.2 35 18C35 8.6 27.4 1 18 1Z" fill="${color}" stroke="#FFFFFF" stroke-width="2.2"/>
        <circle cx="18" cy="17.5" r="6.5" fill="#FFFFFF"/>
        ${label ? `<text x="18" y="20.5" text-anchor="middle" font-family="Arial,sans-serif" font-size="9" font-weight="bold" fill="${color}">${label}</text>` : ""}
      </svg>
    </div>
  `;
  return L.divIcon({
    html,
    className: "lpb-google-pin",
    iconSize: [size, size + 8],
    iconAnchor: [size / 2, size + 6],
    popupAnchor: [0, -(size + 2)],
  });
}

function makeClusterBadgeIcon(count: number, bgColor: string, diameter: number): L.DivIcon {
  return L.divIcon({
    html: `<div style="width:${diameter}px;height:${diameter}px;border-radius:9999px;background:${bgColor};border:2.5px solid #FFFFFF;color:#FFFFFF;font-weight:800;font-size:${diameter >= 38 ? 12 : 11}px;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 8px rgba(23,59,103,0.38);">${count}</div>`,
    className: "lpb-cluster-badge",
    iconSize: [diameter, diameter],
    iconAnchor: [diameter / 2, diameter / 2],
  });
}

function findNearestKecamatan(lat: number, lng: number): string {
  let nearest = BANDAR_LAMPUNG_KECAMATAN[0];
  let bestDist = Number.POSITIVE_INFINITY;
  for (const k of BANDAR_LAMPUNG_KECAMATAN) {
    const d = Math.hypot(k.lat - lat, k.lng - lng);
    if (d < bestDist) {
      bestDist = d;
      nearest = k;
    }
  }
  return nearest.name;
}

export default function GoogleMapsCanvas({
  mode,
  kecamatanStats = [],
  adminPins = [],
  onSelectPin,
  pickedLat = -5.4201,
  pickedLng = 105.258,
  onPickCoordinate,
}: BandarLampungMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const pickerMarkerRef = useRef<L.Marker | null>(null);

  const [mapStyle, setMapStyle] = useState<"roadmap" | "hybrid">("roadmap");
  const [selectedKec, setSelectedKec] = useState<KecamatanStatItem | null>(null);
  const [selectedPin, setSelectedPin] = useState<AdminMapPin | null>(null);

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const initialCenter: [number, number] =
      mode === "picker" ? [pickedLat, pickedLng] : [-5.412, 105.262];
    const initialZoom = mode === "picker" ? 15 : 12;

    const map = L.map(containerRef.current, {
      center: initialCenter,
      zoom: initialZoom,
      zoomControl: false,
      attributionControl: true,
    });

    L.control.zoom({ position: "bottomright" }).addTo(map);

    const tile = L.tileLayer("https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", {
      subdomains: ["0", "1", "2", "3"],
      maxZoom: 20,
      attribution: "Peta Kota Bandar Lampung • Google Maps Style",
    }).addTo(map);

    const group = L.layerGroup().addTo(map);

    mapRef.current = map;
    tileLayerRef.current = tile;
    layerGroupRef.current = group;

    return () => {
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      layerGroupRef.current = null;
      pickerMarkerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switch between Google Maps Roadmap ("Peta") and Hybrid Satellite ("Satelit")
  useEffect(() => {
    if (!mapRef.current || !tileLayerRef.current) return;
    const lyrs = mapStyle === "hybrid" ? "y" : "m";
    tileLayerRef.current.setUrl(`https://mt{s}.google.com/vt/lyrs=${lyrs}&x={x}&y={y}&z={z}`);
  }, [mapStyle]);

  // Render markers/clusters based on mode & data
  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();
    pickerMarkerRef.current = null;

    if (mode === "public") {
      for (const kec of kecamatanStats) {
        const isHigh = kec.count > 180;
        const isMed = kec.count >= 40 && kec.count <= 180;
        const color = isHigh ? "#173B67" : isMed ? "#245A91" : "#3B82F6";
        const diameter = isHigh ? 40 : isMed ? 34 : 28;
        const radiusMeters = isHigh ? 1300 : isMed ? 950 : 650;

        const circle = L.circle([kec.lat, kec.lng], {
          color,
          fillColor: color,
          fillOpacity: 0.22,
          weight: 2,
          radius: radiusMeters,
        }).addTo(group);

        const badge = L.marker([kec.lat, kec.lng], {
          icon: makeClusterBadgeIcon(kec.count, color, diameter),
        }).addTo(group);

        const popupHtml = `
          <div style="font-family:sans-serif;min-width:190px;">
            <div style="font-weight:800;color:#173B67;font-size:13px;">Kec. ${kec.name}</div>
            <div style="color:#64748B;font-size:11px;margin-top:2px;">${kec.corridors}</div>
            <div style="margin-top:6px;font-size:12px;">
              <strong>${kec.count}</strong> laporan • Dominan: <strong>${kec.dominantCategory}</strong>
            </div>
          </div>
        `;
        circle.bindPopup(popupHtml);
        badge.bindPopup(popupHtml);

        const onClick = () => setSelectedKec(kec);
        circle.on("click", onClick);
        badge.on("click", onClick);
      }
    } else if (mode === "admin") {
      for (const pin of adminPins) {
        const color =
          pin.status === "Selesai"
            ? "#21865B"
            : pin.status === "Ditolak" || pin.is_overdue
              ? "#C43D3D"
              : "#D98B16";

        const marker = L.marker([pin.latitude, pin.longitude], {
          icon: makePinIcon(color),
        }).addTo(group);

        marker.bindPopup(`
          <div style="font-family:sans-serif;min-width:210px;">
            <div style="font-weight:800;color:#173B67;font-size:13px;">${pin.ticket_number}</div>
            <div style="font-weight:600;color:#245A91;font-size:11px;margin-top:2px;">${pin.category_name}</div>
            <div style="color:#475569;font-size:11px;margin-top:4px;">Kec. ${pin.kecamatan} — ${pin.address}</div>
            <div style="margin-top:6px;display:inline-block;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;background:#EAF3FB;color:#173B67;">
              Status: ${pin.status}
            </div>
          </div>
        `);

        marker.on("click", () => {
          setSelectedPin(pin);
          onSelectPin?.(pin.ticket_number);
        });
      }
    } else if (mode === "picker") {
      const marker = L.marker([pickedLat, pickedLng], {
        icon: makePinIcon("#EA4335", undefined, 38),
        draggable: true,
      }).addTo(group);

      marker.bindPopup(
        `<div style="font-family:sans-serif;font-size:12px;"><strong>Titik Lokasi Kejadian</strong><br/>Geser pin atau klik peta untuk menyesuaikan.</div>`
      );

      marker.on("dragend", () => {
        const pos = marker.getLatLng();
        const lat = Number(pos.lat.toFixed(4));
        const lng = Number(pos.lng.toFixed(4));
        onPickCoordinate?.(lat, lng, findNearestKecamatan(lat, lng));
      });

      pickerMarkerRef.current = marker;
    }
  }, [mode, kecamatanStats, adminPins, onSelectPin, pickedLat, pickedLng, onPickCoordinate]);

  // Map click listener for picker mode
  useEffect(() => {
    const map = mapRef.current;
    if (!map || mode !== "picker") return;

    const handleClick = (e: L.LeafletMouseEvent) => {
      const lat = Number(e.latlng.lat.toFixed(4));
      const lng = Number(e.latlng.lng.toFixed(4));
      if (pickerMarkerRef.current) {
        pickerMarkerRef.current.setLatLng([lat, lng]);
      }
      onPickCoordinate?.(lat, lng, findNearestKecamatan(lat, lng));
    };

    map.on("click", handleClick);
    return () => {
      map.off("click", handleClick);
    };
  }, [mode, onPickCoordinate]);

  // Pan picker map smoothly when props change from landmark/GPS/dropdown
  useEffect(() => {
    const map = mapRef.current;
    if (!map || mode !== "picker") return;
    map.setView([pickedLat, pickedLng], Math.max(map.getZoom(), 14), { animate: true });
    if (pickerMarkerRef.current) {
      pickerMarkerRef.current.setLatLng([pickedLat, pickedLng]);
    }
  }, [mode, pickedLat, pickedLng]);

  const handleResetCenter = () => {
    if (!mapRef.current) return;
    if (mode === "picker") {
      mapRef.current.setView([pickedLat, pickedLng], 15, { animate: true });
    } else {
      mapRef.current.setView([-5.412, 105.262], 12, { animate: true });
    }
  };

  return (
    <div className="space-y-3">
      <div className="relative rounded-xl border border-slate-300 bg-slate-100 overflow-hidden shadow-xs">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-slate-200 bg-white text-xs">
          <span className="font-semibold text-[#173B67] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#EA4335]" />
            {mode === "public"
              ? "Peta Sebaran Bandar Lampung — Tampilan Peta Interaktif"
              : mode === "admin"
                ? "Peta Lokasi Pengaduan Bandar Lampung (Khusus Super Admin)"
                : "Klik atau Geser Pin Merah pada Peta Jalan Bandar Lampung"}
          </span>
          {mode === "public" && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-[#21865B] border border-emerald-200 font-semibold">
              <ShieldCheck className="w-3 h-3" />
              Privasi Terjaga (Agregasi Kecamatan)
            </span>
          )}
        </div>

        {/* Map Canvas */}
        <div className="relative w-full h-[340px] sm:h-[390px]">
          <div ref={containerRef} className="w-full h-full z-0" />

          {/* Google Maps style Peta | Satelit Switcher */}
          <div className="absolute top-3 left-3 z-[400] inline-flex rounded-lg bg-white shadow-md border border-slate-200 overflow-hidden text-xs font-bold">
            <button
              type="button"
              onClick={() => setMapStyle("roadmap")}
              className={`px-3 py-1.5 flex items-center gap-1 cursor-pointer transition-colors ${
                mapStyle === "roadmap"
                  ? "bg-[#173B67] text-white"
                  : "bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Peta</span>
            </button>
            <button
              type="button"
              onClick={() => setMapStyle("hybrid")}
              className={`px-3 py-1.5 cursor-pointer transition-colors border-l border-slate-200 ${
                mapStyle === "hybrid"
                  ? "bg-[#173B67] text-white"
                  : "bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              Satelit
            </button>
          </div>

          {/* Recenter Button */}
          <button
            type="button"
            onClick={handleResetCenter}
            title="Fokus Tengah Bandar Lampung"
            className="absolute top-3 right-3 z-[400] px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-50 shadow-md border border-slate-200 text-[#173B67] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-[#245A91]" />
            <span className="hidden sm:inline">Bandar Lampung</span>
          </button>
        </div>

        {/* Info Footer Strip */}
        {mode === "public" && selectedKec && (
          <div className="px-4 py-2.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div>
              <span className="font-bold text-[#173B67]">Kec. {selectedKec.name}</span>{" "}
              <span className="text-slate-500">• {selectedKec.corridors}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-slate-600">
                Dominan: <strong>{selectedKec.dominantCategory}</strong>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#173B67] text-white font-bold">
                {selectedKec.count} laporan
              </span>
            </div>
          </div>
        )}

        {mode === "admin" && selectedPin && (
          <div className="px-4 py-2.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div>
              <span className="font-bold text-[#173B67]">{selectedPin.ticket_number}</span>{" "}
              <span className="text-slate-600">• {selectedPin.address}</span>
            </div>
            <StatusBadge status={selectedPin.status} />
          </div>
        )}
      </div>

      {mode === "public" && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#173B67] inline-block" />
              Kepadatan Tinggi (&gt;180)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#245A91] inline-block" />
              Kepadatan Sedang (40–180)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#3B82F6] inline-block" />
              Rendah (&lt;40)
            </span>
          </div>
          <span className="font-medium text-slate-500">
            Kota Bandar Lampung • 20 Kecamatan
          </span>
        </div>
      )}
    </div>
  );
}

