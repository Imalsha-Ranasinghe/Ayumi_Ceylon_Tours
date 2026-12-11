"use client";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

type G = { src: string; cap: string; kind: string };
const filters = [["all", "All"], ["culture", "Culture"], ["nature", "Nature"], ["beach", "Beach"]];

export default function GalleryGrid({ items }: { items: G[] }) {
  const [f, setF] = useState("all");
  const [open, setOpen] = useState<G | null>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const list = items.filter((i) => f === "all" || i.kind === f);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {filters.map(([id, l]) => (
          <button key={id} aria-pressed={f === id} onClick={() => setF(id)}
            className={`min-h-11 rounded-full px-6 text-sm font-bold transition ${f === id ? "bg-[#FF6B5B] text-white" : "bg-white text-[#12313B] shadow hover:-translate-y-0.5"}`}>{l}</button>
        ))}
      </div>
      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {list.map((g, i) => (
          <button key={g.src + i} onClick={() => setOpen(g)} className="group relative block w-full overflow-hidden rounded-[2rem] shadow-lg">
            <img src={g.src} alt={g.cap} loading="lazy" className={`w-full object-cover transition duration-700 group-hover:scale-105 ${i % 3 === 0 ? "h-96" : "h-64"}`} />
            <span className="absolute bottom-3 left-3 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#12313B]">{g.cap}</span>
          </button>
        ))}
      </div>
      {open && (
        <div role="dialog" aria-label={open.cap} onClick={() => setOpen(null)} className="fixed inset-0 z-[60] grid place-items-center bg-[#12313B]/90 p-4">
          <button aria-label="Close" className="absolute right-5 top-5 grid size-12 place-items-center rounded-full bg-white text-[#12313B]"><X /></button>
          <img src={open.src} alt={open.cap} className="max-h-[88vh] rounded-3xl object-contain" />
        </div>
      )}
    </>
  );
}