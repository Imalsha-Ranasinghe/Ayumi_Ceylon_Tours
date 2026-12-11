import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { destinations } from "@/lib/data";

export const metadata = { title: "Destinations | Ayumi Ceylon Tours" };

export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="bg-gradient-to-b from-[#FFF6E5] to-white px-[6%] pb-24 pt-40 text-[#12313B]">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-6xl font-extrabold tracking-tight sm:text-8xl">Destinations</h1>
          <p className="mt-3 text-xl text-[#12313B]/60">Pick a place and build your journey around it.</p>
          <div className="mt-14 space-y-6">
            {destinations.map((d, i) => (
              <Link key={d.slug} href={`/destinations/${d.slug}`} style={{ background: d.soft }} className="group grid overflow-hidden rounded-[2.5rem] p-3 transition hover:-translate-y-1 hover:shadow-2xl md:grid-cols-2">
                <div className={`h-72 overflow-hidden rounded-[2rem] md:h-96 ${i % 2 ? "md:order-2" : ""}`}>
                  <div className="h-full bg-cover bg-center transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${d.img})` }} />
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <span style={{ background: d.color }} className="w-fit rounded-full px-4 py-1.5 text-sm font-bold text-white">{d.region}</span>
                  <h2 className="mt-4 text-5xl font-extrabold tracking-tight">{d.name}</h2>
                  <p className="mt-1 font-semibold" style={{ color: d.color }}>{d.tag}</p>
                  <p className="mt-4 max-w-md leading-8 text-[#12313B]/75">{d.overview.split(". ")[0]}.</p>
                  <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays size={16} /> {d.best}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock size={16} /> {d.stay}</span>
                  </div>
                  <span style={{ color: d.color }} className="mt-6 inline-flex items-center gap-2 font-bold">See full details <ArrowUpRight size={18} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}