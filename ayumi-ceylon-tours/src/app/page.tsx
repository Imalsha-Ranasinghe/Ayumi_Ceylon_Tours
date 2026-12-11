import Link from "next/link";
import { ArrowUpRight, Heart, Languages, Route } from "lucide-react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import TripPlanner from "@/components/trip-planner";
import { destinations, trips, IMG } from "@/lib/data";

const perks = [
  [Heart, "Made for you", "Every day is planned around your interests and pace.", "#FF6B5B", "#FFECE8"],
  [Route, "Private journeys", "Your own route, guide and driver. Change anything.", "#12B5A6", "#DDF6F3"],
  [Languages, "One local team", "Help before and during your trip, from arrival to departure.", "#FFA800", "#FFF3D1"],
] as const;

export default function Home() {
  return (
    <>
      <style>{`@keyframes slide{to{transform:translateX(-50%)}}`}</style>
      <SiteNav />
      <main className="overflow-hidden bg-white text-[#12313B]">
        <section className="relative bg-gradient-to-br from-[#bbbcf8] via-[#d4ffd2] to-[#f9fcd2] px-[6%] pb-20 pt-36">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold shadow">
                <span className="size-2.5 rounded-full bg-[#2DB57A]" /> Private tours across Sri Lanka
              </span>
              <h1 className="mt-6 text-[clamp(3.2rem,8vw,7rem)] font-extrabold leading-[.95] tracking-[-.05em]">
                A little island.{" "}
                <span className="bg-gradient-to-r from-[#FF6B5B] via-[#FFA800] to-[#12B5A6] bg-clip-text text-transparent">A whole world.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#12313B]/75">
                Ride the tea-country railway, wander through living history and find your own quiet stretch of the Indian Ocean.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#planner" className="inline-flex min-h-14 items-center gap-2 rounded-full bg-[#FF6B5B] px-8 font-bold text-white shadow-xl shadow-[#FF6B5B]/30 transition hover:-translate-y-1">Plan my trip <ArrowUpRight size={18} /></a>
                <Link href="/destinations" className="inline-flex min-h-14 items-center rounded-full bg-white px-8 font-bold shadow transition hover:-translate-y-1">Explore places</Link>
              </div>
            </div>
            <div className="relative grid h-[460px] grid-cols-2 gap-4 sm:h-[560px]">
              <div className="row-span-2 rotate-[-3deg] overflow-hidden rounded-[2rem] shadow-2xl"><div className="h-full bg-cover bg-center" style={{ backgroundImage: `url(${IMG.sigiriya})` }} /></div>
              <div className="rotate-[3deg] overflow-hidden rounded-[2rem] shadow-2xl"><div className="h-full bg-cover bg-center" style={{ backgroundImage: `url(${IMG.ella})` }} /></div>
              <div className="rotate-[-2deg] overflow-hidden rounded-[2rem] shadow-2xl"><div className="h-full bg-cover bg-center" style={{ backgroundImage: `url(${IMG.mirissa})` }} /></div>
              <span className="absolute -left-2 top-10 rotate-[-8deg] rounded-full bg-[#FFC83D] px-5 py-2 text-sm font-extrabold shadow-lg">8 UNESCO sites</span>
              <span className="absolute bottom-8 right-0 rotate-[6deg] rounded-full bg-white px-5 py-2 text-sm font-extrabold shadow-lg">Tea · Beaches · Wildlife</span>
            </div>
          </div>
        </section>

        <div className="overflow-hidden bg-[#12313B] py-4 text-white" aria-hidden>
          <div className="flex w-max gap-10 text-xl font-extrabold" style={{ animation: "slide 25s linear infinite" }}>
            {[...destinations, ...destinations, ...destinations, ...destinations].map((d, i) => <span key={i} style={{ color: d.color }}>{d.name} ✦</span>)}
          </div>
        </div>

        <section className="mx-auto max-w-7xl px-[6%] py-24">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="text-5xl font-extrabold tracking-tight sm:text-6xl">Places to fall in love with</h2>
            <Link href="/destinations" className="hidden font-bold text-[#FF6B5B] sm:block">See all →</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((d) => (
              <Link key={d.slug} href={`/destinations/${d.slug}`} style={{ background: d.soft }} className="group rounded-[2rem] p-3 transition hover:-translate-y-2 hover:shadow-2xl">
                <div className="h-64 overflow-hidden rounded-[1.5rem]"><div className="h-full bg-cover bg-center transition duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${d.img})` }} /></div>
                <div className="p-4">
                  <p className="text-xs font-bold" style={{ color: d.color }}>{d.tag}</p>
                  <h3 className="mt-1 text-3xl font-extrabold tracking-tight">{d.name}</h3>
                  <p className="mt-1 text-sm text-[#12313B]/70">Best: {d.best} · {d.stay}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-[#E6F8F5] px-[6%] py-24">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-10 text-5xl font-extrabold tracking-tight sm:text-6xl">Journeys, ready to shape</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {trips.slice(0, 2).map((t) => (
                <Link key={t.slug} href="/trips" className="group relative block min-h-[340px] overflow-hidden rounded-[2rem] shadow-lg">
                  <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${t.img})` }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <span style={{ background: t.color }} className="absolute left-5 top-5 rounded-full px-4 py-1.5 text-sm font-bold text-white">{t.days} days</span>
                  <div className="absolute bottom-6 left-6 text-white"><h3 className="text-3xl font-extrabold">{t.name}</h3><p className="text-white/85">{t.about}</p></div>
                </Link>
              ))}
            </div>
            <Link href="/trips" className="mt-8 inline-flex items-center gap-2 font-bold text-[#12B5A6]">See all trips <ArrowUpRight size={18} /></Link>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-5 px-[6%] py-24 md:grid-cols-3">
          {perks.map(([Icon, title, text, c, s]) => (
            <div key={title} style={{ background: s }} className="rounded-[2rem] p-8">
              <span style={{ background: c }} className="grid size-14 place-items-center rounded-2xl text-white"><Icon size={26} /></span>
              <h3 className="mt-6 text-2xl font-extrabold">{title}</h3>
              <p className="mt-2 leading-7 text-[#12313B]/70">{text}</p>
            </div>
          ))}
        </section>

        <section id="planner" className="scroll-mt-20 bg-gradient-to-br from-[#FFF3D1] via-[#FFECE8] to-[#DDF6F3] px-[6%] py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-5xl font-extrabold tracking-tight sm:text-6xl">Plan your trip</h2>
            <p className="mb-10 mt-3 text-lg text-[#12313B]/70">Three quick choices and we will reply with a suggested plan.</p>
            <TripPlanner />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}