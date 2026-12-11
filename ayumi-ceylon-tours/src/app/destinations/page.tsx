import { SiteNav, SiteFooter } from "@/components/site-nav";
import DestinationBrowser from "@/components/destination-browser";

export const metadata = { title: "Destinations | Sri Lanka Tours" };

export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="bg-gradient-to-b from-[#E9F7F3] via-white to-white px-[6%] pb-24 pt-32 text-[#12313B] sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#087F78] shadow-sm">Explore the island</span>
          <h1 className="mt-5 text-balance text-5xl font-extrabold tracking-tight sm:text-7xl">Discover Sri Lanka</h1>
          <p className="mb-8 mt-4 max-w-2xl text-base leading-8 text-[#12313B]/65 sm:text-lg">
            From ancient cities and tea-covered hills to the beaches of the south, find a place that fits your interests and the season of your trip.
          </p>
          <DestinationBrowser />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
