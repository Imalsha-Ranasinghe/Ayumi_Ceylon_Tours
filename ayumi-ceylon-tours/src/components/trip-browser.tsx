"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPinned } from "lucide-react";
import { destinations, japanHolidays, type Trip } from "@/lib/data";

const filters = [
  ["all", "All trips"],
  ["holiday", "Fits a Japanese holiday"],
  ["short", "One week or less"],
  ["culture", "Culture & heritage"],
  ["nature", "Nature & tea"],
  ["wildlife", "Wildlife"],
  ["beach", "Sea & beaches"],
] as const;

type Filter = (typeof filters)[number][0];

const matches = (trip: Trip, filter: Filter) =>
  filter === "all" ? true
  : filter === "holiday" ? Boolean(trip.holiday)
  : filter === "short" ? trip.days <= 7
  : trip.kind.includes(filter);

export default function TripBrowser({ trips }: { trips: Trip[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = trips.filter((trip) => matches(trip, filter));

  return (
    <>
      <div className="flex flex-wrap items-center gap-2" aria-label="Filter trips">
        {filters.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={`min-h-11 rounded-full px-5 text-sm font-bold transition ${filter === id ? "bg-ink text-white" : "bg-white text-ink shadow-sm hover:-translate-y-0.5 hover:bg-mist"}`}>{label}</button>
        ))}
        <span className="ml-auto text-xs text-ink/55">{visible.length} itineraries</span>
      </div>
      <div className="mt-7 grid gap-6 md:grid-cols-2">
        {visible.map((trip) => {
          const holiday = japanHolidays.find((h) => h.id === trip.holiday);
          return (
            <article key={trip.slug} style={{ background: trip.soft }} className="group overflow-hidden rounded-[2rem] p-3 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
              <div className="relative h-56 overflow-hidden rounded-[1.5rem] sm:h-64">
                <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${trip.img})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                <span style={{ background: trip.color }} className="absolute left-4 top-4 rounded-full px-4 py-1.5 text-sm font-bold text-white">{trip.days} days</span>
                {holiday && (
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-red-deep">
                    <span aria-hidden="true" className="size-2 rounded-full bg-red-deep" />{holiday.name} · {holiday.when}
                  </span>
                )}
                <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-ink">Private driver and custom route</span>
              </div>
              <div className="p-5 sm:p-6">
                <h2 className="text-3xl font-extrabold tracking-tight text-ink">{trip.name}</h2>
                <p className="mb-0 mt-2 leading-7 text-ink/70">{trip.about}</p>
                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-navy"><MapPinned size={15} />Places along the way</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {trip.stops.map((stop) => {
                    const place = destinations.find((d) => d.name === stop);
                    return place
                      ? <Link key={stop} href={`/destinations/${place.slug}`} className="rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-ink underline-offset-4 hover:underline">{stop}</Link>
                      : <span key={stop} className="rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-ink">{stop}</span>;
                  })}
                </div>
                <Link href={`/plan?trip=${trip.slug}#planner`} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-4 text-sm font-bold text-white transition hover:gap-3 hover:bg-red">
                  Ask about this itinerary <ArrowUpRight size={17} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      {!visible.length && <p className="mt-8 rounded-3xl bg-white p-10 text-center font-bold">No trips are available for this theme yet.</p>}
    </>
  );
}
