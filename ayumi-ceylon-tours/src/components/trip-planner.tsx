"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import { destinations, trips } from "@/lib/data";

// Replace this address with the team's confirmed enquiry email before launch.
const CONTACT_EMAIL = "hello@ayumiceylon.com";
const interests = ["Culture & heritage", "Nature & hiking", "Wildlife & safari", "Beaches & ocean", "Tea & Ayurveda"];
const durations = ["7-9 days", "10-12 days", "13 days or more"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December", "Not decided"];
const departurePoints = ["Tokyo (Haneda / Narita)", "Osaka (Kansai)", "Nagoya", "Fukuoka", "Other / not decided"];

const selectedChip = "bg-[#12313B] text-white shadow-lg shadow-[#12313B]/15";
const unselectedChip = "bg-white text-[#12313B] shadow-sm hover:-translate-y-0.5 hover:bg-[#F1F9F7]";
const chipClass = "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-bold transition";

export default function TripPlanner() {
  const [picked, setPicked] = useState<string[]>([interests[0]]);
  const [places, setPlaces] = useState<string[]>([]);
  const [days, setDays] = useState(durations[1]);
  const [month, setMonth] = useState("Not decided");
  const [departure, setDeparture] = useState(departurePoints[0]);
  const [travellers, setTravellers] = useState("2 people");
  const [budget, setBudget] = useState("Let's discuss");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [suggestedTrip, setSuggestedTrip] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const destination = params.get("destination");
    if (destination && destinations.some((item) => item.slug === destination)) setPlaces([destination]);
    const trip = params.get("trip");
    if (trip) setSuggestedTrip(trips.find((item) => item.slug === trip)?.name ?? "");
  }, []);

  const selectedPlaces = places.map((slug) => destinations.find((place) => place.slug === slug)?.name).filter(Boolean);

  const body = useMemo(() => [
    "Hello Ayumi Ceylon Tours,",
    "",
    `Interests: ${picked.join(", ") || "To be discussed"}`,
    `Places I would like to visit: ${selectedPlaces.join(", ") || "To be discussed"}`,
    suggestedTrip ? `Sample itinerary: ${suggestedTrip}` : "",
    `Trip length: ${days}`,
    `Travel month: ${month}`,
    `Departing from: ${departure}`,
    `Number of travellers: ${travellers}`,
    `Budget: ${budget}`,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Other requests: ${notes}`,
  ].filter((line) => line !== "").join("\n"), [picked, selectedPlaces, suggestedTrip, days, month, departure, travellers, budget, name, email, notes]);

  const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Sri Lanka trip enquiry")}&body=${encodeURIComponent(body)}`;
  const toggle = (list: string[], setList: (items: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((value) => value !== item) : [...list, item]);
  };

  const copyRequest = async () => {
    try {
      await navigator.clipboard.writeText(body);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const renderChips = (label: string, items: string[], selected: string[], onToggle: (item: string) => void) => (
    <fieldset>
      <legend className="mb-3 text-sm font-extrabold text-[#12313B]">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const active = selected.includes(item);
          return <button key={item} type="button" aria-pressed={active} onClick={() => onToggle(item)} className={`${chipClass} ${active ? selectedChip : unselectedChip}`}>{active && <Check size={15} />}{item}</button>;
        })}
      </div>
    </fieldset>
  );

  const placeNames = destinations.map((destination) => destination.name);
  const selectedPlaceNames = places.map((slug) => destinations.find((destination) => destination.slug === slug)?.name ?? "");
  const selectClass = "mt-2 min-h-12 w-full rounded-xl border border-[#12313B]/10 bg-white px-3 text-sm text-[#12313B] outline-none focus:border-[#12B5A6] focus:ring-2 focus:ring-[#12B5A6]/15";

  return (
    <div className="grid gap-6 rounded-[2rem] border border-white bg-white/80 p-5 shadow-xl shadow-[#12313B]/10 backdrop-blur sm:p-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-7">
        {renderChips("What kind of trip would you like? (Choose all that apply)", interests, picked, (item) => toggle(picked, setPicked, item))}
        {renderChips("Where would you like to go? (Choose all that apply)", placeNames, selectedPlaceNames, (name) => {
          const place = destinations.find((item) => item.name === name);
          if (place) toggle(places, setPlaces, place.slug);
        })}

        {suggestedTrip && <p className="-mt-4 rounded-xl bg-[#E6F8F5] px-4 py-3 text-sm font-bold text-[#087F78]">Selected sample itinerary: {suggestedTrip}</p>}

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-extrabold">Trip length<select className={selectClass} value={days} onChange={(event) => setDays(event.target.value)}>{durations.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="text-sm font-extrabold">Travel month<select className={selectClass} value={month} onChange={(event) => setMonth(event.target.value)}>{months.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="text-sm font-extrabold">Departing from<select className={selectClass} value={departure} onChange={(event) => setDeparture(event.target.value)}>{departurePoints.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="text-sm font-extrabold">Number of travellers<select className={selectClass} value={travellers} onChange={(event) => setTravellers(event.target.value)}>{["1 person", "2 people", "3 people", "4 people", "5 or more"].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="text-sm font-extrabold sm:col-span-2">Approximate budget per person<select className={selectClass} value={budget} onChange={(event) => setBudget(event.target.value)}>{["Let's discuss", "Under $2,000", "$2,000-$3,500", "Over $3,500"].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="text-sm font-extrabold">Name (optional)<input className={selectClass} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" /></label>
          <label className="text-sm font-extrabold">Email (optional)<input type="email" className={selectClass} autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label>
          <label className="text-sm font-extrabold sm:col-span-2">Questions or requests (optional)<textarea className={`${selectClass} min-h-24 py-3`} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Tell us what matters most for your trip" /></label>
        </div>
      </div>

      <aside className="flex flex-col justify-between gap-7 rounded-[1.75rem] bg-[#12313B] p-6 text-white sm:p-8">
        <div>
          <p className="text-sm font-bold text-[#A9E4D0]">Your trip request</p>
          <p className="mt-4 text-3xl font-extrabold tracking-tight">{days}</p>
          <p className="mt-2 text-sm text-white/65">{month === "Not decided" ? "Travel dates are flexible" : `Travel month: ${month}`} / {departure} / {travellers}</p>
          <p className="mt-5 text-sm leading-7 text-white/85">{selectedPlaces.join(" / ") || "Destinations to be discussed"}</p>
          <p className="mt-2 text-sm leading-7 text-white/65">{picked.join(" / ") || "Trip interests to be discussed"}</p>
          <p className="mt-2 text-xs text-white/50">Budget: {budget}</p>
        </div>
        <div>
          <a href={href} className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#FFC83D] px-4 text-center font-extrabold text-[#12313B] transition hover:-translate-y-0.5 hover:bg-[#ffda78]">Send your enquiry by email <Send size={17} /></a>
          <button type="button" onClick={copyRequest} className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/20 text-sm font-bold text-white/85 transition hover:bg-white/10">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? "Enquiry copied" : "Copy enquiry"}</button>
          <p className="mb-0 mt-3 text-center text-xs leading-5 text-white/55">Your email app will open. If it does not, copy the enquiry instead.</p>
          <p className="mb-0 mt-1 text-center text-[10px] leading-4 text-white/40">To: {CONTACT_EMAIL}</p>
        </div>
      </aside>
    </div>
  );
}
