import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock, Lightbulb, MapPin, Navigation } from "lucide-react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { destinations } from "@/lib/data";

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

  const others = destinations.filter((item) => item.slug !== destination.slug);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${destination.name} Sri Lanka`)}`;

  return (
    <>
      <SiteNav />
      <main className="bg-gradient-to-b from-[#E9F7F3] via-white to-white text-[#12313B]">
        <section className="px-[4%] pb-8 pt-28 sm:pt-32">
          <div className="mx-auto max-w-7xl">
            <Link href="/destinations" className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-[#087F78] transition hover:gap-3"><ArrowLeft size={16} />Back to destinations</Link>
            <div className="relative flex min-h-[55svh] items-end overflow-hidden rounded-[2rem] bg-cover bg-center p-7 shadow-xl sm:min-h-[64svh] sm:rounded-[2.5rem] sm:p-12" style={{ backgroundImage: `url(${destination.img})` }}>
              <div className="absolute inset-0 bg-gradient-to-t from-[#092932]/80 via-[#092932]/10 to-transparent" />
              <div className="relative max-w-3xl text-white">
                <span className="rounded-full px-4 py-1.5 text-sm font-bold" style={{ background: destination.color }}>{destination.region}</span>
                <h1 className="mt-5 text-6xl font-extrabold tracking-tight sm:text-8xl">{destination.name}</h1>
                <p className="mt-2 text-lg text-white/90 sm:text-2xl">{destination.tag}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/?destination=${destination.slug}#planner`} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-bold text-[#12313B] transition hover:-translate-y-0.5">Add this place to my trip <ArrowUpRight size={17} /></Link>
                  <a href={mapUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 bg-white/15 px-5 font-bold text-white backdrop-blur transition hover:bg-white/25"><MapPin size={17} />View map</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-[6%] py-10 lg:grid-cols-[1.55fr_.8fr] lg:gap-14">
          <div>
            <div className="flex flex-wrap gap-2 text-xs font-bold text-[#087F78]">
              <a href="#overview" className="rounded-full bg-[#E6F8F5] px-4 py-2">Overview</a>
              <a href="#highlights" className="rounded-full bg-[#E6F8F5] px-4 py-2">Things to do</a>
              <a href="#tips" className="rounded-full bg-[#E6F8F5] px-4 py-2">Travel tips</a>
            </div>

            <section id="overview" className="scroll-mt-28 pt-8">
              <p className="text-xs font-bold tracking-[.15em] text-[#12A99B]">ABOUT THIS PLACE</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Why visit {destination.name}</h2>
              <p className="mt-4 text-base leading-8 text-[#12313B]/75 sm:text-lg">{destination.overview}</p>
              <p className="mt-5 text-sm leading-7 text-[#12313B]/75"><b>Getting there:</b> {destination.getting}</p>
            </section>

            <section id="highlights" className="scroll-mt-28 pt-12">
              <p className="text-xs font-bold tracking-[.15em] text-[#12A99B]">SEE, EXPLORE AND EXPERIENCE</p>
              <h2 className="mb-5 mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Things to do in {destination.name}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {destination.todo.map(([title, description], index) => (
                  <article key={title} style={{ background: destination.soft }} className="rounded-3xl p-5 sm:p-6">
                    <span style={{ background: destination.color }} className="grid size-9 place-items-center rounded-full text-sm font-extrabold text-white">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#12313B]/70">{description}</p>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${title} ${destination.name} Sri Lanka`)}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#087F78] underline underline-offset-4">Find it on the map <ArrowUpRight size={14} /></a>
                  </article>
                ))}
              </div>
            </section>

            <section id="tips" className="scroll-mt-28 pt-12">
              <h2 className="flex items-center gap-2 text-3xl font-extrabold tracking-tight sm:text-4xl"><Lightbulb style={{ color: destination.color }} />What to know before you go</h2>
              <ul className="mt-5 space-y-3">
                {destination.tips.map((tip) => <li key={tip} className="flex gap-3 rounded-2xl border border-[#12313B]/10 bg-white px-5 py-4 text-sm font-medium leading-6"><span className="mt-2 size-2 shrink-0 rounded-full" style={{ background: destination.color }} />{tip}</li>)}
              </ul>
            </section>
          </div>

          <aside className="h-fit lg:sticky lg:top-28">
            <div className="rounded-[2rem] border border-[#12313B]/5 bg-white p-6 shadow-xl sm:p-7">
              <p className="text-xs font-bold tracking-[.15em] text-[#12A99B]">HELPFUL TRIP DETAILS</p>
              <h2 className="mt-2 text-2xl font-extrabold">At a glance</h2>
              <div className="mt-5 space-y-5">
                <p className="flex items-start gap-3"><CalendarDays size={19} className="mt-0.5 shrink-0" style={{ color: destination.color }} /><span className="text-sm leading-6"><b>Best time to visit</b><br />{destination.best}</span></p>
                <p className="flex items-start gap-3"><Clock size={19} className="mt-0.5 shrink-0" style={{ color: destination.color }} /><span className="text-sm leading-6"><b>Suggested stay</b><br />{destination.stay}</span></p>
                <p className="flex items-start gap-3"><MapPin size={19} className="mt-0.5 shrink-0" style={{ color: destination.color }} /><span className="text-sm leading-6"><b>Region</b><br />{destination.region}</span></p>
                <p className="flex items-start gap-3"><Navigation size={19} className="mt-0.5 shrink-0" style={{ color: destination.color }} /><span className="text-sm leading-6"><b>Getting there</b><br />{destination.getting}</span></p>
              </div>
              <Link href={`/?destination=${destination.slug}#planner`} style={{ background: destination.color }} className="mt-7 flex min-h-14 items-center justify-center gap-2 rounded-full px-4 text-center text-sm font-bold text-white transition hover:-translate-y-0.5">Plan this stop <ArrowUpRight size={17} /></Link>
              <p className="mb-0 mt-3 text-center text-xs leading-5 text-[#12313B]/50">Travel times and services may vary by season and local conditions.</p>
            </div>
          </aside>
        </section>

        <section className="mx-auto max-w-7xl px-[6%] pb-20 pt-12 sm:pb-24">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div><p className="mb-1 text-xs font-bold tracking-[.15em] text-[#12A99B]">BUILD YOUR ROUTE</p><h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Places to visit nearby</h2></div>
            <Link href="/destinations" className="hidden text-sm font-bold text-[#087F78] sm:inline-flex">All destinations ?</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {others.map((place) => (
              <Link key={place.slug} href={`/destinations/${place.slug}`} className="group relative block h-52 overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${place.img})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                <span className="absolute bottom-4 left-5 text-2xl font-extrabold text-white">{place.name}</span>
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
