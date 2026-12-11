import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarDays, Clock, Lightbulb, MapPin, Navigation } from "lucide-react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { destinations } from "@/lib/data";

export const generateStaticParams = () => destinations.map((d) => ({ slug: d.slug }));

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = destinations.find((x) => x.slug === slug);
  if (!d) notFound();
  const others = destinations.filter((x) => x.slug !== d.slug);
  return (
    <>
      <SiteNav />
      <main className="text-[#12313B]" style={{ background: `linear-gradient(${d.soft}, #fff 40%)` }}>
        <section className="px-[4%] pb-10 pt-28">
          <div className="relative mx-auto flex min-h-[60svh] max-w-7xl items-end overflow-hidden rounded-[2.5rem] bg-cover bg-center p-8 sm:p-14" style={{ backgroundImage: `url(${d.img})` }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="relative text-white">
              <span style={{ background: d.color }} className="rounded-full px-4 py-1.5 text-sm font-bold">{d.region}</span>
              <h1 className="mt-4 text-6xl font-extrabold tracking-tight sm:text-8xl">{d.name}</h1>
              <p className="mt-2 text-xl text-white/90">{d.tag}</p>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-[6%] py-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">Overview</h2>
            <p className="mt-4 text-lg leading-8 text-[#12313B]/80">{d.overview}</p>

            <h2 className="mb-5 mt-14 text-3xl font-extrabold tracking-tight">Things to do</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {d.todo.map(([t, desc], i) => (
                <article key={t} style={{ background: d.soft }} className="rounded-3xl p-6">
                  <span style={{ background: d.color }} className="grid size-9 place-items-center rounded-full text-sm font-bold text-white">{i + 1}</span>
                  <h3 className="mt-4 text-lg font-extrabold">{t}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#12313B]/70">{desc}</p>
                </article>
              ))}
            </div>

            <h2 className="mb-5 mt-14 flex items-center gap-2 text-3xl font-extrabold tracking-tight"><Lightbulb style={{ color: d.color }} /> Local tips</h2>
            <ul className="space-y-3">
              {d.tips.map((t) => <li key={t} className="rounded-2xl border-2 px-5 py-4 font-medium" style={{ borderColor: d.soft }}>{t}</li>)}
            </ul>
          </div>

          <aside className="h-fit space-y-4 lg:sticky lg:top-28">
            <div className="rounded-[2rem] bg-white p-7 shadow-xl">
              <h2 className="text-xl font-extrabold">Quick facts</h2>
              <p className="mt-4 flex items-start gap-3"><CalendarDays size={20} style={{ color: d.color }} /> <span><b>Best time</b><br />{d.best}</span></p>
              <p className="mt-4 flex items-start gap-3"><Clock size={20} style={{ color: d.color }} /> <span><b>Suggested stay</b><br />{d.stay}</span></p>
              <p className="mt-4 flex items-start gap-3"><MapPin size={20} style={{ color: d.color }} /> <span><b>Region</b><br />{d.region}</span></p>
              <p className="mt-4 flex items-start gap-3"><Navigation size={20} style={{ color: d.color }} /> <span><b>Getting there</b><br />{d.getting}</span></p>
              <Link href="/#planner" style={{ background: d.color }} className="mt-7 flex min-h-14 items-center justify-center gap-2 rounded-full font-bold text-white transition hover:-translate-y-0.5">
                Add {d.name} to my trip <ArrowUpRight size={18} />
              </Link>
            </div>
          </aside>
        </section>

        <section className="mx-auto max-w-7xl px-[6%] pb-24">
          <h2 className="mb-6 text-3xl font-extrabold tracking-tight">Pairs well with</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/destinations/${o.slug}`} className="group relative block h-56 overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${o.img})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-4 left-5 text-2xl font-extrabold text-white">{o.name}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}