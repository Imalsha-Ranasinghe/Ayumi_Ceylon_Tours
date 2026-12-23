import Link from "next/link";
import {
  ArrowUpRight, Banknote, Car, Clock, Droplets, HandCoins, HeartPulse, Plane, Plug, ShieldCheck, Smartphone, Stamp,
} from "lucide-react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { Eyebrow, PlaneIcon } from "@/components/brand-plane";
import { japanHolidays } from "@/lib/data";

export const metadata = {
  title: "Sri Lanka Travel Guide for Japanese Travellers | Ayumi Ceylon Tours",
  description: "Practical, English-language advice for travellers from Japan: flights, time difference, money, plugs, temple etiquette, food and the best Sri Lanka trips for Japanese holidays.",
};

const essentials = [
  [Clock, "Time difference", "Sri Lanka is 3 hours 30 minutes behind Japan, and neither country uses daylight saving. Noon in Tokyo is 8:30am in Colombo."],
  [Plane, "Flights", "Most journeys from Tokyo, Osaka or Nagoya connect through a hub such as Bangkok, Singapore, Kuala Lumpur, Hong Kong, Delhi or the Gulf. Direct Narita–Colombo services have run at times, so check current schedules. You will land at Bandaranaike International Airport (CMB), north of Colombo."],
  [Stamp, "Entry and ETA", "Apply for an Electronic Travel Authorisation (ETA) or visa as required before you fly. The rules for Japanese passport holders have changed several times, so always check the official ETA website. Make sure your passport has at least six months' validity."],
  [Banknote, "Money", "The currency is the Sri Lankan rupee (LKR). Exchange yen or US dollars at the airport or a bank. Cards work in hotels and larger shops; carry cash for small purchases, temple donations and tips."],
  [Plug, "Power plugs", "Sri Lanka uses 230 V with type D and G sockets (sometimes M). Japanese type A plugs will not fit, so bring an adapter, and check that chargers say 100–240 V."],
  [Car, "Driving", "Traffic drives on the left, just like in Japan. Roads in the hills are narrow and winding, so journeys take longer than distances suggest. We plan driving days to stay comfortable."],
  [Smartphone, "Phone and internet", "Tourist SIM cards and eSIMs are sold at the airport arrivals hall. Most hotels have Wi-Fi, though it can be slower in rural areas."],
  [Droplets, "Water and food", "Drink bottled or filtered water. Rice and curry is the national meal and can be spicy; ask for \"less spicy\" and we will tell hotels and restaurants your preference."],
  [HandCoins, "Tipping", "Unlike in Japan, tipping is customary. Many hotel and restaurant bills already include a 10% service charge. Drivers and guides are usually tipped at the end of the trip; ask us for typical amounts."],
  [HeartPulse, "Health and insurance", "Use mosquito repellent, especially at dawn and dusk. Ask a travel clinic about vaccinations, and take out travel insurance that covers medical care."],
] as const;

const familiar = [
  ["Buddhist heritage", "Around 70% of Sri Lankans are Buddhist. Temples, stupas and full-moon Poya days will feel both familiar and new: Sri Lanka follows Theravada Buddhism."],
  ["Rice and tea", "Rice is eaten at almost every meal, and Ceylon tea is grown in the misty hills. Visit a tea factory and compare it with Japanese green tea."],
  ["Driving on the left", "Cars drive on the left and many vehicles are Japanese makes, so the roads feel surprisingly familiar."],
  ["Relaxing traditions", "Ayurveda, Sri Lanka's traditional wellness system, offers massages and herbal baths that make a lovely rest day, a little like an onsen break."],
];

const etiquette = [
  "Remove shoes and hats before entering temple grounds and shrine rooms. Socks help on hot stone.",
  "Cover shoulders and knees. White or light-coloured clothing is appreciated at sacred sites.",
  "Never pose for a photo with your back to a Buddha statue, and do not touch or climb on statues.",
  "Cover any Buddha tattoos; they are considered disrespectful.",
  "Do not point your feet towards a Buddha image or a monk. Women should avoid touching monks.",
  "Photography can be restricted inside some shrines, so look for signs or ask your guide.",
];

const phrases = [
  ["Ayubowan", "Hello / goodbye (Sinhala; literally \"may you live long\")"],
  ["Istuti", "Thank you (Sinhala)"],
  ["Kohomada?", "How are you? (Sinhala)"],
  ["Vanakkam", "Hello (Tamil)"],
  ["Nandri", "Thank you (Tamil)"],
];

export default function JapanGuidePage() {
  return (
    <>
      <SiteNav />
      <main className="bg-white text-ink">
        <section className="bg-gradient-to-b from-blush via-white to-white px-[6%] pb-12 pt-32 sm:pt-40">
          <div className="mx-auto max-w-7xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-red-deep shadow-sm">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-red-deep" /> For travellers from Japan
            </span>
            <h1 className="mt-5 max-w-4xl text-balance text-5xl font-extrabold tracking-tight sm:text-7xl">Sri Lanka, planned around you</h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-ink/70 sm:text-lg">
              A practical guide in simple English for travellers coming from Japan: what to expect, how to prepare, and how to fit a rich Sri Lanka trip into a short holiday.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/when-to-go" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-6 font-bold text-white transition hover:-translate-y-0.5 hover:bg-red">Best trips for your holiday <PlaneIcon size={18} /></Link>
              <Link href="/plan" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-bold shadow-sm transition hover:-translate-y-0.5">Start planning</Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-[6%] py-12">
          <Eyebrow>BEFORE YOU FLY</Eyebrow>
          <h2 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">Travel essentials</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {essentials.map(([Icon, title, text]) => (
              <article key={title} className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm">
                <span className="grid size-11 place-items-center rounded-2xl bg-mist text-navy"><Icon size={21} /></span>
                <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
                <p className="mb-0 mt-2 text-sm leading-7 text-ink/70">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold">
            <a href="https://www.eta.gov.lk/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-mist px-4 py-2.5 text-navy hover:bg-mist-200">Official Sri Lanka ETA site <ArrowUpRight size={15} /></a>
            <a href="https://www.ezairyu.mofa.go.jp/tabireg/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-mist px-4 py-2.5 text-navy hover:bg-mist-200">Register your trip on MOFA Tabireg <ArrowUpRight size={15} /></a>
            <a href="https://www.anzen.mofa.go.jp/info/pcinfectionspothazardinfo_006.html" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-mist px-4 py-2.5 text-navy hover:bg-mist-200">MOFA safety information for Sri Lanka <ArrowUpRight size={15} /></a>
          </div>
        </section>

        <section className="bg-snow px-[6%] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <Eyebrow>SHORT HOLIDAYS, WELL PLANNED</Eyebrow>
            <h2 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">Where to go on your holiday</h2>
            <p className="mt-3 max-w-2xl leading-7 text-ink/70">Sri Lanka has two monsoons that hit different coasts at different times, so there is always somewhere with good weather. Here is where we suggest for each Japanese holiday.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {japanHolidays.map((h) => (
                <Link key={h.id} href={`/when-to-go#${h.id}`} className="group rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <p className="text-xs font-bold tracking-[.12em] text-red-deep">{h.when.toUpperCase()}</p>
                  <h3 className="mt-1 text-2xl font-extrabold">{h.name}</h3>
                  <p className="mb-0 mt-2 line-clamp-3 text-sm leading-6 text-ink/70">{h.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-navy group-hover:text-red">See suggestions <ArrowUpRight size={15} /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-[6%] py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <Eyebrow>FEELS FAMILIAR</Eyebrow>
            <h2 className="text-balance text-4xl font-extrabold tracking-tight">Things you may recognise</h2>
            <div className="mt-6 space-y-4">
              {familiar.map(([title, text]) => (
                <div key={title} className="rounded-3xl bg-mist p-5">
                  <h3 className="font-extrabold">{title}</h3>
                  <p className="mb-0 mt-1 text-sm leading-7 text-ink/75">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>RESPECT AT SACRED SITES</Eyebrow>
            <h2 className="text-balance text-4xl font-extrabold tracking-tight">Temple etiquette</h2>
            <ul className="mt-6 space-y-3">
              {etiquette.map((rule) => (
                <li key={rule} className="flex gap-3 rounded-2xl border border-ink/10 bg-white px-5 py-4 text-sm font-medium leading-6">
                  <ShieldCheck size={18} className="mt-0.5 shrink-0 text-red" />{rule}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-navy-deep px-[6%] py-16 text-white sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 text-sm font-bold tracking-[.15em] text-blush-200"><PlaneIcon size={16} className="text-red" />A FEW USEFUL WORDS</p>
              <h2 className="text-4xl font-extrabold tracking-tight">Say hello like a local</h2>
              <p className="mt-3 leading-7 text-white/70">English is widely spoken in hotels and tourist areas, but a word or two in Sinhala or Tamil always brings a smile.</p>
              <dl className="mt-6 divide-y divide-white/10 rounded-3xl bg-white/5 px-5">
                {phrases.map(([word, meaning]) => (
                  <div key={word} className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                    <dt className="text-xl font-extrabold">{word}</dt>
                    <dd className="m-0 text-sm text-white/70">{meaning}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-[2rem] bg-white/5 p-7 sm:p-9">
              <p className="mb-2 inline-flex items-center gap-2 text-sm font-bold tracking-[.15em] text-blush-200"><span aria-hidden="true" className="size-2.5 rounded-full bg-red" />JAPAN AND SRI LANKA</p>
              <h2 className="text-3xl font-extrabold tracking-tight">A long friendship</h2>
              <p className="mt-4 leading-8 text-white/80">
                At the 1951 San Francisco Peace Conference, Ceylon&apos;s delegate J. R. Jayewardene, later President of Sri Lanka, quoted the Buddha:
              </p>
              <blockquote className="my-5 border-l-4 border-red pl-5 text-xl font-bold leading-8">&ldquo;Hatred ceases not by hatred, but by love.&rdquo;</blockquote>
              <p className="mb-0 leading-8 text-white/80">
                Ceylon gave up its claim to war reparations and supported Japan&apos;s return to the international community. A monument with these words stands at Kōtoku-in, home of the Great Buddha of Kamakura.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-[6%] py-16 text-center sm:py-20">
          <h2 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">Ready to plan?</h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-ink/70">Tell us your holiday dates and what you love. We will reply in English with a private route, and you can ask for milder food, a bathtub, shorter drives or a Japanese-speaking guide where available.</p>
          <Link href="/plan" className="mt-7 inline-flex min-h-14 items-center gap-2 rounded-full bg-navy px-7 font-bold text-white shadow-xl shadow-navy/25 transition hover:-translate-y-1 hover:bg-red">Plan my trip <PlaneIcon size={19} /></Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
