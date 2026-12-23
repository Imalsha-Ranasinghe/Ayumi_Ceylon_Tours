import { SiteNav, SiteFooter } from "@/components/site-nav";
import { photoCredits } from "@/lib/credits";
import { destinationBySlug } from "@/lib/data";

export const metadata = { title: "Photo Credits | Ayumi Ceylon Tours" };

export default function CreditsPage() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-4xl px-[6%] pb-24 pt-32 text-ink sm:pt-40">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Photo credits</h1>
        <p className="mt-3 leading-7 text-ink/70">
          Some destination photos are shared by photographers on Wikimedia Commons under open licences. Thank you to everyone listed here. Select a credit to see the original photo and its full licence.
        </p>
        <ul className="mt-8 divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-white px-5">
          {Object.entries(photoCredits).map(([slug, c]) => (
            <li key={slug} className="flex flex-wrap items-baseline justify-between gap-2 py-4 text-sm">
              <b>{destinationBySlug(slug)?.name ?? slug}</b>
              <a href={c.source} target="_blank" rel="noreferrer" className="text-ink/70 underline underline-offset-4 hover:text-navy">
                {c.artist}, {c.license}
              </a>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
