import { SiteNav, SiteFooter } from "@/components/site-nav";
import GalleryGrid from "@/components/gallery-grid";
import { gallery } from "@/lib/data";

export const metadata = { title: "Photo Gallery | Sri Lanka Tours" };

export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="bg-gradient-to-b from-[#F2F0FF] via-white to-white px-[6%] pb-24 pt-32 text-[#12313B] sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#087F78] shadow-sm">A closer look</span>
          <h1 className="mt-5 text-5xl font-extrabold tracking-tight sm:text-7xl">Sri Lanka in pictures</h1>
          <p className="mb-8 mt-4 text-base text-[#12313B]/60 sm:text-lg">Filter by theme, then select a photo to view it full size.</p>
          <GalleryGrid items={gallery} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
