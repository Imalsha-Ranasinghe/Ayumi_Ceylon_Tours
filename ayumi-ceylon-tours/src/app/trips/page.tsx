import { SiteNav, SiteFooter } from "@/components/site-nav";
import TripBrowser from "@/components/trip-browser";
import { trips } from "@/lib/data";

export const metadata = { title: "Trips | Ayumi Ceylon Tours" };

export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="bg-gradient-to-b from-[#E6F8F5] to-white px-[6%] pb-24 pt-40 text-[#12313B]">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-6xl font-extrabold tracking-tight sm:text-8xl">Trips</h1>
          <p className="mb-10 mt-3 text-xl text-[#12313B]/60">All trips are private, and every itinerary can be changed.</p>
          <TripBrowser trips={trips} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}