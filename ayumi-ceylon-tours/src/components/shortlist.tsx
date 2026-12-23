"use client";

import Link from "next/link";
import { Heart, X } from "lucide-react";
import { destinations } from "@/lib/data";
import { useShortlist } from "@/lib/shortlist";
import { PlaneIcon } from "@/components/brand-plane";

/** Heart button that saves a place to the visitor's shortlist. */
export function SaveButton({ slug, name, variant = "icon" }: { slug: string; name: string; variant?: "icon" | "full" }) {
  const { has, toggle } = useShortlist();
  const saved = has(slug);

  if (variant === "full") {
    return (
      <button type="button" onClick={() => toggle(slug)} aria-pressed={saved}
        className={`inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-bold transition hover:-translate-y-0.5 ${saved ? "bg-red text-white" : "bg-white/90 text-ink"}`}>
        <Heart size={17} fill={saved ? "currentColor" : "none"} /> {saved ? "Saved to my list" : "Save to my list"}
      </button>
    );
  }

  return (
    <button type="button" onClick={() => toggle(slug)} aria-pressed={saved} aria-label={saved ? `Remove ${name} from my list` : `Save ${name} to my list`}
      className={`grid size-10 place-items-center rounded-full shadow-md transition hover:scale-110 ${saved ? "bg-red text-white" : "bg-white/90 text-ink"}`}>
      <Heart size={18} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

/** Bar listing saved places, with a link that sends them all to the planner. */
export function ShortlistBar() {
  const { list, toggle, clear } = useShortlist();
  const saved = destinations.filter((d) => list.includes(d.slug));
  if (!saved.length) return null;

  return (
    <div className="mt-6 rounded-[2rem] bg-navy p-5 text-white shadow-xl sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 font-extrabold"><Heart size={18} className="text-red" fill="currentColor" /> My list ({saved.length})</p>
        <button type="button" onClick={clear} className="text-xs font-bold text-white/60 underline underline-offset-4 hover:text-white">Clear all</button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {saved.map((d) => (
          <span key={d.slug} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 py-1.5 pl-3 pr-1.5 text-sm font-bold">
            {d.name}
            <button type="button" onClick={() => toggle(d.slug)} aria-label={`Remove ${d.name}`} className="grid size-6 place-items-center rounded-full hover:bg-white/20"><X size={14} /></button>
          </span>
        ))}
      </div>
      <Link href={`/plan?destination=${saved.map((d) => d.slug).join(",")}`}
        className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-red px-5 text-sm font-bold text-white transition hover:-translate-y-0.5">
        Plan a trip with these places <PlaneIcon size={17} />
      </Link>
    </div>
  );
}
