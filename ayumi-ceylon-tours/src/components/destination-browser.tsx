"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock, Search } from "lucide-react";
import { destinations, japanHolidays, MONTHS, themes, type Theme } from "@/lib/data";
import { MonthBar } from "@/components/month-bar";
import { SaveButton, ShortlistBar } from "@/components/shortlist";

const selectClass = "min-h-10 rounded-full border-2 border-ink/10 bg-white px-4 text-sm font-bold text-ink outline-none transition focus:border-red";

export default function DestinationBrowser() {
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<Theme | "all">("all");
  const [month, setMonth] = useState(0); // 0 = any month
  const [holiday, setHoliday] = useState("");

  const visible = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("en");
    const trip = japanHolidays.find((h) => h.id === holiday);
    return destinations.filter((place) => {
      const searchable = [place.name, place.tag, place.overview, place.region].join(" ").toLocaleLowerCase("en");
      return (theme === "all" || place.theme === theme)
        && (!month || place.months.includes(month))
        && (!trip || (trip.picks as readonly string[]).includes(place.slug))
        && (!normalized || searchable.includes(normalized));
    });
  }, [theme, month, holiday, query]);

  const reset = () => { setQuery(""); setTheme("all"); setMonth(0); setHoliday(""); };
  const activeHoliday = japanHolidays.find((h) => h.id === holiday);

  return (
    <>
      <div className="rounded-[2rem] border border-ink/10 bg-white p-4 shadow-sm sm:p-6">
        <label className="flex min-h-12 items-center gap-3 rounded-2xl bg-snow px-4">
          <Search size={19} className="shrink-0 text-navy" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by place or experience (tea, temples, elephants, surf)" className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-ink/45" />
        </label>
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter destinations by theme">
          {[{ id: "all" as const, label: "All places" }, ...themes].map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={theme === id} onClick={() => setTheme(id)} className={`min-h-10 rounded-full px-4 text-sm font-bold transition ${theme === id ? "bg-ink text-white" : "bg-mist text-ink/75 hover:bg-mist-200"}`}>
              {label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-2 text-sm font-bold text-ink/70">
            Travelling in
            <select value={month} onChange={(e) => { setMonth(Number(e.target.value)); setHoliday(""); }} className={selectClass}>
              <option value={0}>Any month</option>
              {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
            </select>
          </label>
          <label className="inline-flex items-center gap-2 text-sm font-bold text-ink/70">
            or during
            <select value={holiday} onChange={(e) => { setHoliday(e.target.value); setMonth(0); }} className={selectClass}>
              <option value="">Any Japanese holiday</option>
              {japanHolidays.map((h) => <option key={h.id} value={h.id}>{h.name} ({h.when})</option>)}
            </select>
          </label>
          <span className="ml-auto self-center text-xs text-ink/55">{visible.length} places</span>
        </div>
        {activeHoliday && <p className="mb-0 mt-4 rounded-2xl bg-blush px-4 py-3 text-sm leading-6 text-ink/80"><b>{activeHoliday.name}:</b> {activeHoliday.note}</p>}
      </div>

      <ShortlistBar />

      {visible.length ? (
        <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((place) => (
            <article key={place.slug} className="group relative overflow-hidden rounded-[2rem] border border-ink/5 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <Link href={`/destinations/${place.slug}`} className="block">
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${place.img})` }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/65 to-transparent" />
                  <span className="absolute bottom-4 left-5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-ink">{place.region}</span>
                  <span className="absolute bottom-4 right-5 grid size-9 place-items-center rounded-full bg-white text-ink transition group-hover:rotate-45"><ArrowUpRight size={17} /></span>
                </div>
                <div className="p-5 sm:p-6">
                  <span className="text-xs font-bold" style={{ color: place.color }}>{place.tag}</span>
                  <h2 className="mt-1 text-3xl font-extrabold tracking-tight">{place.name}</h2>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-ink/70">{place.overview}</p>
                  <div className="mt-5 border-t border-ink/10 pt-4">
                    <MonthBar months={place.months} />
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-ink/65">
                      <span className="inline-flex items-center gap-1.5"><CalendarDays size={15} />Best: {place.best}</span>
                      <span className="inline-flex items-center gap-1.5"><Clock size={15} />{place.stay}</span>
                    </div>
                  </div>
                </div>
              </Link>
              <div className="absolute right-4 top-4"><SaveButton slug={place.slug} name={place.name} /></div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-7 rounded-3xl bg-snow px-6 py-14 text-center">
          <p className="text-lg font-bold">No destinations match your search.</p>
          <button type="button" onClick={reset} className="mt-4 rounded-full bg-white px-5 py-3 text-sm font-bold shadow-sm">Clear filters</button>
        </div>
      )}
    </>
  );
}
