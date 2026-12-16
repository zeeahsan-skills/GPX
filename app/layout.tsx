import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { SITE_URL, NOINDEX } from "@/lib/site";
export const metadata: Metadata = { metadataBase: new URL(SITE_URL), robots: NOINDEX ? { index: false, follow: false } : { index: true, follow: true }, title: "GPX Viewer Online — View GPX Files on a Map Free", description: "Open GPX files in your browser: route map, distance, elevation gain/loss and duration. No upload, no sign-up." };
const nav = [["GPX Viewer","/"],["GPX Editor","/gpx-editor/"],["KML Viewer","/kml-viewer/"],["GPX to KML","/gpx-to-kml/"],["GPX to CSV","/gpx-to-csv/"],["Guides","/how-to-open-a-gpx-file/"]];
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/" className="text-lg font-extrabold tracking-tight text-ink">📍 GPX<span className="text-blue-600">Tools</span></Link>
        <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-slate-600">
          {nav.map(([label, href]) => <Link key={href} href={href} className="hover:text-blue-600">{label}</Link>)}
        </nav>
      </div>
    </header>
    <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 text-sm text-slate-600 sm:grid-cols-3">
        <div><p className="font-bold text-ink">GPXTools</p><p className="mt-1">Free browser-based GPX and KML tools. Your files are processed in your browser. Map tiles load from OpenStreetMap and the font from Google Fonts.</p></div>
        <div><p className="font-bold text-ink">Tools</p><ul className="mt-1 space-y-1">{nav.slice(0,5).map(([l,h])=><li key={h}><Link className="hover:text-blue-600" href={h}>{l}</Link></li>)}</ul></div>
        <div><p className="font-bold text-ink">Guides</p><ul className="mt-1 space-y-1"><li><Link className="hover:text-blue-600" href="/how-to-open-a-gpx-file/">How to open a GPX file</Link></li><li><Link className="hover:text-blue-600" href="/what-is-a-gpx-file/">What is a GPX file?</Link></li></ul></div>
      </div>
    </footer>
  </body></html>);
}
