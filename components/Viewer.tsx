"use client";
import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Upload, { ErrorBox, readFile } from "./Upload";
import { parseGpx, statsFor, allPoints, gpxToKml, gpxToCsv, download, fmtKm, fmtDur, type GpxData } from "@/lib/gpx";
const MapView = dynamic(() => import("./MapView"), { ssr: false });

const SAMPLE = `<?xml version="1.0"?><gpx version="1.1" creator="sample" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>Sample hike</name><trkseg>${Array.from({ length: 40 }, (_, i) => `<trkpt lat="${37.75 + i * 0.001}" lon="${-122.45 + i * 0.0012}"><ele>${50 + Math.round(80 * Math.sin(i / 6))}</ele><time>2026-01-01T08:${String(i).padStart(2, "0")}:00Z</time></trkpt>`).join("")}</trkseg></trk></gpx>`;

export default function Viewer() {
  const [data, setData] = useState<GpxData | null>(null);
  const [err, setErr] = useState("");
  const [fileName, setFileName] = useState("");
  const load = async (files: File[]) => {
    setErr("");
    try { const text = await readFile(files[0], ".gpx"); setData(parseGpx(text)); setFileName(files[0].name); }
    catch (e) { setData(null); setErr(e instanceof Error ? e.message : "Could not read this file."); }
  };
  const stats = useMemo(() => (data ? statsFor(data) : null), [data]);
  const shapes = useMemo(() => {
    if (!data) return [];
    const s: { type: "line" | "point"; coords: [number, number][]; label?: string; color?: string }[] = [];
    [...data.tracks, ...data.routes].forEach((t) => t.segments.forEach((seg) => s.push({ type: "line", coords: seg.map((p) => [p.lat, p.lon]), label: t.name })));
    const pts = allPoints(data);
    if (pts.length) { s.push({ type: "point", coords: [[pts[0].lat, pts[0].lon]], label: "Start", color: "#16a34a" }); s.push({ type: "point", coords: [[pts[pts.length - 1].lat, pts[pts.length - 1].lon]], label: "End", color: "#dc2626" }); }
    data.waypoints.forEach((w) => s.push({ type: "point", coords: [[w.lat, w.lon]], label: w.name || "Waypoint", color: "#9333ea" }));
    return s;
  }, [data]);
  const eles = data ? allPoints(data).filter((p) => p.ele !== undefined).map((p) => p.ele!) : [];
  const elePath = eles.length > 1 ? eles.map((e, i) => `${(i / (eles.length - 1)) * 600},${90 - ((e - Math.min(...eles)) / Math.max(1, Math.max(...eles) - Math.min(...eles))) * 80}`).join(" ") : "";
  const card = (label: string, value: string) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p><p className="mt-1 text-xl font-bold text-ink">{value}</p></div>
  );
  return (
    <div className="space-y-5">
      <Upload accept=".gpx" label="Drop your GPX file here" onFiles={load} />
      <div className="text-center"><button className="text-sm font-semibold text-blue-600 hover:underline" onClick={() => { setErr(""); setData(parseGpx(SAMPLE)); setFileName("sample-hike.gpx"); }}>No file handy? Try a sample track</button></div>
      <ErrorBox msg={err} />
      {data && stats && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-ink">{data.name} <span className="text-sm font-medium text-slate-400">({fileName})</span></h2>
            <div className="flex gap-2">
              <button className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white" onClick={() => download(fileName.replace(/\.gpx$/i, "") + ".kml", gpxToKml(data), "application/vnd.google-earth.kml+xml")}>Download KML</button>
              <button className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold" onClick={() => download(fileName.replace(/\.gpx$/i, "") + ".csv", gpxToCsv(data), "text/csv")}>Download CSV</button>
            </div>
          </div>
          <MapView shapes={shapes} />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {card("Distance", fmtKm(stats.distanceM))}
            {card("Elevation gain", stats.gainM === null ? "—" : `${Math.round(stats.gainM)} m`)}
            {card("Elevation loss", stats.lossM === null ? "—" : `${Math.round(stats.lossM)} m`)}
            {card("Duration", fmtDur(stats.durationS))}
            {card("Track points", String(stats.points))}
            {card("Elevation range", stats.minEle === null ? "—" : `${Math.round(stats.minEle)}–${Math.round(stats.maxEle!)} m`)}
          </div>
          {elePath && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="font-bold text-ink">Elevation profile</h3>
              <svg viewBox="0 0 600 100" className="mt-2 w-full"><polyline points={elePath} fill="none" stroke="#2563eb" strokeWidth="2" /></svg>
            </div>
          )}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm"><thead className="bg-slate-50"><tr>{["Track / route", "Segments", "Points"].map((h) => <th key={h} className="px-4 py-2 font-semibold">{h}</th>)}</tr></thead>
              <tbody>{[...data.tracks, ...data.routes].map((t, i) => <tr key={i} className="border-t"><td className="px-4 py-2">{t.name}</td><td className="px-4 py-2">{t.segments.length}</td><td className="px-4 py-2">{t.segments.flat().length}</td></tr>)}
              {data.waypoints.length > 0 && <tr className="border-t"><td className="px-4 py-2">Waypoints</td><td className="px-4 py-2">—</td><td className="px-4 py-2">{data.waypoints.length}</td></tr>}</tbody></table>
          </div>
        </>
      )}
    </div>
  );
}
