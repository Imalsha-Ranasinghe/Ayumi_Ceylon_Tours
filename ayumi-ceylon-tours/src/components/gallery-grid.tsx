"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type GalleryItem = { src: string; cap: string; kind: string };
const filters = [["all", "All photos"], ["culture", "Culture & heritage"], ["nature", "Nature & tea"], ["beach", "Sea & beaches"]] as const;

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number][0]>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const filtered = items.filter((item) => filter === "all" || item.kind === filter);
  const active = activeIndex === null ? null : filtered[activeIndex];

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((index) => index === null ? null : (index + 1) % filtered.length);
      if (event.key === "ArrowLeft") setActiveIndex((index) => index === null ? null : (index - 1 + filtered.length) % filtered.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, filtered.length]);

  return (
    <>
      <div className="flex flex-wrap items-center gap-2" aria-label="Filter photos by theme">
        {filters.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => { setFilter(id); setActiveIndex(null); }} className={`min-h-11 rounded-full px-5 text-sm font-bold transition ${filter === id ? "bg-[#12313B] text-white" : "bg-white text-[#12313B] shadow-sm hover:-translate-y-0.5 hover:bg-[#F1F9F7]"}`}>{label}</button>
        ))}
        <span className="ml-auto text-xs text-[#12313B]/55">{filtered.length} photos</span>
      </div>

      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {filtered.map((item, index) => (
          <button key={`${item.src}-${index}`} type="button" onClick={() => setActiveIndex(index)} aria-label={`View ${item.cap} photo full size`} className="group relative block w-full break-inside-avoid overflow-hidden rounded-[1.75rem] bg-[#E6F8F5] shadow-md">
            <img src={item.src} alt={item.cap} loading="lazy" className={`w-full object-cover transition duration-700 group-hover:scale-105 ${index % 3 === 0 ? "h-80 sm:h-96" : "h-64"}`} />
            <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#12313B] shadow-sm">{item.cap}</span>
          </button>
        ))}
      </div>

      {active && activeIndex !== null && (
        <div role="dialog" aria-modal="true" aria-label={`${active.cap} photo`} onClick={() => setActiveIndex(null)} className="fixed inset-0 z-[60] grid place-items-center bg-[#071F26]/95 p-4 backdrop-blur-sm">
          <button type="button" aria-label="Close" onClick={() => setActiveIndex(null)} className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-white text-[#12313B] shadow-lg sm:right-7 sm:top-7"><X /></button>
          <button type="button" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length); }} className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#12313B] sm:left-8"><ChevronLeft /></button>
          <figure onClick={(event) => event.stopPropagation()} className="m-0 max-h-[88vh] max-w-[88vw] text-center">
            <img src={active.src} alt={active.cap} className="max-h-[78vh] max-w-full rounded-2xl object-contain shadow-2xl sm:rounded-3xl" />
            <figcaption className="mt-3 text-sm font-bold text-white">{active.cap} ? {activeIndex + 1} / {filtered.length}</figcaption>
          </figure>
          <button type="button" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); setActiveIndex((activeIndex + 1) % filtered.length); }} className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#12313B] sm:right-8"><ChevronRight /></button>
        </div>
      )}
    </>
  );
}
