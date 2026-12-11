import { SiteNav, SiteFooter } from "@/components/site-nav";
import GalleryGrid from "@/components/gallery-grid";
import { gallery } from "@/lib/data";

export const metadata = { title: "Gallery | Ayumi Ceylon Tours" };

export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="bg-gradient-to-b from-[#FFECE8] to-white px-[6%] pb-24 pt-40 text-[#12313B]">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-6xl font-extrabold tracking-tight sm:text-8xl">Gallery</h1>
          <p className="mb-10 mt-3 text-xl text-[#12313B]/60">Tap a photo to view it full screen.</p>
          <GalleryGrid items={gallery} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}