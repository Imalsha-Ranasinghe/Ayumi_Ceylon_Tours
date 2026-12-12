"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Mail, MapPin, MessageCircle, Minus, Plus } from "lucide-react";
import { destinations } from "@/lib/data";

// EDIT THESE TWO
const WHATSAPP = "94769189976"; // country code + number, digits only, no "+"
const EMAIL = "imalsharanasinghe2020@gmail.com";

const STEPS = ["Places", "Style", "Details", "Contact"];
const INTERESTS = ["Culture & heritage", "Tea country", "Wildlife safari", "Beaches", "Ayurveda & wellness", "Train rides", "Food & cooking", "Hiking"];
const PACES = ["Relaxed", "Balanced", "Active"];
const BUDGETS = ["Comfortable", "Premium", "Luxury", "Not sure yet"];

type Form = {
  places: string[]; interests: string[]; pace: string; budget: string;
  arrival: string; nights: number; adults: number; children: number;
  name: string; email: string; phone: string; notes: string;
};

const initial: Form = {
  places: [], interests: [], pace: "Balanced", budget: "Not sure yet",
  arrival: "", nights: 7, adults: 2, children: 0,
  name: "", email: "", phone: "", notes: "",
};

function Counter({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-[#F5FAF9] p-3 pl-5">
      <span className="font-bold">{label}</span>
      <div className="flex items-center gap-3">
        <button type="button" aria-label={`Fewer ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)} className="grid size-10 place-items-center rounded-full bg-white shadow-sm transition hover:bg-[#DDF6F3] disabled:opacity-40"><Minus size={16} /></button>
        <span className="w-6 text-center text-lg font-extrabold">{value}</span>
        <button type="button" aria-label={`More ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)} className="grid size-10 place-items-center rounded-full bg-white shadow-sm transition hover:bg-[#DDF6F3] disabled:opacity-40"><Plus size={16} /></button>
      </div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`rounded-full border-2 px-4 py-2.5 text-sm font-bold transition ${active ? "border-[#12B5A6] bg-[#12B5A6] text-white" : "border-[#12313B]/10 bg-white hover:border-[#12B5A6]"}`}>
      {children}
    </button>
  );
}

const input = "w-full rounded-2xl border-2 border-[#12313B]/10 bg-white px-4 py-3.5 outline-none transition focus:border-[#12B5A6]";

export default function PlanWizard() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(initial);
  const [tried, setTried] = useState(false);
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => setF((p) => ({ ...p, [key]: value }));
  const toggle = (key: "places" | "interests", value: string) =>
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
      `Places: ${names.join(", ") || "Not sure yet"}`,
      `Interests: ${f.interests.join(", ") || "Open to suggestions"}`,
      `Pace: ${f.pace} | Budget: ${f.budget}`,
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
              <span className={`h-1.5 rounded-full transition-all ${i <= step ? "bg-[#12B5A6]" : "bg-[#12313B]/10"}`} />
              <span className={`text-xs font-bold ${i === step ? "text-[#087F78]" : "text-[#12313B]/50"}`}>{i + 1}. {label}</span>
            </li>
          ))}
        </ol>

        {step === 0 && (
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Where would you like to go?</h2>
            <p className="mt-1 text-[#12313B]/70">Pick one or more.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {destinations.map((d) => {
                const on = f.places.includes(d.slug);
                return (
                  <button key={d.slug} type="button" onClick={() => toggle("places", d.slug)} aria-pressed={on}
                    className={`group relative h-36 overflow-hidden rounded-3xl text-left ring-4 transition ${on ? "ring-[#12B5A6]" : "ring-transparent"}`}>
                    <div className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${d.img})` }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <span className="absolute bottom-4 left-4 text-xl font-extrabold text-white">{d.name}</span>
                    {on && <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-[#12B5A6] text-white"><Check size={18} /></span>}
                  </button>
                );
              })}
            </div>
            {tried && !stepValid[0] && <p className="mt-4 text-sm font-bold text-[#E5483A]">Choose at least one place.</p>}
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
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Trip details</h2>
            <label className="mt-6 block">
              <span className="mb-2 block font-bold">Arrival date <span className="font-normal text-[#12313B]/50">(optional)</span></span>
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
            <p className="mt-1 text-[#12313B]/70">Where should we reply?</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label><span className="mb-2 block font-bold">Name</span>
                <input className={input} value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" /></label>
              <label><span className="mb-2 block font-bold">Email</span>
                <input type="email" className={input} value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" /></label>
              <label className="sm:col-span-2"><span className="mb-2 block font-bold">Phone / WhatsApp <span className="font-normal text-[#12313B]/50">(optional)</span></span>
                <input type="tel" className={input} value={f.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" /></label>
              <label className="sm:col-span-2"><span className="mb-2 block font-bold">Anything else?</span>
                <textarea rows={3} className={input} value={f.notes} onChange={(e) => set("notes", e.target.value)} /></label>
            </div>
            {tried && !stepValid[3] && <p className="mt-4 text-sm font-bold text-[#E5483A]">Enter your name and a valid email.</p>}

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a href={waUrl} target="_blank" rel="noreferrer" onClick={guardSend}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#086f2e] px-6 font-bold text-white shadow-lg transition hover:-translate-y-1">
                <MessageCircle size={20} /> Send on WhatsApp
              </a>
              <a href={mailUrl} onClick={guardSend}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#ac6706] px-6 font-bold text-white shadow-lg transition hover:-translate-y-1">
                <Mail size={20} /> Send by email
              </a>
            </div>
            <button type="button" onClick={copy} className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#087F78]">
              {copied ? <><Check size={16} /> Copied</> : <><Copy size={16} /> Copy request instead</>}
            </button>
          </div>
        )}

        {/* Nav buttons */}
        <div className="mt-10 flex items-center justify-between">
          <button type="button" onClick={() => setStep(step - 1)} disabled={step === 0}
            className="inline-flex items-center gap-2 font-bold text-[#12313B]/70 transition hover:text-[#12313B] disabled:invisible">
            <ArrowLeft size={18} /> Back
          </button>
          {step < STEPS.length - 1 && (
            <button type="button" onClick={next}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#12313B] px-7 font-bold text-white transition hover:-translate-y-0.5">
              Next <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Live summary */}
      <aside className="h-fit rounded-[2rem] bg-[#8fbcff] p-6 text-black lg:sticky lg:top-28">
        <p className="text-sm font-bold tracking-[.15em] text-[#060b2e]">YOUR TRIP</p>
        <dl className="mt-4 space-y-4 text-sm">
          <div><dt className="text-black/60 font-bold">Places</dt>
            <dd className="mt-1 flex flex-wrap gap-1.5">
              {summaryNames.length ? summaryNames.map((d) => <span key={d.slug} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-bold"><MapPin size={12} />{d.name}</span>) : <span className="text-black/50 font-bold">None yet</span>}
            </dd></div>
          <div><dt className="text-black/60 font-bold">Interests</dt><dd className="mt-1 font-bold">{f.interests.join(", ") || "Open"}</dd></div>
          <div><dt className="text-black/60 font-bold">Pace / comfort</dt><dd className="mt-1 font-bold">{f.pace} / {f.budget}</dd></div>
          <div><dt className="text-black/60 font-bold">When</dt><dd className="mt-1 font-bold">{f.arrival || "Flexible"}, {f.nights} nights</dd></div>
          <div><dt className="text-black/60 font-bold">Travellers</dt><dd className="mt-1 font-bold">{f.adults} adults, {f.children} children</dd></div>
        </dl>
      </aside>
    </div>
  );
}