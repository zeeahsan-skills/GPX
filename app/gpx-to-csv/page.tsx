
import type { Metadata } from "next";
import Converter from "@/components/Converter";
export const metadata: Metadata = { title: "GPX to CSV Converter — Track Points to Spreadsheet", description: "Convert GPX to CSV free online: latitude, longitude, elevation, time, heart rate and cadence for every track point, ready for Excel or Sheets.", alternates: { canonical: "/gpx-to-csv/" } };
export default function Page() { return (<div className="space-y-8">
<section className="mx-auto max-w-3xl text-center"><h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">GPX to CSV Converter</h1><p className="mt-3 text-lg text-slate-600">Extract every track point into a spreadsheet-ready CSV file.</p></section>
<Converter to="csv"/>
<section className="mx-auto max-w-3xl space-y-4 text-slate-700"><ol className="list-decimal space-y-1 pl-5"><li>Drop a .gpx file into the box above.</li><li>Preview the rows that will be exported.</li><li>Download the .csv file for Excel or Sheets.</li></ol><h2 className="text-2xl font-bold text-ink">What ends up in the CSV</h2><p>One row per track point with track name, segment and point numbers, latitude, longitude, elevation in metres, timestamp, and heart rate and cadence when your device recorded them. Waypoints are included as their own rows. The file opens directly in Excel, Google Sheets or any data tool. To see the route itself, use the <a className="font-semibold text-blue-600" href="/">GPX viewer</a>; for Google Earth, use the <a className="font-semibold text-blue-600" href="/gpx-to-kml/">GPX to KML converter</a>.</p></section>
</div>); }
