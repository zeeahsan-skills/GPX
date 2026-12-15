
import type { Metadata } from "next";
import Editor from "@/components/Editor";
export const metadata: Metadata = { title: "GPX Editor Online — Trim, Merge, Split & Reverse Tracks", description: "Free online GPX editor: trim, merge, split, reverse and thin GPX tracks in your browser, then download the edited GPX file.", alternates: { canonical: "/gpx-editor/" } };
export default function Page() { return (<div className="space-y-8">
<section className="mx-auto max-w-3xl text-center"><h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">GPX Editor Online</h1><p className="mt-3 text-lg text-slate-600">Clean up a recorded track before you share it — trim the start and end, merge files, split a track, or reverse the direction.</p></section>
<Editor/>
<section className="mx-auto max-w-3xl space-y-4 text-slate-700"><h2 className="text-2xl font-bold text-ink">How the editor works</h2><p>Load one GPX file, or select several at once to merge them into a single track. Drag the trim sliders to cut unwanted points from the start or end — useful when you forgot to stop recording at the café. Reverse flips the direction for out-and-back planning, removing every second point thins an oversized file, and split downloads two GPX files at the point you choose. Everything happens in your browser; nothing is uploaded.</p><p>When you are done, preview the result in the <a className="font-semibold text-blue-600" href="/">GPX viewer</a>, or convert it with the <a className="font-semibold text-blue-600" href="/gpx-to-kml/">GPX to KML converter</a> and <a className="font-semibold text-blue-600" href="/gpx-to-csv/">GPX to CSV converter</a>.</p></section>
</div>); }
