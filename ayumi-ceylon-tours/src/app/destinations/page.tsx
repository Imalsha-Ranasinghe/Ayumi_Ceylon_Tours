import { SiteNav, SiteFooter } from "@/components/site-nav";
import DestinationBrowser from "@/components/destination-browser";

export const metadata = { title: "Destinations | Sri Lanka Tours" };

export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="bg-gradient-to-b from-mist via-white to-white px-[6%] pb-24 pt-32 text-ink sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-navy shadow-sm">Explore the island</span>
          <h1 className="mt-5 text-balance text-5xl font-extrabold tracking-tight sm:text-7xl">Discover Sri Lanka</h1>
          <p className="mb-8 mt-4 max-w-2xl text-base leading-8 text-ink/65 sm:text-lg">
            From ancient cities and tea-covered hills to safaris and both coasts, find places that fit your interests and your travel dates. Tap the heart to save places to your list.
          </p>
          <DestinationBrowser />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
