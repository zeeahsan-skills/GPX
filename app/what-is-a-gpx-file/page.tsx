
import type { Metadata } from "next";
export const metadata: Metadata = { title: "What Is a GPX File? Tracks, Routes & Waypoints Explained", description: "GPX explained simply: what the GPS Exchange Format contains, the difference between tracks, routes and waypoints, and which apps open GPX files.", alternates: { canonical: "/what-is-a-gpx-file/" } };
export default function Page() { return (<article className="mx-auto max-w-3xl space-y-5 text-slate-700">
<h1 className="text-4xl font-extrabold tracking-tight text-ink">What Is a GPX File?</h1>
<p>GPX stands for <strong>GPS Exchange Format</strong>. It is a small text file (XML) that stores geographic points — latitude, longitude, and often elevation and time — so GPS devices and apps can share routes with each other. It was published by TopoGrafix; version 1.1, from 2004, is what almost every device writes today.</p>
<h2 className="text-2xl font-bold text-ink">Tracks, routes and waypoints</h2>
<p>A <strong>track</strong> is a recording: the ordered points your watch captured while you moved, usually with timestamps. A <strong>route</strong> is a plan: ordered points leading to a destination, created before you set off. A <strong>waypoint</strong> is a single named place, such as a summit, campsite or water source. One GPX file can contain all three.</p>
<h2 className="text-2xl font-bold text-ink">What the file looks like</h2><p>The <strong>.gpx</strong> extension simply marks the file as GPS Exchange Format data. Inside, it is readable XML text — a single track point looks like this:</p><pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100">{`<trkpt lat="51.5074" lon="-0.1278">
  <ele>35</ele>
  <time>2026-01-01T08:00:00Z</time>
</trkpt>`}</pre><p>Latitude and longitude place the point on the map; elevation and time are optional extras many devices add.</p>
<h2 className="text-2xl font-bold text-ink">Common uses</h2>
<p>Hikers and trail runners share GPX files of routes; cyclists load them onto bike computers for turn-by-turn guidance; race organisers publish course files; and apps like Strava, Komoot, Garmin Connect and AllTrails all import and export GPX. Because it is plain text, a GPX file is easy to inspect, edit and convert.</p>
<h2 className="text-2xl font-bold text-ink">See one for yourself</h2>
<p>Drop any GPX file into our free <a className="font-semibold text-blue-600" href="/">GPX viewer</a> to see its track on a map with distance and elevation. Not sure how to get the file open on your device? Follow the <a className="font-semibold text-blue-600" href="/how-to-open-a-gpx-file/">how to open a GPX file</a> guide, or convert it for Google Earth with the <a className="font-semibold text-blue-600" href="/gpx-to-kml/">GPX to KML converter</a>.</p>
</article>); }
