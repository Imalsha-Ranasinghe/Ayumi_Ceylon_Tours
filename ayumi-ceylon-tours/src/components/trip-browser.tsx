"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Trip = { slug: string; name: string; days: number; kind: string[]; img: string; color: string; soft: string; about: string; stops: string[] };
const filters = [["all", "All"], ["culture", "Culture"], ["nature", "Nature"], ["beach", "Beach"]];

export default function TripBrowser({ trips }: { trips: Trip[] }) {
  const [f, setF] = useState("all");
  const list = trips.filter((t) => f === "all" || t.kind.includes(f));
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {filters.map(([id, label]) => (
          <button key={id} aria-pressed={f === id} onClick={() => setF(id)}
            className={`min-h-11 rounded-full px-6 text-sm font-bold transition ${f === id ? "bg-[#12313B] text-white" : "bg-white text-[#12313B] shadow hover:-translate-y-0.5"}`}>{label}</button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {list.map((t) => (
          <Link key={t.slug} href="/#planner" style={{ background: t.soft }} className="group block overflow-hidden rounded-[2rem] p-3 transition hover:-translate-y-1 hover:shadow-2xl">
            <div className="relative h-64 overflow-hidden rounded-[1.5rem]">
              <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${t.img})` }} />
              <span style={{ background: t.color }} className="absolute left-4 top-4 rounded-full px-4 py-1.5 text-sm font-bold text-white">{t.days} days</span>
            </div>
            <div className="p-5">
              <h3 className="text-3xl font-extrabold tracking-tight text-[#12313B]">{t.name}</h3>
              <p className="mt-2 text-[#12313B]/70">{t.about}</p>
              <div className="mt-4 flex flex-wrap gap-2">{t.stops.map((s) => <span key={s} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#12313B]">{s}</span>)}</div>
              <span style={{ color: t.color }} className="mt-5 inline-flex items-center gap-1.5 font-bold">Plan this trip <ArrowUpRight size={18} /></span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}