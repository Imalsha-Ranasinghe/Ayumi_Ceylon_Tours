import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock, Lightbulb, MapPin, Navigation } from "lucide-react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { destinations, distanceKm, japanHolidays } from "@/lib/data";
import { photoCredits } from "@/lib/credits";
import { MonthBar } from "@/components/month-bar";
import { SaveButton } from "@/components/shortlist";
import { PlaneIcon } from "@/components/brand-plane";

export const generateStaticParams = () => destinations.map((destination) => ({ slug: destination.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);
  return { title: destination ? `${destination.name} Travel Guide | Sri Lanka Tours` : "Destination Guide | Sri Lanka Tours" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);
  if (!destination) notFound();

  // The three closest places, so "nearby" really is nearby
  const others = destinations
    .filter((item) => item.slug !== destination.slug)
    .map((item) => ({ item, km: distanceKm(destination, item) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, 3);
  const holidays = japanHolidays.filter((h) => (h.picks as readonly string[]).includes(destination.slug));
  const credit = photoCredits[destination.slug];
  const d = 0.07;
  const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${destination.lng - d},${destination.lat - d * 0.75},${destination.lng + d},${destination.lat + d * 0.75}&layer=mapnik&marker=${destination.lat},${destination.lng}`;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${destination.name} Sri Lanka`)}`;

  return (
    <>
      <SiteNav />
      <main className="bg-gradient-to-b from-mist via-white to-white text-ink">
        <section className="px-[4%] pb-8 pt-28 sm:pt-32">
          <div className="mx-auto max-w-7xl">
            <Link href="/destinations" className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-navy transition hover:gap-3"><ArrowLeft size={16} />Back to destinations</Link>
            <div className="relative flex min-h-[55svh] items-end overflow-hidden rounded-[2rem] bg-cover bg-center p-7 shadow-xl sm:min-h-[64svh] sm:rounded-[2.5rem] sm:p-12" style={{ backgroundImage: `url(${destination.img})` }}>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/10 to-transparent" />
              <div className="relative max-w-3xl text-white">
                <span className="rounded-full px-4 py-1.5 text-sm font-bold" style={{ background: destination.color }}>{destination.region}</span>
                <h1 className="mt-5 text-6xl font-extrabold tracking-tight sm:text-8xl">{destination.name}</h1>
                <p className="mt-2 text-lg text-white/90 sm:text-2xl">{destination.tag}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/plan?destination=${destination.slug}`} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-bold text-ink transition hover:-translate-y-0.5">Add this place to my trip <PlaneIcon size={18} className="text-red" /></Link>
                  <SaveButton slug={destination.slug} name={destination.name} variant="full" />
                  <a href={mapUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 bg-white/15 px-5 font-bold text-white backdrop-blur transition hover:bg-white/25"><MapPin size={17} />Google Maps</a>
                </div>
              </div>
              {credit && (
                <a href={credit.source} target="_blank" rel="noreferrer" className="absolute bottom-3 right-4 text-[10px] text-white/70 hover:text-white">
                  Photo: {credit.artist} ({credit.license})
                </a>
              )}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-[6%] py-10 lg:grid-cols-[1.55fr_.8fr] lg:gap-14">
          <div>
            <div className="flex flex-wrap gap-2 text-xs font-bold text-navy">
              <a href="#overview" className="rounded-full bg-mist px-4 py-2">Overview</a>
              <a href="#highlights" className="rounded-full bg-mist px-4 py-2">Things to do</a>
              <a href="#japan" className="rounded-full bg-mist px-4 py-2">From Japan</a>
              <a href="#tips" className="rounded-full bg-mist px-4 py-2">Travel tips</a>
              <a href="#map" className="rounded-full bg-mist px-4 py-2">Map</a>
            </div>

            <section id="overview" className="scroll-mt-28 pt-8">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[.15em] text-red-deep"><PlaneIcon size={14} className="text-red" />ABOUT THIS PLACE</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Why visit {destination.name}</h2>
              <p className="mt-4 text-base leading-8 text-ink/75 sm:text-lg">{destination.overview}</p>
              <p className="mt-5 text-sm leading-7 text-ink/75"><b>Getting there:</b> {destination.getting}</p>
            </section>

            <section id="japan" className="scroll-mt-28 pt-8">
              <div className="rounded-3xl border-2 border-red/20 bg-white p-6 sm:p-7">
                <p className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[.15em] text-red-deep">
                  <span aria-hidden="true" className="grid size-5 place-items-center rounded-sm border border-ink/15 bg-white"><span className="size-2.5 rounded-full bg-red-deep" /></span>
                  FOR TRAVELLERS FROM JAPAN
                </p>
                <p className="mb-0 mt-3 leading-7 text-ink/80">{destination.japan}</p>
                {holidays.length > 0 && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span className="text-ink/60">A good fit for:</span>
                    {holidays.map((h) => <Link key={h.id} href={`/when-to-go#${h.id}`} className="rounded-full bg-blush px-3 py-1.5 text-red-deep hover:bg-red hover:text-white">{h.name}</Link>)}
                  </div>
                )}
              </div>
            </section>

            <section id="highlights" className="scroll-mt-28 pt-12">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[.15em] text-red-deep"><PlaneIcon size={14} className="text-red" />SEE, EXPLORE AND EXPERIENCE</p>
              <h2 className="mb-5 mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Things to do in {destination.name}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {destination.todo.map(([title, description], index) => (
                  <article key={title} style={{ background: destination.soft }} className="rounded-3xl p-5 sm:p-6">
                    <span style={{ background: destination.color }} className="grid size-9 place-items-center rounded-full text-sm font-extrabold text-white">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-ink/70">{description}</p>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${title} ${destination.name} Sri Lanka`)}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-navy underline underline-offset-4">Find it on the map <ArrowUpRight size={14} /></a>
                  </article>
                ))}
              </div>
            </section>

            <section id="tips" className="scroll-mt-28 pt-12">
              <h2 className="flex items-center gap-2 text-3xl font-extrabold tracking-tight sm:text-4xl"><Lightbulb style={{ color: destination.color }} />What to know before you go</h2>
              <ul className="mt-5 space-y-3">
                {destination.tips.map((tip) => <li key={tip} className="flex gap-3 rounded-2xl border border-ink/10 bg-white px-5 py-4 text-sm font-medium leading-6"><span className="mt-2 size-2 shrink-0 rounded-full" style={{ background: destination.color }} />{tip}</li>)}
              </ul>
            </section>

            <section id="map" className="scroll-mt-28 pt-12">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Where it is</h2>
              <div className="mt-5 overflow-hidden rounded-3xl border border-ink/10 bg-mist">
                <iframe title={`Map of ${destination.name}`} src={osmUrl} loading="lazy" className="h-80 w-full border-0" />
              </div>
              <p className="mt-2 text-xs text-ink/50">Map data © <a className="underline" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors.</p>
            </section>
          </div>

          <aside className="h-fit lg:sticky lg:top-28">
            <div className="rounded-[2rem] border border-ink/5 bg-white p-6 shadow-xl sm:p-7">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[.15em] text-red-deep"><PlaneIcon size={14} className="text-red" />HELPFUL TRIP DETAILS</p>
              <h2 className="mt-2 text-2xl font-extrabold">At a glance</h2>
              <div className="mt-5 space-y-5">
                <p className="flex items-start gap-3"><CalendarDays size={19} className="mt-0.5 shrink-0" style={{ color: destination.color }} /><span className="text-sm leading-6"><b>Best time to visit</b><br />{destination.best}</span></p>
                <div className="pl-8"><MonthBar months={destination.months} size="lg" /></div>
                <p className="flex items-start gap-3"><Clock size={19} className="mt-0.5 shrink-0" style={{ color: destination.color }} /><span className="text-sm leading-6"><b>Suggested stay</b><br />{destination.stay}</span></p>
                <p className="flex items-start gap-3"><MapPin size={19} className="mt-0.5 shrink-0" style={{ color: destination.color }} /><span className="text-sm leading-6"><b>Region</b><br />{destination.region}</span></p>
                <p className="flex items-start gap-3"><Navigation size={19} className="mt-0.5 shrink-0" style={{ color: destination.color }} /><span className="text-sm leading-6"><b>Getting there</b><br />{destination.getting}</span></p>
              </div>
              <Link href={`/plan?destination=${destination.slug}`} className="mt-7 flex min-h-14 items-center justify-center gap-2 rounded-full bg-navy px-4 text-center text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-red">Plan this stop <PlaneIcon size={18} /></Link>
              <p className="mb-0 mt-3 text-center text-xs leading-5 text-ink/50">Travel times and services may vary by season and local conditions.</p>
            </div>
          </aside>
        </section>

        <section className="mx-auto max-w-7xl px-[6%] pb-20 pt-12 sm:pb-24">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div><p className="mb-1 inline-flex items-center gap-2 text-xs font-bold tracking-[.15em] text-red-deep"><PlaneIcon size={14} className="text-red" />BUILD YOUR ROUTE</p><h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Places to visit nearby</h2></div>
            <Link href="/destinations" className="hidden text-sm font-bold text-navy items-center gap-1 sm:inline-flex">All destinations <ArrowUpRight size={16} /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {others.map(({ item: place, km }) => (
              <Link key={place.slug} href={`/destinations/${place.slug}`} className="group relative block h-52 overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${place.img})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                <span className="absolute bottom-4 left-5 text-white"><span className="block text-xs font-bold text-white/80">About {Math.round(km / 5) * 5 || 5} km in a straight line</span><span className="text-2xl font-extrabold">{place.name}</span></span>
                <ArrowUpRight size={20} className="absolute bottom-5 right-5 text-white transition group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
