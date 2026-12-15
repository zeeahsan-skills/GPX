export interface TrackPoint { lat: number; lon: number; ele?: number; time?: string; hr?: number; cad?: number; }
export interface Track { name: string; segments: TrackPoint[][]; }
export interface GpxData { name: string; tracks: Track[]; routes: Track[]; waypoints: { lat: number; lon: number; ele?: number; name?: string }[]; }
export interface Stats { distanceM: number; gainM: number | null; lossM: number | null; minEle: number | null; maxEle: number | null; durationS: number | null; points: number; }

const num = (v: string | null) => { const n = v == null ? NaN : parseFloat(v); return Number.isFinite(n) ? n : undefined; };
function parsePoints(els: Element[]): TrackPoint[] {
  const out: TrackPoint[] = [];
  els.forEach((el) => {
    const lat = num(el.getAttribute("lat")), lon = num(el.getAttribute("lon"));
    if (lat === undefined || lon === undefined) return;
    const ele = num(el.getElementsByTagName("ele")[0]?.textContent ?? null);
    const time = el.getElementsByTagName("time")[0]?.textContent?.trim() || undefined;
    const hrEl = el.getElementsByTagNameNS("*", "hr")[0] || el.getElementsByTagName("hr")[0];
    const cadEl = el.getElementsByTagNameNS("*", "cad")[0] || el.getElementsByTagName("cad")[0];
    out.push({ lat, lon, ele, time, hr: num(hrEl?.textContent ?? null), cad: num(cadEl?.textContent ?? null) });
  });
  return out;
}
export function parseGpx(text: string): GpxData {
  const doc = new DOMParser().parseFromString(text, "application/xml");
  if (doc.getElementsByTagName("parsererror").length) throw new Error("This file is not valid XML, so it cannot be a GPX file.");
  const root = doc.documentElement;
  if (!root || root.localName !== "gpx") throw new Error("No <gpx> root element found. Please choose a .gpx file.");
  const tracks: Track[] = [];
  Array.from(doc.getElementsByTagName("trk")).forEach((trk) => {
    const segments = Array.from(trk.getElementsByTagName("trkseg")).map((s) => parsePoints(Array.from(s.getElementsByTagName("trkpt")))).filter((s) => s.length);
    if (segments.length) tracks.push({ name: trk.getElementsByTagName("name")[0]?.textContent?.trim() || "Track", segments });
  });
  const routes: Track[] = [];
  Array.from(doc.getElementsByTagName("rte")).forEach((rte) => {
    const pts = parsePoints(Array.from(rte.getElementsByTagName("rtept")));
    if (pts.length) routes.push({ name: rte.getElementsByTagName("name")[0]?.textContent?.trim() || "Route", segments: [pts] });
  });
  const waypoints = Array.from(doc.getElementsByTagName("wpt")).map((w) => ({
    lat: num(w.getAttribute("lat")) ?? NaN, lon: num(w.getAttribute("lon")) ?? NaN,
    ele: num(w.getElementsByTagName("ele")[0]?.textContent ?? null),
    name: w.getElementsByTagName("name")[0]?.textContent?.trim() || undefined,
  })).filter((w) => Number.isFinite(w.lat) && Number.isFinite(w.lon));
  if (!tracks.length && !routes.length && !waypoints.length) throw new Error("This GPX file contains no tracks, routes or waypoints.");
  return { name: doc.getElementsByTagName("metadata")[0]?.getElementsByTagName("name")[0]?.textContent?.trim() || tracks[0]?.name || "GPX file", tracks, routes, waypoints };
}
export function allPoints(d: GpxData): TrackPoint[] { return [...d.tracks, ...d.routes].flatMap((t) => t.segments.flat()); }
const R = 6371008.8;
export function haversine(a: TrackPoint, b: TrackPoint): number {
  const dLat = ((b.lat - a.lat) * Math.PI) / 180, dLon = ((b.lon - a.lon) * Math.PI) / 180;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}
export function statsFor(d: GpxData): Stats {
  let distanceM = 0, points = 0;
  const eles: number[] = []; const times: number[] = [];
  [...d.tracks, ...d.routes].forEach((t) => t.segments.forEach((seg) => {
    points += seg.length;
    for (let i = 1; i < seg.length; i++) distanceM += haversine(seg[i - 1], seg[i]);
    seg.forEach((p) => { if (p.ele !== undefined) eles.push(p.ele); if (p.time) { const t2 = Date.parse(p.time); if (Number.isFinite(t2)) times.push(t2); } });
  }));
  let gainM: number | null = null, lossM: number | null = null;
  if (eles.length > 1) {
    // 5-point moving average + 3 m threshold (avoids GPS-noise inflation)
    const sm = eles.length > 10 ? eles.map((_, i) => { const w = eles.slice(Math.max(0, i - 2), i + 3); return w.reduce((a, b) => a + b, 0) / w.length; }) : eles;
    gainM = 0; lossM = 0; let ref = sm[0];
    for (let i = 1; i < sm.length; i++) { const diff = sm[i] - ref; if (diff >= 3) { gainM += diff; ref = sm[i]; } else if (diff <= -3) { lossM += -diff; ref = sm[i]; } }
  }
  return { distanceM, gainM, lossM, minEle: eles.length ? Math.min(...eles) : null, maxEle: eles.length ? Math.max(...eles) : null, durationS: times.length > 1 ? (Math.max(...times) - Math.min(...times)) / 1000 : null, points };
}
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export function gpxToKml(d: GpxData): string {
  const line = (pts: TrackPoint[]) => pts.map((p) => `${p.lon},${p.lat}${p.ele !== undefined ? "," + p.ele : ""}`).join(" ");
  const placemarks: string[] = [];
  d.waypoints.forEach((w) => placemarks.push(`<Placemark><name>${esc(w.name || "Waypoint")}</name><Point><coordinates>${w.lon},${w.lat}${w.ele !== undefined ? "," + w.ele : ""}</coordinates></Point></Placemark>`));
  [...d.tracks, ...d.routes].forEach((t) => t.segments.forEach((seg) => placemarks.push(`<Placemark><name>${esc(t.name)}</name><LineString><tessellate>1</tessellate><coordinates>${line(seg)}</coordinates></LineString></Placemark>`)));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>${esc(d.name)}</name>${placemarks.join("")}</Document></kml>`;
}
export function gpxToCsv(d: GpxData): string {
  const rows = ["track,segment,point,latitude,longitude,elevation_m,time,heart_rate,cadence"];
  [...d.tracks, ...d.routes].forEach((t) => t.segments.forEach((seg, si) => seg.forEach((p, pi) =>
    rows.push([`"${t.name.replace(/"/g, '""')}"`, si + 1, pi + 1, p.lat, p.lon, p.ele ?? "", p.time ?? "", p.hr ?? "", p.cad ?? ""].join(",")))));
  d.waypoints.forEach((w, i) => rows.push([`"Waypoint ${esc(w.name || String(i + 1))}"`, 0, i + 1, w.lat, w.lon, w.ele ?? "", "", "", ""].join(",")));
  return rows.join("\n");
}
export function buildGpx(name: string, segments: TrackPoint[][]): string {
  const seg = segments.map((s) => `<trkseg>${s.map((p) => `<trkpt lat="${p.lat}" lon="${p.lon}">${p.ele !== undefined ? `<ele>${p.ele}</ele>` : ""}${p.time ? `<time>${p.time}</time>` : ""}</trkpt>`).join("")}</trkseg>`).join("");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="GPX Tools" xmlns="http://www.topografix.com/GPX/1/1"><metadata><name>${esc(name)}</name></metadata><trk><name>${esc(name)}</name>${seg}</trk></gpx>`;
}
export function download(filename: string, content: string, type = "application/octet-stream") {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a"); a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
export const fmtKm = (m: number) => m >= 1000 ? `${(m / 1000).toFixed(2)} km` : `${Math.round(m)} m`;
export const fmtDur = (s: number | null) => s === null ? "—" : `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m ${Math.floor(s % 60)}s`;
