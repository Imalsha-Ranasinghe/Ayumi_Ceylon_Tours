"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Copy, Mail, MapPin, MessageCircle, Minus, Plus } from "lucide-react";
import { destinations, japanHolidays, trips } from "@/lib/data";
import { PlaneIcon } from "@/components/brand-plane";

// EDIT THESE TWO
const WHATSAPP = "94769189976"; // country code + number, digits only, no "+"
const EMAIL = "imalsharanasinghe2020@gmail.com";

const STEPS = ["Places", "Style", "Details", "Contact"];
const INTERESTS = ["Culture & heritage", "Tea country", "Wildlife safari", "Beaches", "Ayurveda & wellness", "Train rides", "Food & cooking", "Hiking"];
const PACES = ["Relaxed", "Balanced", "Active"];
const BUDGETS = ["Comfortable", "Premium", "Luxury", "Not sure yet"];
const GUIDES = ["English-speaking guide", "Japanese-speaking guide (if available)", "Driver only"];
const COMFORTS = ["Milder, less spicy food", "Room with a bathtub", "Non-smoking rooms", "Shorter driving days", "Early check-in after the flight", "Vegetarian meals"];
const DEPARTURES = ["Tokyo (Narita / Haneda)", "Osaka (Kansai)", "Nagoya (Chubu)", "Fukuoka", "Other / not decided"];
const REGION_ORDER = ["West Coast", "Cultural Triangle", "Hill Country", "South Coast", "Deep South", "East Coast"];

type Form = {
  places: string[]; interests: string[]; pace: string; budget: string;
  guide: string; comforts: string[]; departure: string; holiday: string; trip: string;
  arrival: string; nights: number; adults: number; children: number;
  name: string; email: string; phone: string; notes: string;
};

const initial: Form = {
  places: [], interests: [], pace: "Balanced", budget: "Not sure yet",
  guide: GUIDES[0], comforts: [], departure: DEPARTURES[0], holiday: "", trip: "",
  arrival: "", nights: 7, adults: 2, children: 0,
  name: "", email: "", phone: "", notes: "",
};

function Counter({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-snow p-3 pl-5">
      <span className="font-bold">{label}</span>
      <div className="flex items-center gap-3">
        <button type="button" aria-label={`Fewer ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)} className="grid size-10 place-items-center rounded-full bg-white shadow-sm transition hover:bg-mist-200 disabled:opacity-40"><Minus size={16} /></button>
        <span className="w-6 text-center text-lg font-extrabold">{value}</span>
        <button type="button" aria-label={`More ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)} className="grid size-10 place-items-center rounded-full bg-white shadow-sm transition hover:bg-mist-200 disabled:opacity-40"><Plus size={16} /></button>
      </div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`rounded-full border-2 px-4 py-2.5 text-sm font-bold transition ${active ? "border-red bg-red text-white" : "border-ink/10 bg-white hover:border-red"}`}>
      {children}
    </button>
  );
}

const input = "w-full rounded-2xl border-2 border-ink/10 bg-white px-4 py-3.5 outline-none transition focus:border-red";

/**
 * Reads ?destination=a,b and ?trip=slug so "Plan this stop", "My list" and
 * "Ask about this itinerary" links open the planner with places already chosen.
 */
export default function PlanWizard() {
  const params = useSearchParams();
  const key = params.toString();
  const start = useMemo(() => {
    const wanted = new Set((params.get("destination") ?? "").split(",").filter(Boolean));
    const trip = trips.find((t) => t.slug === params.get("trip"));
    trip?.stops.forEach((stop) => {
      const match = destinations.find((d) => d.name === stop);
      if (match) wanted.add(match.slug);
    });
    const holiday = trip?.holiday ? japanHolidays.find((h) => h.id === trip.holiday)?.name ?? "" : "";
    return {
      ...initial,
      places: destinations.filter((d) => wanted.has(d.slug)).map((d) => d.slug),
      trip: trip?.name ?? "",
      holiday,
      nights: trip ? trip.days - 1 : initial.nights,
    };
  }, [params]);
  return <Wizard key={key} start={start} />;
}

function Wizard({ start }: { start: Form }) {
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(start);
  const [tried, setTried] = useState(false);
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => setF((p) => ({ ...p, [key]: value }));
  const toggle = (key: "places" | "interests" | "comforts", value: string) =>
    setF((p) => ({ ...p, [key]: p[key].includes(value) ? p[key].filter((x) => x !== value) : [...p[key], value] }));

  const emailOk = /^\S+@\S+\.\S+$/.test(f.email);
  const stepValid = [f.places.length > 0, true, true, f.name.trim().length > 1 && emailOk];
  const allValid = stepValid.every(Boolean);

  const message = useMemo(() => {
    const names = destinations.filter((d) => f.places.includes(d.slug)).map((d) => d.name);
    return [
      "Hello Ayumi Ceylon Tours,",
      "I would like to plan a private trip to Sri Lanka.",
      "",
      f.trip ? `Itinerary I'm interested in: ${f.trip}` : "",
      `Places: ${names.join(", ") || "Not sure yet"}`,
      `Interests: ${f.interests.join(", ") || "Open to suggestions"}`,
      `Pace: ${f.pace} | Budget: ${f.budget}`,
      `Guide: ${f.guide}`,
      f.comforts.length ? `Requests: ${f.comforts.join(", ")}` : "",
      `Flying from: ${f.departure}`,
      f.holiday ? `Holiday period: ${f.holiday}` : "",
      `Arrival: ${f.arrival || "Flexible"} | Nights: ${f.nights}`,
      `Travellers: ${f.adults} adult(s), ${f.children} child(ren)`,
      f.notes ? `Notes: ${f.notes}` : "",
      "",
      `Name: ${f.name}`,
      `Email: ${f.email}`,
      f.phone ? `Phone: ${f.phone}` : "",
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
  }, [f]);

  const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
  const mailUrl = `mailto:${EMAIL}?subject=${encodeURIComponent("Sri Lanka trip request")}&body=${encodeURIComponent(message)}`;

  const next = () => { if (stepValid[step]) { setTried(false); setStep(step + 1); } else setTried(true); };
  const guardSend = (e: React.MouseEvent) => { if (!allValid) { e.preventDefault(); setTried(true); } };
  const copy = async () => {
    if (!allValid) return setTried(true);
    try { await navigator.clipboard.writeText(message); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
  };

  const summaryNames = destinations.filter((d) => f.places.includes(d.slug));

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="rounded-[2rem] bg-white/90 p-6 shadow-2xl backdrop-blur sm:p-10">
        {/* Progress */}
        <ol className="mb-8 flex items-center gap-2">
          {STEPS.map((label, i) => (
            <li key={label} className="flex flex-1 flex-col gap-2">
              <span className={`h-1.5 rounded-full transition-all ${i <= step ? "bg-red" : "bg-ink/10"}`} />
              <span className={`text-xs font-bold ${i === step ? "text-navy" : "text-ink/50"}`}>{i + 1}. {label}</span>
            </li>
          ))}
        </ol>

        {step === 0 && (
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Where would you like to go?</h2>
            <p className="mt-1 text-ink/70">Pick one or more. Not sure? Choose a few and we will suggest a route.</p>
            {f.trip && <p className="mb-0 mt-4 rounded-2xl bg-blush px-4 py-3 text-sm font-bold text-red-deep">Starting from the itinerary &ldquo;{f.trip}&rdquo;. Add or remove places as you like.</p>}
            {REGION_ORDER.map((region) => (
            <div key={region}>
            <p className="mb-2 mt-6 text-xs font-bold tracking-[.15em] text-ink/50">{region.toUpperCase()}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {destinations.filter((d) => d.region === region).map((d) => {
                const on = f.places.includes(d.slug);
                return (
                  <button key={d.slug} type="button" onClick={() => toggle("places", d.slug)} aria-pressed={on}
                    className={`group relative h-28 overflow-hidden rounded-3xl text-left ring-4 transition ${on ? "ring-red" : "ring-transparent"}`}>
                    <div className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${d.img})` }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <span className="absolute bottom-4 left-4 text-xl font-extrabold text-white">{d.name}</span>
                    {on && <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-red text-white"><Check size={18} /></span>}
                  </button>
                );
              })}
            </div>
            </div>
            ))}
            {tried && !stepValid[0] && <p className="mt-4 text-sm font-bold text-red-deep">Choose at least one place.</p>}
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">What do you enjoy?</h2>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {INTERESTS.map((i) => <Chip key={i} active={f.interests.includes(i)} onClick={() => toggle("interests", i)}>{i}</Chip>)}
            </div>
            <p className="mb-3 mt-8 font-bold">Pace</p>
            <div className="flex flex-wrap gap-2.5">{PACES.map((p) => <Chip key={p} active={f.pace === p} onClick={() => set("pace", p)}>{p}</Chip>)}</div>
            <p className="mb-3 mt-8 font-bold">Comfort level</p>
            <div className="flex flex-wrap gap-2.5">{BUDGETS.map((b) => <Chip key={b} active={f.budget === b} onClick={() => set("budget", b)}>{b}</Chip>)}</div>
            <p className="mb-1 mt-8 font-bold">Guide</p>
            <p className="mb-3 text-sm text-ink/60">Tours are in English. Tell us if you would prefer a Japanese-speaking guide and we will check availability for your dates.</p>
            <div className="flex flex-wrap gap-2.5">{GUIDES.map((g) => <Chip key={g} active={f.guide === g} onClick={() => set("guide", g)}>{g}</Chip>)}</div>
            <p className="mb-3 mt-8 font-bold">Little things that matter <span className="font-normal text-ink/50">(optional)</span></p>
            <div className="flex flex-wrap gap-2.5">{COMFORTS.map((c) => <Chip key={c} active={f.comforts.includes(c)} onClick={() => toggle("comforts", c)}>{c}</Chip>)}</div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Trip details</h2>
            <p className="mb-3 mt-6 font-bold">Holiday period</p>
            <div className="flex flex-wrap gap-2.5">
              {[...japanHolidays.map((h) => h.name), "Other dates"].map((h) => <Chip key={h} active={f.holiday === h} onClick={() => set("holiday", f.holiday === h ? "" : h)}>{h}</Chip>)}
            </div>
            <label className="mt-6 block">
              <span className="mb-2 block font-bold">Flying from</span>
              <select className={input} value={f.departure} onChange={(e) => set("departure", e.target.value)}>
                {DEPARTURES.map((d) => <option key={d}>{d}</option>)}
              </select>
            </label>
            <label className="mt-6 block">
              <span className="mb-2 block font-bold">Arrival date <span className="font-normal text-ink/50">(optional)</span></span>
              <input type="date" className={input} value={f.arrival} min={new Date().toISOString().split("T")[0]} onChange={(e) => set("arrival", e.target.value)} />
            </label>
            <div className="mt-4 grid gap-3">
              <Counter label="Nights" value={f.nights} min={1} max={30} onChange={(n) => set("nights", n)} />
              <Counter label="Adults" value={f.adults} min={1} max={12} onChange={(n) => set("adults", n)} />
              <Counter label="Children" value={f.children} min={0} max={8} onChange={(n) => set("children", n)} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Almost done</h2>
            <p className="mt-1 text-ink/70">Where should we reply?</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label><span className="mb-2 block font-bold">Name</span>
                <input className={input} value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" /></label>
              <label><span className="mb-2 block font-bold">Email</span>
                <input type="email" className={input} value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" /></label>
              <label className="sm:col-span-2"><span className="mb-2 block font-bold">Phone / WhatsApp <span className="font-normal text-ink/50">(optional)</span></span>
                <input type="tel" className={input} value={f.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" /></label>
              <label className="sm:col-span-2"><span className="mb-2 block font-bold">Anything else?</span>
                <textarea rows={3} className={input} value={f.notes} onChange={(e) => set("notes", e.target.value)} /></label>
            </div>
            {tried && !stepValid[3] && <p className="mt-4 text-sm font-bold text-red-deep">Enter your name and a valid email.</p>}

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a href={waUrl} target="_blank" rel="noreferrer" onClick={guardSend}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-navy px-6 font-bold text-white shadow-lg transition hover:-translate-y-1">
                <MessageCircle size={20} /> Send on WhatsApp
              </a>
              <a href={mailUrl} onClick={guardSend}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-red px-6 font-bold text-white shadow-lg transition hover:-translate-y-1">
                <Mail size={20} /> Send by email
              </a>
            </div>
            <button type="button" onClick={copy} className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-navy">
              {copied ? <><Check size={16} /> Copied</> : <><Copy size={16} /> Copy request instead</>}
            </button>
          </div>
        )}

        {/* Nav buttons */}
        <div className="mt-10 flex items-center justify-between">
          <button type="button" onClick={() => setStep(step - 1)} disabled={step === 0}
            className="inline-flex items-center gap-2 font-bold text-ink/70 transition hover:text-ink disabled:invisible">
            <ArrowLeft size={18} /> Back
          </button>
          {step < STEPS.length - 1 && (
            <button type="button" onClick={next}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-7 font-bold text-white transition hover:-translate-y-0.5">
              Next <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Live summary */}
      <aside className="h-fit rounded-[2rem] bg-navy p-6 text-white lg:sticky lg:top-28">
        <p className="text-sm font-bold tracking-[.15em] text-blush-200 inline-flex items-center gap-2"><PlaneIcon size={16} className="text-red" />YOUR TRIP</p>
        <dl className="mt-4 space-y-4 text-sm">
          <div><dt className="text-white/60 font-bold">Places</dt>
            <dd className="mt-1 flex flex-wrap gap-1.5">
              {summaryNames.length ? summaryNames.map((d) => <span key={d.slug} className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 font-bold"><MapPin size={12} />{d.name}</span>) : <span className="text-white/50 font-bold">None yet</span>}
            </dd></div>
          <div><dt className="text-white/60 font-bold">Interests</dt><dd className="mt-1 font-bold">{f.interests.join(", ") || "Open"}</dd></div>
          <div><dt className="text-white/60 font-bold">Guide</dt><dd className="mt-1 font-bold">{f.guide}</dd></div>
          <div><dt className="text-white/60 font-bold">Pace / comfort</dt><dd className="mt-1 font-bold">{f.pace} / {f.budget}</dd></div>
          <div><dt className="text-white/60 font-bold">When</dt><dd className="mt-1 font-bold">{f.holiday ? `${f.holiday}, ` : ""}{f.arrival || "Flexible"}, {f.nights} nights</dd></div>
          <div><dt className="text-white/60 font-bold">Flying from</dt><dd className="mt-1 font-bold">{f.departure}</dd></div>
          <div><dt className="text-white/60 font-bold">Travellers</dt><dd className="mt-1 font-bold">{f.adults} adults, {f.children} children</dd></div>
        </dl>
      </aside>
    </div>
  );
}