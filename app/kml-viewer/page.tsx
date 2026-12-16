
import type { Metadata } from "next";
import KmlViewer from "@/components/KmlViewer";
export const metadata: Metadata = { title: "KML Viewer Online — Open KML Files on a Map Free", description: "Free online KML viewer: open KML files to see points, lines and polygons on an interactive map. Browser-only, no sign-up.", alternates: { canonical: "/kml-viewer/" } };
export default function Page() { return (<div className="space-y-8">
<section className="mx-auto max-w-3xl text-center"><h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">KML Viewer Online</h1><p className="mt-3 text-lg text-slate-600">Open a KML file from Google Earth or Google My Maps and see its points, lines and polygons on a map.</p></section>
<KmlViewer/>
<section className="mx-auto max-w-3xl space-y-4 text-slate-700"><h2 className="text-2xl font-bold text-ink">What the KML viewer supports</h2><ol className="list-decimal space-y-1 pl-5"><li>Drop a .kml file into the box above.</li><li>See its points, lines and polygons on the map.</li><li>Check the feature list under the map.</li></ol><p>The viewer reads KML placemarks and draws points, line strings and polygons, listing each feature with its coordinate count. Files are parsed in your browser and never uploaded. Note that KMZ (zipped KML) files are not supported yet — unzip the KMZ first and open the .kml inside. Have a GPX file instead? Convert it with the <a className="font-semibold text-blue-600" href="/gpx-to-kml/">GPX to KML converter</a> or view it in the <a className="font-semibold text-blue-600" href="/">GPX viewer</a>.</p></section>
</div>); }
