
import type { Metadata } from "next";
import Converter from "@/components/Converter";
export const metadata: Metadata = { title: "GPX to KML Converter — Free Online, No Upload", description: "Convert GPX to KML free in your browser for Google Earth and Google My Maps. Preview the route and download the KML file instantly.", alternates: { canonical: "/gpx-to-kml/" } };
export default function Page() { return (<div className="space-y-8">
<section className="mx-auto max-w-3xl text-center"><h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">GPX to KML Converter</h1><p className="mt-3 text-lg text-slate-600">Turn a GPX track into a KML file that Google Earth and Google My Maps can open.</p></section>
<Converter to="kml"/>
<section className="mx-auto max-w-3xl space-y-4 text-slate-700"><ol className="list-decimal space-y-1 pl-5"><li>Drop a .gpx file into the box above.</li><li>Preview the route on the map.</li><li>Download the converted .kml file.</li></ol><h2 className="text-2xl font-bold text-ink">Why convert GPX to KML?</h2><p>Google Earth and Google My Maps speak KML, while watches and fitness apps export GPX. This converter writes a valid KML 2.2 document with your waypoints as placemarks and each track segment as a line, keeping names and elevations. Preview the route on the map, then download. Prefer a spreadsheet? Use the <a className="font-semibold text-blue-600" href="/gpx-to-csv/">GPX to CSV converter</a>, or check the original in the <a className="font-semibold text-blue-600" href="/">GPX viewer</a> and the result in the <a className="font-semibold text-blue-600" href="/kml-viewer/">KML viewer</a>.</p></section>
</div>); }
