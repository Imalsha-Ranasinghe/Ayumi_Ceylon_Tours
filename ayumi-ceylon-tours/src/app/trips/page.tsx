import { SiteNav, SiteFooter } from "@/components/site-nav";
import TripBrowser from "@/components/trip-browser";
import { trips } from "@/lib/data";

export const metadata = { title: "Sample Itineraries | Sri Lanka Tours" };

export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="bg-gradient-to-b from-mist via-white to-white px-[6%] pb-24 pt-32 text-ink sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-navy shadow-sm">Travel by theme</span>
          <h1 className="mt-5 text-balance text-5xl font-extrabold tracking-tight sm:text-7xl">Sample itineraries</h1>
          <p className="mb-8 mt-4 max-w-2xl text-base leading-8 text-ink/65 sm:text-lg">
            Explore private journeys built around your interests and the time you have, including short trips sized for Japanese holidays. Every itinerary can be tailored to your preferred stops and pace.
          </p>
          <p className="mb-8 rounded-2xl bg-white/80 px-5 py-4 text-sm leading-6 text-ink/70 shadow-sm">
            Each trip is quoted individually based on your dates, group size, accommodation preferences and destinations.
          </p>
          <TripBrowser trips={trips} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
