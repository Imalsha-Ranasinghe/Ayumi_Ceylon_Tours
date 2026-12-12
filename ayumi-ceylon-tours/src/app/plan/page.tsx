import { SiteNav, SiteFooter } from "@/components/site-nav";
import PlanWizard from "@/components/plan-wizard";

export const metadata = {
  title: "Plan Your Sri Lanka Trip | Ayumi Ceylon Tours",
  description: "Tell us what you would love to see and start planning a private Sri Lanka journey.",
};

export default function PlanPage() {
  return (
    <>
      <SiteNav />
      <main className="relative isolate min-h-screen px-[6%] pb-24 pt-32 text-[#12313B] sm:pt-40">
        {/* Background photo */}
        <div
          className="absolute inset-0 -z-20 bg-cover "
          style={{ backgroundImage: "url(/images/galle.jpg)" }}
        />
        {/* Light tint */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/70 via-white/30 to-[#12313B]/40" />

        <div className="mx-auto max-w-6xl">
          <p className="mb-2 text-sm font-bold tracking-[.15em] text-[#087F78]">YOUR JOURNEY, YOUR WAY</p>
          <h1 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">Tell us what you would love to see</h1>
          <p className="mb-10 mt-3 text-lg text-[#12313B]/70">Four quick steps, about two minutes.</p>
          <PlanWizard />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}