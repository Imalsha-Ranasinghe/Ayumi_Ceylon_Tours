"use client";
import { useMemo, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

// TODO: replace with your real enquiry address
const CONTACT_EMAIL = "hello@ayumiceylon.com";
const interests = ["Culture & Heritage", "Adventure & Nature", "Wildlife & Safari", "Beach Escapes"];
const durations = ["7–9 days", "10–12 days", "13+ days"];
const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Not sure"];

const chip = "inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B5B]";
const on = "bg-[#FF6B5B] text-white shadow-lg shadow-[#FF6B5B]/30";
const off = "bg-white text-[#12313B] shadow hover:-translate-y-0.5";

export default function TripPlanner() {
  const [picked, setPicked] = useState<string[]>([interests[0]]);
  const [days, setDays] = useState(durations[1]);
  const [month, setMonth] = useState("Not sure");
  const toggle = (i: string) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));

  // Builds the mailto link from current selections
  const href = useMemo(() => {
    const body = ["Hi Ayumi Ceylon Tours,", "", `Interests: ${picked.join(", ") || "Open to ideas"}`, `Length: ${days}`, `Travel month: ${month}`, "", "Name:", "Travellers:"].join("\n");
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Sri Lanka trip enquiry")}&body=${encodeURIComponent(body)}`;
  }, [picked, days, month]);

  const group = (label: string, items: string[], isOn: (i: string) => boolean, pick: (i: string) => void) => (
    <fieldset>
      <legend className="mb-3 text-sm font-extrabold text-[#12313B]">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {items.map((i) => (
          <button key={i} type="button" aria-pressed={isOn(i)} onClick={() => pick(i)} className={`${chip} ${isOn(i) ? on : off}`}>
            {isOn(i) && <Check size={15} />}{i}
          </button>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="grid gap-8 rounded-[2.5rem] bg-white/70 p-6 shadow-xl backdrop-blur sm:p-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-8">
        {group("What do you want to do? Pick any", interests, (i) => picked.includes(i), toggle)}
        {group("How long?", durations, (i) => days === i, setDays)}
        {group("When?", months, (i) => month === i, setMonth)}
      </div>
      <aside className="flex flex-col justify-between gap-8 rounded-[2rem] bg-[#12313B] p-8 text-white">
        <div>
          <p className="text-sm font-bold text-[#FFC83D]">Your trip so far</p>
          <p className="mt-3 text-5xl font-extrabold tracking-tight">{days}</p>
          <p className="mt-1 text-white/70">{month === "Not sure" ? "Flexible dates" : `Travelling in ${month}`}</p>
          <p className="mt-4 text-sm leading-7 text-white/85">{picked.join(" · ") || "Open to ideas"}</p>
        </div>
        <div>
          <a href={href} className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#FFC83D] font-bold text-[#12313B] transition hover:-translate-y-0.5">
            Send my trip request <ArrowUpRight size={18} />
          </a>
          <p className="mt-3 text-center text-xs text-white/60">Opens your email app with these details filled in.</p>
        </div>
      </aside>
    </div>
  );
}