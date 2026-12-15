"use client";
import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

export interface MapShape { type: "line" | "polygon" | "point"; coords: [number, number][]; label?: string; color?: string; }
export default function MapView({ shapes, height = 420 }: { shapes: MapShape[]; height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    (async () => {
      const L = (await import("leaflet")).default;
      if (!ref.current) return;
      map = L.map(ref.current, { scrollWheelZoom: true });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);
      const bounds: [number, number][] = [];
      shapes.forEach((s) => {
        s.coords.forEach((c) => bounds.push(c));
        if (s.type === "line") L.polyline(s.coords, { color: s.color || "#2563eb", weight: 4 }).addTo(map!).bindPopup(s.label || "");
        else if (s.type === "polygon") L.polygon(s.coords, { color: s.color || "#16a34a", weight: 2, fillOpacity: 0.25 }).addTo(map!).bindPopup(s.label || "");
        else s.coords.forEach((c) => L.circleMarker(c, { radius: 7, color: s.color || "#dc2626", fillColor: s.color || "#dc2626", fillOpacity: 0.9 }).addTo(map!).bindPopup(s.label || ""));
      });
      map.invalidateSize();
      if (bounds.length) map.fitBounds(bounds, { padding: [30, 30] }); else map.setView([20, 0], 2);
      setTimeout(() => { map?.invalidateSize(); if (bounds.length) map?.fitBounds(bounds, { padding: [30, 30] }); }, 250);
    })();
    return () => { map?.remove(); };
  }, [shapes]);
  return <div ref={ref} style={{ height }} className="w-full overflow-hidden rounded-2xl border border-slate-200 z-0" aria-label="Interactive map" />;
}
