import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { Eyebrow, PlaneIcon } from "@/components/brand-plane";
import { MonthBar } from "@/components/month-bar";
import SeasonExplorer from "@/components/season-explorer";
import { destinationBySlug, destinations, japanHolidays, MONTHS, trips } from "@/lib/data";

export const metadata = {
  title: "When to Visit Sri Lanka | Best Time for Japanese Holidays",
  description: "Month-by-month weather for Sri Lanka and the best places to go during Golden Week, Obon, Silver Week, spring break and the New Year holidays.",
};

const REGION_ORDER = ["West Coast", "South Coast", "Hill Country", "Cultural Triangle", "Deep South", "East Coast"];

export default function WhenToGoPage() {
  const byRegion = [...destinations].sort((a, b) => REGION_ORDER.indexOf(a.region) - REGION_ORDER.indexOf(b.region));

  return (
    <>
      <SiteNav />
      <main className="bg-gradient-to-b from-mist via-white to-white px-[6%] pb-24 pt-32 text-ink sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-navy shadow-sm">Seasons and holidays</span>
          <h1 className="mt-5 text-balance text-5xl font-extrabold tracking-tight sm:text-7xl">When to go</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-ink/65 sm:text-lg">
            Sri Lanka has two monsoons. From May to September the south-west is wetter and the east coast is sunny; from December to April it is the other way around. Wherever your holiday falls, some part of the island is at its best.
          </p>

          <section className="mt-12">
            <Eyebrow>JAPANESE HOLIDAYS</Eyebrow>
            <h2 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">The best plan for your holiday</h2>
            <div className="mt-8 space-y-5">
              {japanHolidays.map((h) => {
                const trip = trips.find((t) => t.holiday === h.id);
                return (
                  <article key={h.id} id={h.id} className="scroll-mt-28 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-ink/5 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold tracking-[.12em] text-red-deep">{h.when.toUpperCase()}</p>
                        <h3 className="mt-1 text-3xl font-extrabold">{h.name}</h3>
                      </div>
                      {trip && (
                        <Link href={`/plan?trip=${trip.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-red">
                          {trip.days}-day plan: {trip.name} <PlaneIcon size={16} />
                        </Link>
                      )}
                    </div>
                    <p className="mt-3 max-w-3xl leading-7 text-ink/75">{h.note}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {h.picks.map((slug) => {
                        const d = destinationBySlug(slug);
                        return d && (
                          <Link key={slug} href={`/destinations/${slug}`} className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3.5 py-2 text-sm font-bold text-ink transition hover:bg-mist-200">
                            {d.name} <span className="text-xs font-semibold text-ink/50">{d.region}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="mt-16">
            <Eyebrow>MONTH BY MONTH</Eyebrow>
            <h2 className="mb-8 text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">Choose your month</h2>
            <SeasonExplorer />
          </section>

          <section className="mt-16">
            <Eyebrow>THE YEAR AT A GLANCE</Eyebrow>
            <h2 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">Best months for every place</h2>
            <p className="mt-3 text-sm text-ink/60">Red marks the months with the most reliable weather.</p>
            <div className="mt-6 overflow-hidden rounded-[2rem] border border-ink/10 bg-white">
              <div className="hidden grid-cols-[minmax(10rem,1fr)_2fr] gap-4 border-b border-ink/10 bg-snow px-5 py-3 text-xs font-bold text-ink/60 sm:grid">
                <span>Place</span>
                <span className="grid grid-cols-12 text-center">{MONTHS.map((m) => <span key={m}>{m}</span>)}</span>
              </div>
              {byRegion.map((d) => (
                <Link key={d.slug} href={`/destinations/${d.slug}`} className="grid gap-2 border-b border-ink/5 px-5 py-3.5 transition last:border-0 hover:bg-snow sm:grid-cols-[minmax(10rem,1fr)_2fr] sm:items-center sm:gap-4">
                  <span className="flex items-center justify-between gap-2">
                    <span><b>{d.name}</b> <span className="text-xs text-ink/50">{d.region}</span></span>
                    <ArrowUpRight size={15} className="text-ink/40 sm:hidden" />
                  </span>
                  <MonthBar months={d.months} size="lg" />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
