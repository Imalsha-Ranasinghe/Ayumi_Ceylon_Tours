"use client";

import { useState } from "react";
import Link from "next/link";
import { destinations, japanHolidays, monthNotes, MONTHS } from "@/lib/data";

/** Pick a month, see the weather picture and the places at their best. */
export default function SeasonExplorer() {
  const [month, setMonth] = useState(1);
  const good = destinations.filter((d) => d.months.includes(month));
  const holidays = japanHolidays.filter((h) => (h.months as readonly number[]).includes(month));

  return (
    <div className="rounded-[2rem] border border-ink/10 bg-white p-5 shadow-sm sm:p-8">
      <div className="grid grid-cols-6 gap-2 sm:grid-cols-12" role="group" aria-label="Choose a month">
        {MONTHS.map((name, i) => (
          <button key={name} type="button" aria-pressed={month === i + 1} onClick={() => setMonth(i + 1)}
            className={`min-h-11 rounded-full text-sm font-bold transition ${month === i + 1 ? "bg-navy text-white" : "bg-mist text-ink/75 hover:bg-mist-200"}`}>
            {name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h3 className="text-2xl font-extrabold">{MONTHS[month - 1]} in Sri Lanka</h3>
          <p className="mt-2 leading-7 text-ink/75">{monthNotes[month]}</p>
          {holidays.map((h) => (
            <p key={h.id} className="mb-0 mt-3 rounded-2xl bg-blush px-4 py-3 text-sm leading-6 text-ink/80">
              <b className="text-red-deep">{h.name}</b> falls in this month. {h.note}
            </p>
          ))}
          <p className="mb-0 mt-4 text-xs text-ink/50">Monsoon timing changes a little each year. Showers are often short, and travel is possible all year round.</p>
        </div>
        <div>
          <p className="text-sm font-bold text-ink/60">{good.length} places at their best</p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {good.map((d) => (
              <Link key={d.slug} href={`/destinations/${d.slug}`} className="group relative block h-28 overflow-hidden rounded-2xl">
                <div className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${d.img})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute bottom-2.5 left-3 text-white">
                  <span className="block text-[10px] font-bold text-white/80">{d.region}</span>
                  <span className="font-extrabold">{d.name}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
