import Link from "next/link";
import { ArrowDown, ArrowUpRight, Heart, Languages, Route } from "lucide-react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { destinations, featured, japanHolidays, trips, IMG } from "@/lib/data";

const featuredPlaces = featured.map((slug) => destinations.find((d) => d.slug === slug)!).filter(Boolean);

const japanPerks = [
  ["Trips sized for your holiday", "Six to eight-day routes built around Golden Week, Obon, Silver Week and the New Year, with the region that has the best weather at that time.", "/when-to-go"],
  ["Clear plans in simple English", "A written day-by-day plan and a clear personal quote, so nothing is lost in translation.", "/plan"],
  ["Comforts that matter", "Ask for milder food, rooms with a bathtub, shorter driving days or a Japanese-speaking guide where available.", "/plan"],
  ["Buddhist heritage, explained", "Visit sacred sites with a guide who explains the customs, and know the temple etiquette before you go.", "/japan-guide"],
] as const;
import { Eyebrow, PlaneIcon, PlaneTrail } from "@/components/brand-plane";

const perks = [
  [Heart, "Made for you", "Every day is planned around your interests and pace.", "#E23A44", "#FDEDEE"],
  [Route, "Private journeys", "Your own route, guide and driver. Change anything.", "#0B1F6E", "#EEF1FA"],
  [Languages, "One local team", "Help before and during your trip, from arrival to departure.", "#C81E28", "#FDEDEE"],
] as const;

export const metadata = {
  title: "Sri Lanka Tours | Ayumi Ceylon Tours",
  description: "Explore Sri Lanka's heritage, tea country, wildlife and beaches on a private journey planned around you.",
};

export default function Home() {
  return (
    <>
      <SiteNav />
      <main className="overflow-hidden bg-white text-ink">
        <section className="relative isolate px-[6%] pb-20 pt-32 sm:pt-40">
          {/* Background photo */}
          <div
            className="absolute inset-0 -z-20 bg-cover bg-center"
            style={{ backgroundImage: "url(/images/sl-hero.jpg)" }}
          />
          {/* Light overlay so the dark text stays readable */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/80 via-white/55 to-white/20 sm:bg-gradient-to-r" />

          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div className="relative">
              {/* Flight path from the logo, flying out toward the photos */}
              <PlaneTrail className="pointer-events-none text-navy absolute -top-16 right-0 hidden w-56 sm:block lg:-right-16 lg:w-72" />
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold shadow-sm">
                <PlaneIcon size={15} className="text-red" /> Private tours across Sri Lanka
              </span>
              <h1 className="mt-6 text-balance text-[clamp(3rem,7.5vw,6.5rem)] font-extrabold leading-[1.04] tracking-[-.055em]">
                A little island.{" "}
                <span className="text-red">A whole world.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-ink/75 font-bold">
                Ride the tea-country railway, wander through living history and find your own quiet stretch of the Indian Ocean.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="/plan" className="inline-flex min-h-14 items-center gap-2 rounded-full bg-navy px-7 font-bold text-white shadow-xl shadow-navy/25 transition hover:-translate-y-1 hover:bg-red">
                  Plan my trip <PlaneIcon size={19} />
                </a>
                <Link href="/destinations" className="inline-flex min-h-14 items-center gap-2 rounded-full bg-white px-7 font-bold shadow-sm transition hover:-translate-y-1">
                  Explore places <ArrowDown size={17} />
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-2 text-xs font-bold text-ink/75">
                {["UNESCO heritage", "Tea trains", "Safari", "Beaches", "Ayurveda"].map((tag) => (
                  <span key={tag} className="rounded-full border border-white/80 bg-white/50 px-3 py-2">{tag}</span>
                ))}
              </div>
            </div>
            <div className="relative grid h-[400px] grid-cols-2 gap-3 sm:h-[540px] sm:gap-4">
              <div className="row-span-2 rotate-[-2deg] overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl sm:rounded-[2.5rem]">
                <div className="h-full bg-cover bg-center transition duration-700 hover:scale-105" style={{ backgroundImage: `url(${IMG.sigiriya})` }} />
              </div>
              <div className="rotate-[2deg] overflow-hidden rounded-[2rem] border-4 border-white shadow-xl sm:rounded-[2.5rem]">
                <div className="h-full bg-cover bg-center transition duration-700 hover:scale-105" style={{ backgroundImage: `url(${IMG.ella})` }} />
              </div>
              <div className="rotate-[-1deg] overflow-hidden rounded-[2rem] border-4 border-white shadow-xl sm:rounded-[2.5rem]">
                <div className="h-full bg-cover bg-center transition duration-700 hover:scale-105" style={{ backgroundImage: `url(${IMG.mirissa})` }} />
              </div>
              <span className="absolute -left-2 top-8 rotate-[-7deg] rounded-full bg-red px-4 py-2 text-sm font-extrabold text-white shadow-lg sm:left-0 sm:px-5">8 UNESCO sites</span>
              <span className="absolute bottom-6 right-0 rotate-[4deg] rounded-full bg-white px-4 py-2 text-xs font-extrabold shadow-lg sm:px-5 sm:text-sm">Tea, sea and wildlife</span>
            </div>
          </div>
        </section>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 bg-navy-deep px-5 py-5 text-sm font-extrabold text-white sm:gap-x-12 sm:text-base">
          {featuredPlaces.map((destination) => (
            <Link key={destination.slug} href={`/destinations/${destination.slug}`} className="transition hover:text-blush-200">
              {destination.name} <PlaneIcon size={14} className="ml-1 inline text-red" />
            </Link>
          ))}
        </div>

        <section className="mx-auto max-w-7xl px-[6%] py-20 sm:py-24">
          <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-11 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>CHOOSE YOUR DESTINATION</Eyebrow>
              <h2 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">Places to fall in love with</h2>
            </div>
            <Link href="/destinations" className="inline-flex items-center gap-2 font-bold text-navy hover:text-red">See every destination <ArrowUpRight size={18} /></Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPlaces.map((destination) => (
              <Link key={destination.slug} href={`/destinations/${destination.slug}`} style={{ background: destination.soft }} className="group rounded-[2rem] p-3 transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="h-60 overflow-hidden rounded-[1.5rem] sm:h-64"><div className="h-full bg-cover bg-center transition duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${destination.img})` }} /></div>
                <div className="p-4">
                  <p className="text-xs font-bold" style={{ color: destination.color }}>{destination.tag}</p>
                  <h3 className="mt-1 text-3xl font-extrabold tracking-tight">{destination.name}</h3>
                  <p className="mt-2 text-sm text-ink/70">Best: {destination.best} | {destination.stay}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-mist px-[6%] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <Eyebrow>TRIPS BY THEME</Eyebrow>
            <div className="mb-9 flex flex-col justify-between gap-4 sm:mb-11 sm:flex-row sm:items-end">
              <h2 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">Journeys, ready to shape</h2>
              <Link href="/trips" className="inline-flex items-center gap-2 font-bold text-navy hover:text-red">Browse all trips <ArrowUpRight size={18} /></Link>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {trips.slice(0, 2).map((trip) => (
                <Link key={trip.slug} href="/trips" className="group relative block min-h-[320px] overflow-hidden rounded-[2rem] shadow-lg sm:min-h-[360px]">
                  <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${trip.img})` }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <span style={{ background: trip.color }} className="absolute left-5 top-5 rounded-full px-4 py-1.5 text-sm font-bold text-white">{trip.days} days</span>
                  <div className="absolute bottom-6 left-6 right-6 text-white"><h3 className="text-3xl font-extrabold">{trip.name}</h3><p className="mt-1 text-sm text-white/85 sm:text-base">{trip.about}</p></div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-navy-deep px-[6%] py-20 text-white sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="mb-2 inline-flex items-center gap-2 text-sm font-bold tracking-[.15em] text-blush-200">
                  <span aria-hidden="true" className="grid size-5 place-items-center rounded-sm bg-white"><span className="size-2.5 rounded-full bg-red-deep" /></span>
                  MADE FOR TRAVELLERS FROM JAPAN
                </p>
                <h2 className="max-w-3xl text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">A short holiday, planned with care</h2>
              </div>
              <Link href="/japan-guide" className="inline-flex min-h-12 shrink-0 items-center gap-2 self-start rounded-full bg-red px-6 font-bold text-white transition hover:-translate-y-0.5 lg:self-auto">Read the Japan travel guide <ArrowUpRight size={17} /></Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {japanPerks.map(([title, text, href]) => (
                <Link key={title} href={href} className="group rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-white/10">
                  <PlaneIcon size={22} className="text-red" />
                  <h3 className="mt-4 text-xl font-extrabold">{title}</h3>
                  <p className="mb-0 mt-2 text-sm leading-6 text-white/70">{text}</p>
                </Link>
              ))}
            </div>
            <div className="mt-10 rounded-3xl bg-white p-5 text-ink sm:p-6">
              <p className="font-extrabold">Which holiday are you travelling in?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {japanHolidays.map((h) => (
                  <Link key={h.id} href={`/when-to-go#${h.id}`} className="rounded-full bg-mist px-4 py-2.5 text-sm font-bold transition hover:bg-red hover:text-white">
                    {h.name} <span className="font-semibold opacity-60">{h.when}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-5 px-[6%] py-20 md:grid-cols-3 sm:py-24">
          {perks.map(([Icon, title, text, color, soft]) => (
            <article key={title} style={{ background: soft }} className="rounded-[2rem] p-7 sm:p-8">
              <span style={{ background: color }} className="grid size-14 place-items-center rounded-2xl text-white"><Icon size={26} /></span>
              <h3 className="mt-6 text-2xl font-extrabold">{title}</h3>
              <p className="mt-2 leading-7 text-ink/70">{text}</p>
            </article>
          ))}
        </section>

        <section id="about" className="bg-snow px-[6%] py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative min-h-[300px] overflow-hidden rounded-[2rem] shadow-xl sm:min-h-[420px]">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${IMG.tea})` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
              <p className="absolute bottom-6 left-6 right-6 mb-0 text-2xl font-extrabold text-white sm:text-3xl">A small island, many ways to explore.</p>
            </div>
            <div>
              <Eyebrow>ABOUT US</Eyebrow>
              <h2 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">Travel Sri Lanka with a local team</h2>
              <p className="mt-5 text-base leading-8 text-ink/70">We create private journeys that bring together Sri Lanka&apos;s ancient places, green highlands, wildlife and coastline. Our local team helps shape each route around your interests, travel dates and preferred pace.</p>
              <p className="mt-4 text-base leading-8 text-ink/70">From the first idea to the final itinerary, we make it easier to explore the island in a way that feels personal and unhurried.</p>
              <Link href="/plan" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-6 font-bold text-white transition hover:-translate-y-0.5 hover:bg-red">Plan a trip with us <PlaneIcon size={18} /></Link>
            </div>
          </div>
        </section>

        <section className="bg-snow px-[6%] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <Eyebrow>BEFORE YOU GO</Eyebrow>
            <h2 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">A few useful things to know</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <article className="rounded-3xl bg-white p-6 shadow-sm"><h3 className="font-extrabold">Entry requirements</h3><p className="mt-2 text-sm leading-6 text-ink/70">Visa and ETA rules can change. Check the latest official information before departure.</p><a className="mt-3 inline-block text-sm font-bold text-navy underline underline-offset-4" href="https://www.eta.gov.lk/" target="_blank" rel="noreferrer">Official Sri Lanka ETA site</a></article>
              <article className="rounded-3xl bg-white p-6 shadow-sm"><h3 className="font-extrabold">Travel advice</h3><p className="mt-2 text-sm leading-6 text-ink/70">Review your government travel advice and local guidance before your trip.</p><a className="mt-3 inline-block text-sm font-bold text-navy underline underline-offset-4" href="https://www.anzen.mofa.go.jp/info/pcinfectionspothazardinfo_006.html" target="_blank" rel="noreferrer">Japan MOFA travel advice</a></article>
              <article className="rounded-3xl bg-white p-6 shadow-sm"><h3 className="font-extrabold">Getting around</h3><p className="mt-2 text-sm leading-6 text-ink/70">Combine scenic rail journeys and private transfers to make the most of your route.</p><Link className="mt-3 inline-block text-sm font-bold text-navy underline underline-offset-4" href="/trips">Explore sample trips</Link></article>
              <article className="rounded-3xl bg-white p-6 shadow-sm"><h3 className="font-extrabold">Plan with our local team</h3><p className="mt-2 text-sm leading-6 text-ink/70">We can help you choose stops, travel times and a pace that suits you.</p><a className="mt-3 inline-block text-sm font-bold text-navy underline underline-offset-4" href="/plan">Share your trip ideas</a></article>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-[6%] py-20 sm:py-24">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">Questions before you travel</h2>
          <div className="mt-7 divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-white px-5 sm:px-7">
            <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">Do you have Japanese-speaking guides?<span className="text-xl text-red-deep transition group-open:rotate-45">+</span></summary><p className="mb-0 mt-3 max-w-3xl text-sm leading-7 text-ink/70">Our tours are run in English. If you would prefer a Japanese-speaking guide, choose that option in the planner and we will check availability for your dates.</p></details>
            <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">How many days do I need?<span className="text-xl text-red-deep transition group-open:rotate-45">+</span></summary><p className="mb-0 mt-3 max-w-3xl text-sm leading-7 text-ink/70">Six to eight days is enough for the highlights of one or two regions, which suits most Japanese holidays. With ten days or more you can combine ancient cities, tea country and the coast.</p></details>
            <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">Is the food very spicy?<span className="text-xl text-red-deep transition group-open:rotate-45">+</span></summary><p className="mb-0 mt-3 max-w-3xl text-sm leading-7 text-ink/70">Sri Lankan curries can be spicy, but most dishes can be made milder. Tell us in the planner and we will pass your preference to hotels and restaurants.</p></details>
            <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">Can I change a sample itinerary?<span className="text-xl text-red-deep transition group-open:rotate-45">+</span></summary><p className="mb-0 mt-3 max-w-3xl text-sm leading-7 text-ink/70">Yes. These are private journeys, so we can adjust destinations, nights and travel pace together.</p></details>
            <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">How is the trip price decided?<span className="text-xl text-red-deep transition group-open:rotate-45">+</span></summary><p className="mb-0 mt-3 max-w-3xl text-sm leading-7 text-ink/70">We prepare a personal quote based on your dates, group size, accommodation preferences and route.</p></details>
            <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">Where can I check entry requirements?<span className="text-xl text-red-deep transition group-open:rotate-45">+</span></summary><p className="mb-0 mt-3 max-w-3xl text-sm leading-7 text-ink/70">ETA and visa requirements may change. Check the official Sri Lanka ETA site and current travel advice before departure.</p></details>
            <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">How do I send my trip request?<span className="text-xl text-red-deep transition group-open:rotate-45">+</span></summary><p className="mb-0 mt-3 max-w-3xl text-sm leading-7 text-ink/70">Choose your preferences in the planner and open the prepared email. If your email app does not open, copy the request instead.</p></details>
          </div>
        </section>


      </main>
      <SiteFooter />
    </>
  );
}
