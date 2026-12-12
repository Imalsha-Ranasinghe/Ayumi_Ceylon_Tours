"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock, Search } from "lucide-react";
import { destinations } from "@/lib/data";

const filters = [
  ["all", "All places"],
  ["heritage", "Culture & heritage"],
  ["highlands", "Hill country & tea"],
  ["coast", "Coast & beaches"],
] as const;

const themes: Record<string, string> = {
  sigiriya: "heritage",
  ella: "highlands",
  galle: "coast",
  mirissa: "coast",
};

export default function DestinationBrowser() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number][0]>("all");

  const visible = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("en");
    return destinations.filter((place) => {
      const matchesTheme = filter === "all" || themes[place.slug] === filter;
      const searchable = [place.name, place.tag, place.overview, place.region].join(" ").toLocaleLowerCase("en");
      return matchesTheme && (!normalized || searchable.includes(normalized));
    });
  }, [filter, query]);

  return (
    <>
      <div className="rounded-[2rem] border border-[#12313B]/10 bg-white p-4 shadow-sm sm:p-6">
        <label className="flex min-h-12 items-center gap-3 rounded-2xl bg-[#F5FAF9] px-4">
          <Search size={19} className="shrink-0 text-[#087F78]" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by place or experience (tea, temples, beach)" className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-[#12313B]/45" />
        </label>
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter destinations by theme">
          {filters.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={`min-h-10 rounded-full px-4 text-sm font-bold transition ${filter === id ? "bg-[#12313B] text-white" : "bg-[#F1F6F5] text-[#12313B]/75 hover:bg-[#E2F3EE]"}`}>
              {label}
            </button>
          ))}
          <span className="ml-auto self-center text-xs text-[#12313B]/55">{visible.length} places</span>
        </div>
      </div>

      {visible.length ? (
        <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((place) => (
            <Link key={place.slug} href={`/destinations/${place.slug}`} className="group overflow-hidden rounded-[2rem] border border-[#12313B]/5 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-56 overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${place.img})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12313B]/65 to-transparent" />
                <span className="absolute bottom-4 left-5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#12313B]">{place.region}</span>
                <span className="absolute bottom-4 right-5 grid size-9 place-items-center rounded-full bg-white text-[#12313B] transition group-hover:rotate-45"><ArrowUpRight size={17} /></span>
              </div>
              <div className="p-5 sm:p-6">
                <span className="text-xs font-bold" style={{ color: place.color }}>{place.tag}</span>
                <h2 className="mt-1 text-3xl font-extrabold tracking-tight">{place.name}</h2>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#12313B]/70">{place.overview}</p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#12313B]/10 pt-4 text-xs font-semibold text-[#12313B]/65">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays size={15} />Best: {place.best}</span>
                  <span className="inline-flex items-center gap-1.5"><Clock size={15} />{place.stay}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-7 rounded-3xl bg-[#F5FAF9] px-6 py-14 text-center">
          <p className="text-lg font-bold">No destinations match your search.</p>
          <button type="button" onClick={() => { setQuery(""); setFilter("all"); }} className="mt-4 rounded-full bg-white px-5 py-3 text-sm font-bold shadow-sm">Clear filters</button>
        </div>
      )}
    </>
  );
}
