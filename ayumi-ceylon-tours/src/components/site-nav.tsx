"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["/destinations", "Destinations"],
  ["/trips", "Trips"],
  ["/gallery", "Gallery"],
  ["/#about", "About"],
] as const;

export function SiteNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 mx-auto w-[94%] max-w-6xl sm:top-4 sm:w-[92%]">
      <div className="relative flex min-h-[68px] items-center justify-between rounded-full border border-white/80 bg-white/90 py-2 pl-3 pr-2 text-[#12313B] shadow-xl shadow-[#12313B]/10 backdrop-blur-xl sm:pl-5">
        <Link
          href="/"
          aria-label="Ayumi Ceylon Tours home"
          onClick={closeMenu}
          className="flex shrink-0 items-center rounded-full outline-none transition hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-[#12B5A6]"
        >
          <Image
            src="/images/ayumi-logo.png"
            alt="Ayumi Ceylon Tours"
            width={192}
            height={128}
            priority
            className="h-12 w-auto object-contain sm:h-[52px]"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {links.map(([href, label]) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition duration-200 ${
                  active
                    ? "bg-[#E6F8F5] text-[#087F78]"
                    : "text-[#12313B]/75 hover:bg-[#F1F9F7] hover:text-[#087F78]"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/plan#planner"
            className="hidden min-h-11 items-center gap-2 rounded-full bg-[#086483] px-5 text-sm font-bold text-white shadow-md shadow-[#086483]/20 transition duration-200 hover:-translate-y-0.5 hover:bg-[#28b2d1] hover:shadow-lg sm:inline-flex"
          >
            Plan my trip <ArrowUpRight size={16} />
          </Link>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full bg-[#E6F8F5] text-[#087F78] transition hover:bg-[#D4F2EC] md:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute inset-x-0 top-[calc(100%+10px)] flex flex-col gap-1 rounded-3xl border border-white/80 bg-white/95 p-3 text-[#12313B] shadow-2xl shadow-[#12313B]/15 backdrop-blur-xl md:hidden"
            >
              {links.map(([href, label]) => {
                const active = pathname === href || pathname.startsWith(`${href}/`);

                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={closeMenu}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-bold transition ${
                      active
                        ? "bg-[#E6F8F5] text-[#087F78]"
                        : "text-[#12313B]/80 hover:bg-[#F1F9F7]"
                    }`}
                  >
                    {label}
                    <ArrowRight size={16} className="text-[#12B5A6]" />
                  </Link>
                );
              })}
              <Link
                href="/plan#planner"
                onClick={closeMenu}
                className="mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#086483] px-5 text-sm font-bold text-white transition hover:bg-[#28b2d1]"
              >
                Plan my trip <ArrowUpRight size={16} />
              </Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#12313B] px-[6%] pb-6 pt-12 text-sm text-white/70 sm:pt-14">
      <div className="mx-auto grid max-w-7xl gap-10 border-b border-white/15 pb-9 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link
            href="/"
            aria-label="Ayumi Ceylon Tours home"
            className="inline-flex rounded-2xl bg-white p-2 transition hover:-translate-y-0.5"
          >
            <Image
              src="/images/ayumi-logo.png"
              alt="Ayumi Ceylon Tours"
              width={192}
              height={128}
              className="h-14 w-auto object-contain"
            />
          </Link>
          <p className="mb-0 mt-4 max-w-sm leading-7 text-white/65">
            Thoughtful private journeys through Sri Lanka coast, culture and highlands.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2.5">
          <h2 className="mb-1 text-base font-extrabold text-white">Explore</h2>
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="transition hover:text-[#A9E4D0]">
              {label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col items-start gap-2.5">
          <h2 className="mb-1 text-base font-extrabold text-white">Start planning</h2>
          <Link href="/plan#planner" className="transition hover:text-[#A9E4D0]">
            Tell us what you love
          </Link>
          <span>Made with care in Sri Lanka</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 pt-4 text-xs text-white/50 sm:flex-row">
        <span>&copy; 2026 Ayumi Ceylon Tours. All rights reserved.</span>
        <Link href="/" className="transition hover:text-white">Back to home</Link>
      </div>
    </footer>
  );
}
