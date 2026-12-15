"use client";
import { useRef, useState } from "react";
export default function Upload({ accept, multiple, label, onFiles }: { accept: string; multiple?: boolean; label: string; onFiles: (f: File[]) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  return (
    <div onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); onFiles(Array.from(e.dataTransfer.files)); }}
      className={`rounded-2xl border-2 border-dashed p-8 text-center transition ${drag ? "border-blue-500 bg-blue-50" : "border-slate-300 bg-white"}`}>
      <p className="text-4xl" aria-hidden>🗺️</p>
      <p className="mt-2 font-semibold text-slate-800">{label}</p>
      <p className="text-sm text-slate-500">Drag &amp; drop, or choose a file. It is processed in your browser — never uploaded.</p>
      <button onClick={() => input.current?.click()} className="mt-4 rounded-full bg-blue-600 px-6 py-2.5 font-semibold text-white shadow hover:bg-blue-700">Choose file{multiple ? "s" : ""}</button>
      <input ref={input} type="file" accept={accept} multiple={multiple} className="hidden"
        onChange={(e) => { if (e.target.files) onFiles(Array.from(e.target.files)); e.target.value = ""; }} />
    </div>
  );
}
export function ErrorBox({ msg }: { msg: string }) {
  return msg ? <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">{msg}</div> : null;
}
export async function readFile(f: File, ext: string): Promise<string> {
  if (!f.name.toLowerCase().endsWith(ext)) throw new Error(`"${f.name}" is not a ${ext} file. Please choose a ${ext} file.`);
  if (f.size > 50 * 1024 * 1024) throw new Error("This file is larger than 50 MB. Please split or simplify it first.");
  return f.text();
}
