"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import Upload, { ErrorBox, readFile } from "./Upload";
import { parseGpx, gpxToKml, gpxToCsv, download, allPoints, type GpxData } from "@/lib/gpx";
const MapView = dynamic(() => import("./MapView"), { ssr: false });
export default function Converter({ to }: { to: "kml" | "csv" }) {
  const [data, setData] = useState<GpxData | null>(null);
  const [err, setErr] = useState("");
  const [base, setBase] = useState("converted");
  const load = async (files: File[]) => {
    setErr("");
    try { setData(parseGpx(await readFile(files[0], ".gpx"))); setBase(files[0].name.replace(/\.gpx$/i, "")); }
    catch (e) { setData(null); setErr(e instanceof Error ? e.message : "Could not read this file."); }
  };
  const output = data ? (to === "kml" ? gpxToKml(data) : gpxToCsv(data)) : "";
  return (
    <div className="space-y-5">
      <Upload accept=".gpx" label={`Drop a GPX file to convert to ${to.toUpperCase()}`} onFiles={load} />
      <ErrorBox msg={err} />
      {data && (
        <>
          <MapView shapes={[...data.tracks, ...data.routes].flatMap((t) => t.segments.map((s) => ({ type: "line" as const, coords: s.map((p) => [p.lat, p.lon] as [number, number]), label: t.name })))} height={320} />
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="font-semibold">{data.name} — {allPoints(data).length} track points ready</p>
            <pre className="mt-3 max-h-40 overflow-auto rounded-xl bg-slate-900 p-4 text-xs text-slate-100">{output.slice(0, 1200)}{output.length > 1200 ? "\n…" : ""}</pre>
            <button className="mt-4 rounded-full bg-blue-600 px-6 py-2.5 font-semibold text-white hover:bg-blue-700"
              onClick={() => download(`${base}.${to}`, output, to === "kml" ? "application/vnd.google-earth.kml+xml" : "text/csv")}>
              Download {to.toUpperCase()} file</button>
          </div>
        </>
      )}
    </div>
  );
}
