import { SiteNav, SiteFooter } from "@/components/site-nav";
import { Suspense } from "react";
import PlanWizard from "@/components/plan-wizard";
import { Eyebrow } from "@/components/brand-plane";

export const metadata = {
  title: "Plan Your Sri Lanka Trip | Ayumi Ceylon Tours",
  description: "Tell us what you would love to see and start planning a private Sri Lanka journey.",
};

export default function PlanPage() {
  return (
    <>
      <SiteNav />
      <main className="relative isolate min-h-screen px-[6%] pb-24 pt-32 text-ink sm:pt-40">
        {/* Background photo */}
        <div
          className="absolute inset-0 -z-20 bg-cover "
          style={{ backgroundImage: "url(/images/galle.jpg)" }}
        />
        {/* Light tint */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/70 via-white/30 to-ink/40" />

        <div id="planner" className="mx-auto max-w-6xl scroll-mt-28">
          <Eyebrow>YOUR JOURNEY, YOUR WAY</Eyebrow>
          <h1 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">Tell us what you would love to see</h1>
          <p className="mb-10 mt-3 text-lg text-ink/70">Four quick steps, about two minutes. We reply in English, and we plan around Japanese holiday dates.</p>
          <Suspense fallback={<div className="h-96 animate-pulse rounded-[2rem] bg-white/70" />}>
            <PlanWizard />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}