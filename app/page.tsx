
import type { Metadata } from "next";
import Viewer from "@/components/Viewer";
export const metadata: Metadata = { title: "GPX Viewer Online — View GPX Files on a Map Free", description: "Free online GPX viewer: drop a GPX file to see its route, distance, elevation gain/loss and duration. Browser-only, no upload, no sign-up.", alternates: { canonical: "/" } };
export default function Home() { return (<div className="space-y-8">
<section className="mx-auto max-w-3xl text-center"><h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">GPX Viewer Online</h1><p className="mt-3 text-lg text-slate-600">Open any GPX file from your watch, phone or app and see the route, distance and elevation — free, private, and right in your browser.</p></section>
<Viewer/>
<section className="prose mx-auto max-w-3xl space-y-4 text-slate-700">
<h2 className="text-2xl font-bold text-ink">How to view a GPX file</h2>
<ol className="list-decimal space-y-1 pl-5"><li>Drop a .gpx file into the box above, or click to choose one.</li><li>See the route, start and end points, and statistics on the map.</li><li>Download the track as KML or CSV if you need it elsewhere.</li></ol>
<p>Supported: GPX 1.0 and 1.1 tracks, routes and waypoints, up to 50 MB. KMZ and FIT files are not supported here.</p>
<h2 className="text-2xl font-bold text-ink">What this GPX viewer shows</h2>
<p>Drop a .gpx file above and the viewer draws every track, route and waypoint on an OpenStreetMap map, marks the start (green) and end (red), and calculates distance with the haversine formula. Elevation gain and loss use smoothing with a 3&nbsp;m threshold, so small GPS altitude jumps do not inflate your climb. If your file has timestamps you also get total duration, and the elevation profile chart shows every rise and fall. Heart-rate and cadence data recorded by your device are read too and included when you export to CSV.</p>
<h2 className="text-2xl font-bold text-ink">Private by design</h2>
<p>Your file is parsed locally in your browser and is never uploaded to a server. Map tiles are loaded from OpenStreetMap and the page font from Google Fonts; neither receives your file or its contents. Need to change the track first? Use the <a className="font-semibold text-blue-600" href="/gpx-editor/">GPX editor</a> to trim, merge or reverse it, convert it with the <a className="font-semibold text-blue-600" href="/gpx-to-kml/">GPX to KML converter</a> for Google Earth, or export points with the <a className="font-semibold text-blue-600" href="/gpx-to-csv/">GPX to CSV converter</a>. New to the format? Read <a className="font-semibold text-blue-600" href="/what-is-a-gpx-file/">what a GPX file is</a> or <a className="font-semibold text-blue-600" href="/how-to-open-a-gpx-file/">how to open one on any device</a>.</p>
</section>
<section className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{[["GPX Editor","/gpx-editor/","Trim, merge, split and reverse tracks"],["KML Viewer","/kml-viewer/","Open KML files on a map"],["GPX to KML Converter","/gpx-to-kml/","For Google Earth"],["GPX to CSV Converter","/gpx-to-csv/","Track points as a spreadsheet"],["How to Open a GPX File","/how-to-open-a-gpx-file/","Windows, Mac, Android, iPhone"],["What Is a GPX File?","/what-is-a-gpx-file/","Tracks, routes and waypoints explained"]].map(([t,h,d])=>(<a key={h} href={h} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-blue-300"><p className="font-bold text-ink">{t}</p><p className="mt-1 text-sm text-slate-500">{d}</p></a>))}</section>
</div>); }
