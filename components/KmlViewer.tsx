"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import Upload, { ErrorBox, readFile } from "./Upload";
import { parseKml, type KmlFeature } from "@/lib/kml";
const MapView = dynamic(() => import("./MapView"), { ssr: false });
export default function KmlViewer() {
  const [features, setFeatures] = useState<KmlFeature[]>([]);
  const [err, setErr] = useState("");
  const load = async (files: File[]) => {
    setErr("");
    try { setFeatures(parseKml(await readFile(files[0], ".kml"))); }
    catch (e) { setFeatures([]); setErr(e instanceof Error ? e.message : "Could not read this file."); }
  };
  return (
    <div className="space-y-5">
      <Upload accept=".kml" label="Drop your KML file here" onFiles={load} />
      <ErrorBox msg={err} />
      {features.length > 0 && (
        <>
          <MapView shapes={features.map((f) => ({ type: f.type, coords: f.coords, label: f.name }))} />
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm"><thead className="bg-slate-50"><tr><th className="px-4 py-2">Name</th><th className="px-4 py-2">Type</th><th className="px-4 py-2">Coordinates</th></tr></thead>
            <tbody>{features.map((f, i) => <tr key={i} className="border-t"><td className="px-4 py-2">{f.name}</td><td className="px-4 py-2 capitalize">{f.type}</td><td className="px-4 py-2">{f.coords.length}</td></tr>)}</tbody></table>
          </div>
        </>
      )}
    </div>
  );
}
