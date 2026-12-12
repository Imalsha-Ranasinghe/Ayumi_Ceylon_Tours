"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPinned } from "lucide-react";

type Trip = { slug: string; name: string; days: number; kind: string[]; img: string; color: string; soft: string; about: string; stops: string[] };
const filters = [["all", "All trips"], ["culture", "Culture & heritage"], ["nature", "Nature & tea"], ["beach", "Sea & beaches"]] as const;

export default function TripBrowser({ trips }: { trips: Trip[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number][0]>("all");
  const visible = trips.filter((trip) => filter === "all" || trip.kind.includes(filter));

  return (
    <>
      <div className="flex flex-wrap items-center gap-2" aria-label="Filter trips by theme">
        {filters.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={`min-h-11 rounded-full px-5 text-sm font-bold transition ${filter === id ? "bg-[#12313B] text-white" : "bg-white text-[#12313B] shadow-sm hover:-translate-y-0.5 hover:bg-[#F1F9F7]"}`}>{label}</button>
        ))}
        <span className="ml-auto text-xs text-[#12313B]/55">{visible.length} itineraries</span>
      </div>
      <div className="mt-7 grid gap-6 md:grid-cols-2">
        {visible.map((trip) => (
          <article key={trip.slug} style={{ background: trip.soft }} className="group overflow-hidden rounded-[2rem] p-3 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <div className="relative h-56 overflow-hidden rounded-[1.5rem] sm:h-64">
              <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${trip.img})` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
              <span style={{ background: trip.color }} className="absolute left-4 top-4 rounded-full px-4 py-1.5 text-sm font-bold text-white">{trip.days} days</span>
              <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#12313B]">Private driver and custom route</span>
            </div>
            <div className="p-5 sm:p-6">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#12313B]">{trip.name}</h2>
              <p className="mb-0 mt-2 leading-7 text-[#12313B]/70">{trip.about}</p>
              <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#087F78]"><MapPinned size={15} />Places along the way</div>
              <div className="mt-2 flex flex-wrap gap-2">{trip.stops.map((stop) => <span key={stop} className="rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#12313B]">{stop}</span>)}</div>
              <Link href={`/plan?trip=${trip.slug}#planner`} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#086483] px-4 text-sm font-bold text-white transition hover:gap-3 hover:bg-[#28b2d1]">
                Ask about this itinerary <ArrowUpRight size={17} />
              </Link>
            </div>
          </article>
        ))}
      </div>
      {!visible.length && <p className="mt-8 rounded-3xl bg-white p-10 text-center font-bold">No trips are available for this theme yet.</p>}
    </>
  );
}
