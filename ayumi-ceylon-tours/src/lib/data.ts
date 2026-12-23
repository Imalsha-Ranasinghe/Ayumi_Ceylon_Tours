const U = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
const P = (slug: string) => `/images/places/${slug}.jpg`;

export const IMG = {
  sigiriya: U("photo-1711797750174-c3750dd9d7c9"),
  ella: U("photo-1574611122955-5baa61496637"),
  galle: U("photo-1749655048167-2be2e0bc0c34"),
  mirissa: U("photo-1679754767470-d0dda4882da2"),
  tea: U("photo-1559038300-07cb5d6c3d27"),
};

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

export type Theme = "heritage" | "highlands" | "coast" | "wildlife";

export type Destination = {
  slug: string; name: string; img: string; color: string; soft: string; region: string;
  best: string; stay: string; tag: string; overview: string;
  todo: [string, string][]; getting: string; tips: string[];
  /** Months (1-12) with the most reliable weather. */
  months: number[];
  theme: Theme;
  lat: number; lng: number;
  /** Practical note written for travellers coming from Japan. */
  japan: string;
};

const RED = { color: "#D92B35", soft: "#FDEDEE" };
const NAVY = { color: "#0B1F6E", soft: "#EEF1FA" };
const BLUE = { color: "#1E3A9E", soft: "#EEF1FA" };

const DRY_ZONE = [1, 2, 3, 4, 6, 7, 8, 9];
const SOUTH_WEST = [12, 1, 2, 3, 4];
const EAST = [5, 6, 7, 8, 9];

export const destinations: Destination[] = [
  { slug: "sigiriya", name: "Sigiriya", img: IMG.sigiriya, ...RED, region: "Cultural Triangle", theme: "heritage",
    best: "Jan – Apr, Jun – Sep", months: DRY_ZONE, stay: "2 days", tag: "The fortress in the sky", lat: 7.957, lng: 80.7603,
    overview: "Sigiriya is a 5th-century palace built on top of a giant rock rising out of the jungle. Climb it at sunrise for cool air, soft light and views over an endless green plain. The area is also home to cave temples, ancient gardens and village life.",
    todo: [
      ["Sigiriya Rock at sunrise", "Over a thousand steps lead past frescoes and the Lion's Paws gateway to the summit ruins."],
      ["Pidurangala viewpoint", "A shorter, rockier hike that gives you the classic view of Sigiriya itself."],
      ["Dambulla cave temples", "Painted caves filled with Buddha statues, a short drive from Sigiriya."],
      ["Village cooking lesson", "Cook rice and curry with a local family using home-grown ingredients."],
    ],
    getting: "About 4–5 hours by road from Colombo. Your private driver handles the journey.",
    tips: ["Start the climb early to beat the heat and crowds", "Wear sturdy shoes and carry water", "Cover shoulders and knees at temples"],
    japan: "There is no shade and no shop at the top, so bring water and a hat and aim to start at opening time. The many steps are steep in places; let us know about knee or height concerns and we can suggest Pidurangala or a ground-level visit instead." },
  { slug: "ella", name: "Ella", img: IMG.ella, ...NAVY, region: "Hill Country", theme: "highlands",
    best: "Jan – Mar, Jun – Sep", months: [1, 2, 3, 6, 7, 8, 9], stay: "2 days", tag: "Tea hills and train rides", lat: 6.8667, lng: 81.0466,
    overview: "A small, relaxed town in the cool hills, surrounded by tea estates and waterfalls. Ella is famous for one of the world's most scenic train rides and for easy walks with big views.",
    todo: [
      ["Kandy to Ella train", "Wind slowly through misty tea country with the doors open and the hills passing by."],
      ["Nine Arches Bridge", "A graceful stone viaduct in the jungle. Time your visit with a passing train."],
      ["Little Adam's Peak", "An easy sunrise hike with a wide view over the valley."],
      ["Tea factory visit", "See how leaves become Ceylon tea, then taste it fresh."],
    ],
    getting: "Scenic train from Kandy takes about 6–7 hours. Road transfers are also available.",
    tips: ["Book train seats early in busy months", "Bring a light jacket for cool mornings", "Mornings are usually clearest for views"],
    japan: "Reserved train seats sell out quickly in busy months, so ask us early. If six hours on a train is too long for a short holiday, ride just the most scenic section and let your driver meet you at a station along the way." },
  { slug: "galle", name: "Galle", img: IMG.galle, ...RED, region: "South Coast", theme: "coast",
    best: "Dec – Apr", months: SOUTH_WEST, stay: "2 days", tag: "A walled colonial port", lat: 6.0329, lng: 80.2168,
    overview: "Galle Fort is a UNESCO World Heritage Site: a living old town inside thick sea walls. Wander lanes of cafés, galleries and boutiques, then watch the sun drop into the ocean from the ramparts.",
    todo: [
      ["Rampart sunset walk", "Stroll the fort walls as the sky turns pink and gold."],
      ["Boutique and café lanes", "Small shops, gem and craft stores, and cosy places for coffee."],
      ["Lighthouse and clock tower", "Two of the fort's best-loved photo spots."],
      ["South coast drive", "Palm-lined roads and quiet beaches just outside town."],
    ],
    getting: "About 2 hours from Colombo by expressway.",
    tips: ["Visit the walls at sunset", "Explore on foot, the fort is compact", "Mid-day is hot, so plan a café break"],
    japan: "Compact and walkable, Galle Fort suits a slow half-day of sightseeing, a little like exploring an old castle town. A good first beach-side stop during the New Year holidays." },
  { slug: "mirissa", name: "Mirissa", img: IMG.mirissa, ...BLUE, region: "South Coast", theme: "coast",
    best: "Nov – Apr", months: [11, 12, 1, 2, 3, 4], stay: "2–3 days", tag: "Palm beaches and whales", lat: 5.9483, lng: 80.4716,
    overview: "A crescent bay of golden sand, clear water and swaying palms. Mirissa is the place to slow down, swim, watch sunsets and, in season, head out to sea to look for whales.",
    todo: [
      ["Whale watching", "Seasonal boat trips from the harbour. Choose an operator that keeps a respectful distance."],
      ["Coconut Tree Hill", "A famous palm-topped headland, lovely at sunrise."],
      ["Beach sunset dinner", "Fresh seafood with your toes in the sand."],
      ["Swim, snorkel or surf", "Gentle bays for beginners and more active spots nearby."],
    ],
    getting: "Around 40–60 minutes from Galle by road.",
    tips: ["Whale season runs roughly Nov to Apr", "Take motion-sickness tablets for boat trips", "Use reef-safe sunscreen"],
    japan: "Whale season lines up well with the New Year and spring holidays, and blue whales are often seen offshore. Boats leave very early and the sea can be rough, so bring motion-sickness tablets from home." },

  // Colombo and the west coast
  { slug: "colombo", name: "Colombo", img: P("colombo"), ...NAVY, region: "West Coast", theme: "heritage",
    best: "Dec – Mar", months: [12, 1, 2, 3], stay: "1 day", tag: "Arrival city, temples and markets", lat: 6.9271, lng: 79.8612,
    overview: "Sri Lanka's busy commercial capital is usually your first and last stop. It mixes colonial buildings, Buddhist and Hindu temples, lively markets and a seafront promenade, and it is a comfortable place to rest after a long flight.",
    todo: [
      ["Gangaramaya Temple", "An eclectic Buddhist temple and museum, with the calm Seema Malaka pavilion on Beira Lake."],
      ["Galle Face Green at sunset", "Join local families on the seafront for street food and kites."],
      ["Pettah markets", "Crowded, colourful bazaar streets full of spices, fabrics and fruit."],
      ["Dutch Hospital Precinct", "A restored colonial building with cafés, restaurants and shops."],
    ],
    getting: "Around 30–45 minutes from Bandaranaike International Airport by expressway, depending on traffic.",
    tips: ["Traffic is heavy at rush hour, so leave extra time for the airport", "Cover shoulders and knees at temples", "Evenings at Galle Face are cooler and lively"],
    japan: "A good place to rest after the flight. Colombo has Japanese restaurants and well-stocked supermarkets if you would like something familiar on your first or last evening." },
  { slug: "bentota", name: "Bentota", img: P("bentota"), ...BLUE, region: "West Coast", theme: "coast",
    best: "Nov – Apr", months: [11, 12, 1, 2, 3, 4], stay: "2 days", tag: "Easy beach and river days", lat: 6.4253, lng: 79.9958,
    overview: "A wide golden beach where the Bentota River meets the sea. Bentota is relaxed and easy to reach, with river boat trips, water sports and two beautiful gardens created by the Bawa brothers.",
    todo: [
      ["River and mangrove boat trip", "Glide through mangrove channels to look for monitor lizards, birds and small island temples."],
      ["Lunuganga and Brief Garden", "The gardens of architect Geoffrey Bawa and his brother, landscape artist Bevis Bawa."],
      ["Water sports", "Jet skis, windsurfing and banana boats on the calm river mouth."],
      ["Turtle conservation visit", "Learn about sea-turtle protection on this stretch of coast."],
    ],
    getting: "About 1.5 hours from Colombo and around 2 hours from the airport by expressway.",
    tips: ["The sea can be rough outside Nov–Apr, so swim only where lifeguards advise", "Book Lunuganga tours in advance", "Choose turtle centres that release hatchlings promptly"],
    japan: "A relaxing final stop: close enough to the airport for a late flight home, so you can spend your last day on the beach instead of in a car." },

  // Hill country
  { slug: "kandy", name: "Kandy", img: P("kandy"), ...RED, region: "Hill Country", theme: "heritage",
    best: "Jan – Apr, Jul – Aug", months: [1, 2, 3, 4, 7, 8], stay: "2 days", tag: "Temple of the Sacred Tooth", lat: 7.2936, lng: 80.6413,
    overview: "Sri Lanka's last royal capital sits around a lake in green hills. It is a UNESCO World Heritage city and home to the Temple of the Sacred Tooth Relic, one of the most important places in the Buddhist world.",
    todo: [
      ["Temple of the Tooth ceremony", "Drummers and offerings fill the temple during the daily puja ceremonies."],
      ["Royal Botanical Gardens, Peradeniya", "Huge trees, an orchid house and a famous avenue of palms."],
      ["Kandyan dance performance", "Fire walkers, drummers and dancers in traditional costume."],
      ["Lake walk and viewpoint", "Circle the lake, then look down on the city from the white Buddha statue."],
    ],
    getting: "About 3–4 hours by road from Colombo, or a scenic train ride.",
    tips: ["Wear white or light-coloured, modest clothing to the temple", "Shoes are left outside; bring socks for hot stones", "Arrive early for the evening ceremony"],
    japan: "Kandy's Esala Perahera, a great night procession with decorated elephants and dancers, is held in July or August (dates follow the lunar calendar) and can line up with Obon. Hotels fill very early, so tell us your dates as soon as you can." },
  { slug: "nuwara-eliya", name: "Nuwara Eliya", img: P("nuwara-eliya"), ...NAVY, region: "Hill Country", theme: "highlands",
    best: "Feb – Apr", months: [1, 2, 3, 4], stay: "1–2 days", tag: "Cool air and tea estates", lat: 6.9497, lng: 80.7891,
    overview: "At almost 1,900 metres, Nuwara Eliya is cool, misty and green. Rolling tea estates, colonial-era bungalows, a pink-brick post office and Gregory Lake give it the nickname 'Little England'.",
    todo: [
      ["Tea estate and factory tour", "Walk the rows with a tea plucker, then taste fresh high-grown tea."],
      ["Gregory Lake", "Boat rides, lakeside walks and picnic spots."],
      ["Strawberry farms and markets", "The cool climate grows fruit and vegetables you won't see on the coast."],
      ["Early start for Horton Plains", "The best base for the World's End hike."],
    ],
    getting: "Around 2–2.5 hours from Kandy by road. The nearest railway station is Nanu Oya on the Kandy–Ella line.",
    tips: ["Pack a warm layer, nights can drop close to 10°C", "April is the town's busy season", "Mornings are usually clearer than afternoons"],
    japan: "Cool, green and misty, it feels a little like a Japanese highland resort town. A welcome break from the heat between the ancient cities and the coast." },
  { slug: "horton-plains", name: "Horton Plains", img: P("horton-plains"), ...BLUE, region: "Hill Country", theme: "highlands",
    best: "Jan – Mar", months: [1, 2, 3], stay: "Half day", tag: "The World's End cliff", lat: 6.802, lng: 80.807,
    overview: "A high, windswept plateau of grassland and cloud forest within the Central Highlands World Heritage Site. A loop trail of about 9 km leads to World's End, a sheer cliff dropping hundreds of metres, and on to Baker's Falls.",
    todo: [
      ["World's End viewpoint", "Arrive before the mist rolls in for views that stretch towards the south coast."],
      ["Baker's Falls", "A pretty waterfall along the loop trail."],
      ["Wildlife spotting", "Sambar deer graze the plains; look out for endemic birds."],
      ["Cloud-forest walk", "Mossy trees and highland flowers along the trail."],
    ],
    getting: "About 1–1.5 hours from Nuwara Eliya. Start before dawn for the clearest views.",
    tips: ["Mist often covers the view by mid-morning", "Plastic is checked at the entrance; bring a reusable bottle", "Wear layers and good walking shoes"],
    japan: "The loop is about 3 hours of easy-to-moderate walking, similar to a day hike in a Japanese national park. Bring a windproof jacket for the cold early start." },

  // Cultural Triangle
  { slug: "anuradhapura", name: "Anuradhapura", img: P("anuradhapura"), ...RED, region: "Cultural Triangle", theme: "heritage",
    best: "Jan – Apr, Jun – Sep", months: DRY_ZONE, stay: "1 day", tag: "Sri Lanka's first great capital", lat: 8.3114, lng: 80.4037,
    overview: "For more than a thousand years this was the island's capital. Today it is a UNESCO World Heritage sacred city of enormous white stupas, ancient reservoirs and the Sri Maha Bodhi, a sacred fig tree grown from a cutting of the tree under which the Buddha attained enlightenment.",
    todo: [
      ["Sri Maha Bodhi", "One of the oldest documented trees in the world, still a living place of worship."],
      ["Ruwanwelisaya stupa", "A gleaming white dome surrounded by a wall of elephant sculptures."],
      ["Jetavanaramaya", "A vast brick stupa, once among the tallest structures of the ancient world."],
      ["Mihintale", "The hill where Buddhism is said to have been introduced to Sri Lanka."],
    ],
    getting: "About 4–5 hours from Colombo, or 1.5–2 hours from Sigiriya.",
    tips: ["Sites are spread out, so explore by car or bicycle", "Wear white and remove shoes at sacred sites", "Full-moon Poya days are moving but very busy"],
    japan: "One of the most important Buddhist pilgrimage sites in the world, and deeply meaningful for many Japanese visitors. Mornings and late afternoons are cooler for walking barefoot on the sacred grounds." },
  { slug: "polonnaruwa", name: "Polonnaruwa", img: P("polonnaruwa"), ...NAVY, region: "Cultural Triangle", theme: "heritage",
    best: "Jan – Apr, Jun – Sep", months: DRY_ZONE, stay: "1 day", tag: "Medieval royal city", lat: 7.9403, lng: 81.0188,
    overview: "The island's medieval capital is compact, shady and easy to explore. Palaces, temples and the serene rock-cut Buddhas of Gal Vihara sit beside a huge ancient reservoir.",
    todo: [
      ["Gal Vihara", "Four great Buddha figures carved into a single granite face."],
      ["The Quadrangle", "A cluster of beautifully carved temples, including the circular Vatadage."],
      ["Cycle the ruins", "Flat, shaded paths make the old city ideal by bicycle."],
      ["Parakrama Samudra", "A vast 12th-century reservoir, lovely at sunset."],
    ],
    getting: "About 1–1.5 hours from Sigiriya.",
    tips: ["Start early before the midday heat", "Buy tickets at the museum before entering", "Bring socks for the hot stones at shrines"],
    japan: "Compact and easy to cycle, Polonnaruwa rewards a slow morning, a bit like exploring Nara's temples by bicycle." },
  { slug: "dambulla", name: "Dambulla", img: P("dambulla"), ...BLUE, region: "Cultural Triangle", theme: "heritage",
    best: "Jan – Apr, Jun – Sep", months: DRY_ZONE, stay: "Half day", tag: "Painted cave temples", lat: 7.8567, lng: 80.649,
    overview: "Set high on a rocky outcrop, the Dambulla cave temples are a UNESCO World Heritage Site. Five caves are filled with Buddha statues and covered in centuries-old paintings.",
    todo: [
      ["Cave temples", "Walk through painted caves lined with seated and reclining Buddhas."],
      ["Golden Temple", "The large golden Buddha at the foot of the rock."],
      ["Views from the rock", "Look out over the plains towards Sigiriya."],
      ["Dambulla market", "One of the island's largest fruit and vegetable markets."],
    ],
    getting: "About 30 minutes from Sigiriya.",
    tips: ["Remove shoes and hats before entering the caves", "Steps are steep and hot at midday", "Photography rules apply inside the caves"],
    japan: "Easy to combine with Sigiriya on the same day. The climb is shorter than Sigiriya's but the stone steps get hot, so go in the morning." },

  // Wildlife
  { slug: "yala", name: "Yala", img: P("yala"), ...RED, region: "Deep South", theme: "wildlife",
    best: "Feb – Jul", months: [2, 3, 4, 5, 6, 7], stay: "1–2 days", tag: "Leopard country", lat: 6.3725, lng: 81.5185,
    overview: "Sri Lanka's best-known national park, a mix of scrub, lagoons and beaches. Yala has one of the highest leopard densities in the world, along with elephants, sloth bears, crocodiles and hundreds of bird species.",
    todo: [
      ["Morning jeep safari", "Set out at dawn when animals are most active."],
      ["Afternoon safari", "Golden light and a second chance to spot leopards."],
      ["Sithulpawwa rock temple", "An ancient monastery on a rock deep in the park area."],
      ["Kirinda beach temple", "A temple perched on boulders above the ocean."],
    ],
    getting: "Around 2–3 hours by road from Ella or Mirissa.",
    tips: ["Wear neutral colours and bring binoculars", "Sightings are never guaranteed, so allow two drives", "The main block usually closes for part of Sep–Oct"],
    japan: "Jeep tracks are bumpy and dusty: bring a mask or scarf, a hat and sunscreen. Early starts mean an early night, so we keep the evening light." },
  { slug: "udawalawe", name: "Udawalawe", img: P("udawalawe"), ...NAVY, region: "Deep South", theme: "wildlife",
    best: "All year", months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], stay: "1 day", tag: "Elephants in the open", lat: 6.4744, lng: 80.8987,
    overview: "Open grassland around a large reservoir makes Udawalawe one of the most reliable places in Asia to see wild elephants, all year round. It sits conveniently between the hills and the south coast.",
    todo: [
      ["Jeep safari", "Herds of elephants, water buffalo, crocodiles and birds of prey."],
      ["Elephant Transit Home", "Watch orphaned elephant calves being fed before they return to the wild."],
      ["Birdwatching", "Eagles, kingfishers and peacocks are common."],
      ["Break the journey", "An easy stop between Ella and the south coast."],
    ],
    getting: "About 2 hours from Ella and 2–2.5 hours from Mirissa.",
    tips: ["Afternoon safaris fit neatly into a travel day", "Check Transit Home feeding times in advance", "Bring a hat; there is little shade"],
    japan: "A great safari for families and first-timers: elephant sightings are very likely, and it fits into a short trip without an extra night." },
  { slug: "minneriya", name: "Minneriya", img: P("minneriya"), ...BLUE, region: "Cultural Triangle", theme: "wildlife",
    best: "Jul – Oct", months: [7, 8, 9, 10], stay: "Half day", tag: "The Gathering of elephants", lat: 8.035, lng: 80.8975,
    overview: "In the dry season, as water elsewhere disappears, hundreds of elephants come to graze on the shores of Minneriya's ancient reservoir. 'The Gathering' is one of the largest meetings of Asian elephants anywhere.",
    todo: [
      ["Afternoon jeep safari", "Herds move onto the grasslands in the late afternoon."],
      ["Kaudulla and Hurulu", "Nearby parks where guides go when herds move."],
      ["Birdlife on the reservoir", "Pelicans, storks and eagles along the shore."],
      ["Combine with Sigiriya", "An easy afternoon trip from the Cultural Triangle."],
    ],
    getting: "About 30–45 minutes from Sigiriya.",
    tips: ["Peak gathering is usually around August and September", "Your guide chooses the park based on recent sightings", "Bring a camera with a zoom lens"],
    japan: "The Gathering peaks around August, which lines up perfectly with Obon. Combine it with Sigiriya and the east coast for a summer-holiday trip." },

  // East coast
  { slug: "trincomalee", name: "Trincomalee", img: P("trincomalee"), ...RED, region: "East Coast", theme: "coast",
    best: "May – Sep", months: EAST, stay: "2–3 days", tag: "Calm summer seas", lat: 8.5874, lng: 81.2152,
    overview: "Built around one of the world's finest natural harbours, Trincomalee has long white beaches at Nilaveli and Uppuveli, coral reefs to snorkel and a dramatic clifftop Hindu temple.",
    todo: [
      ["Pigeon Island National Park", "Snorkel over coral with reef fish and, often, blacktip reef sharks."],
      ["Nilaveli and Uppuveli beaches", "Long stretches of soft sand and calm water."],
      ["Koneswaram Temple", "A colourful Hindu temple on Swami Rock above the sea."],
      ["Harbour and fort", "Fort Frederick and views over the natural harbour."],
    ],
    getting: "About 2–2.5 hours from Sigiriya.",
    tips: ["Book Pigeon Island trips for the morning", "Use reef-safe sunscreen and don't touch the coral", "The sea is rough from Nov to Feb"],
    japan: "Calm, clear water when the south coast is rough: the best beach choice for Obon and Silver Week." },
  { slug: "pasikudah", name: "Pasikudah", img: P("pasikudah"), ...NAVY, region: "East Coast", theme: "coast",
    best: "May – Sep", months: EAST, stay: "2 days", tag: "Shallow turquoise bay", lat: 7.928, lng: 81.561,
    overview: "A long, shallow, reef-protected bay where you can wade far out into warm, clear water. Pasikudah is quiet and made for doing very little.",
    todo: [
      ["Swim and wade", "Gentle water that stays shallow for a long way out."],
      ["Snorkelling", "Small reefs at the edges of the bay."],
      ["Batticaloa", "A lagoon town with an old Dutch fort and a lighthouse."],
      ["Sunrise on the beach", "The east coast faces the morning sun."],
    ],
    getting: "About 2.5–3 hours from Sigiriya.",
    tips: ["Best visited May to September", "There are few shops outside the hotels", "Bring water shoes for the reef edges"],
    japan: "Gentle water makes it ideal for families and non-swimmers, and a restful end to an Obon trip." },
  { slug: "arugam-bay", name: "Arugam Bay", img: P("arugam-bay"), ...BLUE, region: "East Coast", theme: "coast",
    best: "Apr – Oct", months: [4, 5, 6, 7, 8, 9, 10], stay: "2–3 days", tag: "Surf town on the east coast", lat: 6.8406, lng: 81.8368,
    overview: "A laid-back surf village with point breaks for every level, palm-fringed beaches and lagoons where elephants and wading birds feed. Kumana National Park is close by.",
    todo: [
      ["Surf lessons", "Gentler breaks such as Baby Point and Whiskey Point suit beginners."],
      ["Lagoon safari", "Elephants, crocodiles and birds around Pottuvil lagoon."],
      ["Kumana National Park", "A quieter park famous for birdlife."],
      ["Elephant Rock at sunset", "A short walk to a big view over the coast."],
    ],
    getting: "About 3 hours from Ella.",
    tips: ["The surf season runs roughly April to October", "Respect local dress codes away from the beach", "Many places close in the off-season"],
    japan: "Uncrowded summer waves for surfers from Japan, and gentle beginner breaks if you'd like to try surfing for the first time." },
];

export const destinationBySlug = (slug: string) => destinations.find((d) => d.slug === slug);

/** Places shown on the home page. */
export const featured = ["sigiriya", "kandy", "ella", "galle", "mirissa", "yala", "trincomalee", "anuradhapura"];

export const themes: { id: Theme; label: string }[] = [
  { id: "heritage", label: "Culture & heritage" },
  { id: "highlands", label: "Hill country & tea" },
  { id: "coast", label: "Coast & beaches" },
  { id: "wildlife", label: "Wildlife & safari" },
];

/** Straight-line distance in km, used to suggest nearby places. */
export function distanceKm(a: Destination, b: Destination) {
  const r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r;
  const dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

/** Weather overview for each month. Monsoon timing varies from year to year. */
export const monthNotes: Record<number, string> = {
  1: "Dry and sunny on the south and west coasts, in the hills and the Cultural Triangle. Peak season. The east coast is wet.",
  2: "One of the driest months across most of the island. Excellent almost everywhere except the far east.",
  3: "Hot and dry. A great month for the south, the west, the hills and the ancient cities.",
  4: "Hot, with afternoon showers starting. Sinhala and Tamil New Year in mid-April, and Nuwara Eliya's busy season.",
  5: "The south-west monsoon reaches the west and south coasts. The east coast season begins. Vesak lanterns at the May full moon.",
  6: "Wet in the south-west, but dry and bright on the east coast and in the Cultural Triangle.",
  7: "The east coast is at its best. Elephants start gathering at Minneriya. Kandy's Esala Perahera falls in July or August.",
  8: "Peak east-coast beach weather, and the Minneriya Gathering at its height.",
  9: "A last good month on the east coast. Yala's main block usually closes for part of September and October.",
  10: "Inter-monsoon: showers across the island, often in the afternoon. Quieter, greener and good value.",
  11: "Rain easing in the south-west late in the month as the north-east monsoon reaches the east. Whale season starts at Mirissa.",
  12: "The south and west coasts and the hills turn dry. Festive peak season. The east coast is wet.",
};

/** Japanese holiday periods and where in Sri Lanka they work best. */
export const japanHolidays = [
  { id: "new-year", name: "New Year holidays", when: "Late Dec – early Jan", months: [12, 1],
    picks: ["galle", "mirissa", "bentota", "kandy", "ella", "sigiriya"],
    note: "Peak season, dry on the south and west coasts with whale watching at Mirissa. Flights and hotels fill early, so plan ahead." },
  { id: "spring", name: "Spring break", when: "March", months: [3],
    picks: ["sigiriya", "dambulla", "kandy", "nuwara-eliya", "horton-plains", "ella", "yala", "mirissa"],
    note: "One of the best months overall, dry almost everywhere. Ideal for a first visit that combines culture, tea country and beach." },
  { id: "golden-week", name: "Golden Week", when: "Late Apr – early May", months: [4, 5],
    picks: ["sigiriya", "dambulla", "kandy", "nuwara-eliya", "yala", "udawalawe", "arugam-bay"],
    note: "The south-west monsoon usually arrives in May, so favour the Cultural Triangle, the hills, safaris and the east coast. Vesak lanterns (May full moon) sometimes fall just after the holiday." },
  { id: "obon", name: "Obon", when: "Mid-August", months: [8],
    picks: ["sigiriya", "minneriya", "polonnaruwa", "kandy", "trincomalee", "pasikudah", "arugam-bay"],
    note: "Head east for calm seas while the south-west coast is rainy. The Minneriya elephant gathering peaks, and Kandy's Esala Perahera often falls in July or August." },
  { id: "silver-week", name: "Silver Week", when: "Mid/late September (some years)", months: [9],
    picks: ["anuradhapura", "polonnaruwa", "minneriya", "trincomalee", "pasikudah", "ella"],
    note: "The east coast and the Cultural Triangle are the safest choices. Parts of Yala usually close around this time." },
] as const;

export type Trip = {
  slug: string; name: string; days: number; kind: string[]; img: string; color: string; soft: string;
  about: string; stops: string[]; holiday?: (typeof japanHolidays)[number]["id"];
};

export const trips: Trip[] = [
  { slug: "golden-week-highlights", name: "Golden Week Highlights", days: 6, kind: ["culture", "nature"], img: P("kandy"), ...RED, holiday: "golden-week",
    about: "Sigiriya, Kandy's sacred temple and cool tea hills, timed for the start of May.", stops: ["Colombo", "Sigiriya", "Dambulla", "Kandy", "Nuwara Eliya"] },
  { slug: "obon-elephants-east-coast", name: "Obon: Elephants & East Coast", days: 8, kind: ["culture", "wildlife", "beach"], img: P("minneriya"), ...NAVY, holiday: "obon",
    about: "Ancient cities, the great elephant gathering and calm summer seas.", stops: ["Sigiriya", "Minneriya", "Polonnaruwa", "Trincomalee"] },
  { slug: "new-year-by-the-sea", name: "New Year by the Sea", days: 7, kind: ["beach", "culture"], img: P("bentota"), ...BLUE, holiday: "new-year",
    about: "Galle Fort, whale watching at Mirissa and an easy last beach day near the airport.", stops: ["Colombo", "Galle", "Mirissa", "Bentota"] },
  { slug: "ceylon-classic", name: "The Best of Ceylon", days: 11, kind: ["culture", "nature", "beach"], img: IMG.tea, ...NAVY,
    about: "Culture, tea country and coast in one private journey.",
    stops: ["Colombo", "Sigiriya", "Kandy", "Ella", "Yala", "Galle", "Mirissa"] },
  { slug: "ancient-cities", name: "Ancient Cities & Sacred Sites", days: 6, kind: ["culture"], img: P("anuradhapura"), ...RED,
    about: "A Buddhist heritage journey through the island's great royal capitals.", stops: ["Anuradhapura", "Polonnaruwa", "Dambulla", "Sigiriya", "Kandy"] },
  { slug: "heritage-week", name: "Heritage Week", days: 7, kind: ["culture"], img: IMG.sigiriya, ...RED,
    about: "A slower week among ancient ruins and temples.", stops: ["Colombo", "Sigiriya", "Kandy"] },
  { slug: "tea-and-trains", name: "Tea & Trains", days: 6, kind: ["nature"], img: IMG.ella, ...NAVY,
    about: "Hill-country railways and tea-estate stays.", stops: ["Kandy", "Nuwara Eliya", "Horton Plains", "Ella"] },
  { slug: "wild-sri-lanka", name: "Wild Sri Lanka", days: 7, kind: ["wildlife", "beach"], img: P("yala"), ...BLUE,
    about: "Elephants, leopards and whales, from the hills to the southern seas.", stops: ["Ella", "Udawalawe", "Yala", "Mirissa"] },
  { slug: "south-coast-escape", name: "South Coast Escape", days: 8, kind: ["beach", "culture"], img: IMG.mirissa, ...BLUE,
    about: "Galle's old streets, then easy days at Mirissa.", stops: ["Galle", "Mirissa"] },
];

export const gallery = [
  { src: IMG.sigiriya, cap: "Sigiriya", kind: "culture" }, { src: IMG.ella, cap: "Ella", kind: "nature" },
  { src: IMG.tea, cap: "Tea country", kind: "nature" }, { src: IMG.galle, cap: "Galle Fort", kind: "culture" },
  { src: IMG.mirissa, cap: "Mirissa", kind: "beach" },
  { src: P("kandy"), cap: "Kandy", kind: "culture" }, { src: P("anuradhapura"), cap: "Anuradhapura", kind: "culture" },
  { src: P("dambulla"), cap: "Dambulla cave temples", kind: "culture" }, { src: P("polonnaruwa"), cap: "Polonnaruwa", kind: "culture" },
  { src: P("colombo"), cap: "Gangaramaya Temple, Colombo", kind: "culture" },
  { src: P("nuwara-eliya"), cap: "Tea estate, Nuwara Eliya", kind: "nature" }, { src: P("horton-plains"), cap: "Horton Plains", kind: "nature" },
  { src: P("minneriya"), cap: "Elephants at Minneriya", kind: "wildlife" }, { src: P("yala"), cap: "Yala National Park", kind: "wildlife" },
  { src: P("udawalawe"), cap: "Udawalawe", kind: "wildlife" },
  { src: P("arugam-bay"), cap: "Arugam Bay", kind: "beach" }, { src: P("trincomalee"), cap: "Nilaveli, Trincomalee", kind: "beach" },
  { src: P("pasikudah"), cap: "Pasikudah", kind: "beach" }, { src: P("bentota"), cap: "Bentota", kind: "beach" },
];
