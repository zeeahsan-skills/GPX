"use client";
import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Upload, { ErrorBox, readFile } from "./Upload";
import { parseGpx, buildGpx, download, fmtKm, haversine, type TrackPoint } from "@/lib/gpx";
const MapView = dynamic(() => import("./MapView"), { ssr: false });

export default function Editor() {
  const [pts, setPts] = useState<TrackPoint[]>([]);
  const [name, setName] = useState("Edited track");
  const [err, setErr] = useState("");
  const [trim, setTrim] = useState<[number, number]>([0, 100]);
  const [splitAt, setSplitAt] = useState(50);
  const [status, setStatus] = useState("");
  const load = async (files: File[], merge: boolean) => {
    setErr("");
    try {
      const all: TrackPoint[] = merge ? [...pts] : [];
      for (const f of files) { const d = parseGpx(await readFile(f, ".gpx")); all.push(...[...d.tracks, ...d.routes].flatMap((t) => t.segments.flat())); if (!merge) setName(d.name); }
      if (!all.length) throw new Error("No track points found in that file.");
      setPts(all); setTrim([0, 100]);
    } catch (e) { setErr(e instanceof Error ? e.message : "Could not read this file."); }
  };
  const trimmed = useMemo(() => pts.slice(Math.floor((trim[0] / 100) * pts.length), Math.max(1, Math.ceil((trim[1] / 100) * pts.length))), [pts, trim]);
  const dist = trimmed.reduce((a, p, i) => (i ? a + haversine(trimmed[i - 1], p) : a), 0);
  const btn = "rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold hover:border-blue-400 hover:text-blue-600 disabled:opacity-40";
  return (
    <div className="space-y-5">
      <Upload accept=".gpx" multiple label="Drop GPX file(s) to edit — select several to merge" onFiles={(f) => load(f, false)} />
      <ErrorBox msg={err} />
      {pts.length > 0 && (
        <>
          <MapView shapes={[{ type: "line", coords: trimmed.map((p) => [p.lat, p.lon]) }]} height={360} />
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
            <p className="font-semibold">{name}: {trimmed.length} of {pts.length} points · {fmtKm(dist)}</p>
            {status && <p className="rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-800" role="status">{status}</p>}
            <label className="block text-sm font-medium">Trim start {trim[0]}%
              <input type="range" min={0} max={99} value={trim[0]} onChange={(e) => setTrim([Math.min(+e.target.value, trim[1] - 1), trim[1]])} className="w-full accent-blue-600" /></label>
            <label className="block text-sm font-medium">Trim end {trim[1]}%
              <input type="range" min={1} max={100} value={trim[1]} onChange={(e) => setTrim([trim[0], Math.max(+e.target.value, trim[0] + 1)])} className="w-full accent-blue-600" /></label>
            <div className="flex flex-wrap gap-2">
              <button className={btn} onClick={() => { setPts([...pts].reverse()); setStatus("Track reversed — start and end swapped."); }}>Reverse track</button>
              <button className={btn} onClick={() => { const kept = trimmed.filter((_, i) => i % 2 === 0 || i === trimmed.length - 1); setPts(kept); setTrim([0, 100]); setStatus(`Removed every 2nd point — ${kept.length} points remain.`); }}>Remove every 2nd point</button>
              <label className="flex items-center gap-2 text-sm font-medium">Add files to merge
                <input type="file" accept=".gpx" multiple onChange={(e) => e.target.files && load(Array.from(e.target.files), true)} className="text-sm" /></label>
            </div>
            <div className="flex flex-wrap items-end gap-3 border-t pt-4">
              <label className="text-sm font-medium">Split at {splitAt}%
                <input type="range" min={5} max={95} value={splitAt} onChange={(e) => setSplitAt(+e.target.value)} className="block w-48 accent-blue-600" /></label>
              <button className={btn} onClick={() => { const i = Math.floor((splitAt / 100) * trimmed.length); download("part-1.gpx", buildGpx(name + " part 1", [trimmed.slice(0, i + 1)]), "application/gpx+xml"); setStatus("part-1.gpx downloaded."); }}>Download part 1</button>
              <button className={btn} onClick={() => { const i = Math.floor((splitAt / 100) * trimmed.length); download("part-2.gpx", buildGpx(name + " part 2", [trimmed.slice(i)]), "application/gpx+xml"); setStatus("part-2.gpx downloaded."); }}>Download part 2</button>
              <button className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700" onClick={() => download("edited.gpx", buildGpx(name, [trimmed]), "application/gpx+xml")}>Download edited GPX</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
