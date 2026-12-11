const U = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

export const IMG = {
  sigiriya: U("photo-1711797750174-c3750dd9d7c9"),
  ella: U("photo-1574611122955-5baa61496637"),
  galle: U("photo-1749655048167-2be2e0bc0c34"),
  mirissa: U("photo-1679754767470-d0dda4882da2"),
  tea: U("photo-1559038300-07cb5d6c3d27"),
};

export const destinations = [
  { slug: "sigiriya", name: "Sigiriya", img: IMG.sigiriya, color: "#FF8A3D", soft: "#FFEBD9", region: "Cultural Triangle",
    best: "Jan – Apr", stay: "2 days", tag: "The fortress in the sky",
    overview: "Sigiriya is a 5th-century palace built on top of a giant rock rising out of the jungle. Climb it at sunrise for cool air, soft light and views over an endless green plain. The area is also home to cave temples, ancient gardens and village life.",
    todo: [
      ["Sigiriya Rock at sunrise", "Over a thousand steps lead past frescoes and the Lion's Paws gateway to the summit ruins."],
      ["Pidurangala viewpoint", "A shorter, rockier hike that gives you the classic view of Sigiriya itself."],
      ["Dambulla cave temples", "Painted caves filled with Buddha statues, a short drive from Sigiriya."],
      ["Village cooking lesson", "Cook rice and curry with a local family using home-grown ingredients."],
    ],
    getting: "About 4–5 hours by road from Colombo. Your private driver handles the journey.",
    tips: ["Start the climb early to beat the heat and crowds", "Wear sturdy shoes and carry water", "Cover shoulders and knees at temples"] },
  { slug: "ella", name: "Ella", img: IMG.ella, color: "#2DB57A", soft: "#E2F6EC", region: "Hill Country",
    best: "Jan – Mar", stay: "2 days", tag: "Tea hills and train rides",
    overview: "A small, relaxed town in the cool hills, surrounded by tea estates and waterfalls. Ella is famous for one of the world's most scenic train rides and for easy walks with big views.",
    todo: [
      ["Kandy to Ella train", "Wind slowly through misty tea country with the doors open and the hills passing by."],
      ["Nine Arches Bridge", "A graceful stone viaduct in the jungle. Time your visit with a passing train."],
      ["Little Adam's Peak", "An easy sunrise hike with a wide view over the valley."],
      ["Tea factory visit", "See how leaves become Ceylon tea, then taste it fresh."],
    ],
    getting: "Scenic train from Kandy takes about 6–7 hours. Road transfers are also available.",
    tips: ["Book train seats early in busy months", "Bring a light jacket for cool mornings", "Mornings are usually clearest for views"] },
  { slug: "galle", name: "Galle", img: IMG.galle, color: "#4DA8FF", soft: "#E3F1FF", region: "South Coast",
    best: "Dec – Apr", stay: "2 days", tag: "A walled colonial port",
    overview: "Galle Fort is a UNESCO World Heritage Site: a living old town inside thick sea walls. Wander lanes of cafés, galleries and boutiques, then watch the sun drop into the ocean from the ramparts.",
    todo: [
      ["Rampart sunset walk", "Stroll the fort walls as the sky turns pink and gold."],
      ["Boutique and café lanes", "Small shops, gem and craft stores, and cosy places for coffee."],
      ["Lighthouse and clock tower", "Two of the fort's best-loved photo spots."],
      ["South coast drive", "Palm-lined roads and quiet beaches just outside town."],
    ],
    getting: "About 2 hours from Colombo by expressway.",
    tips: ["Visit the walls at sunset", "Explore on foot, the fort is compact", "Mid-day is hot, so plan a café break"] },
  { slug: "mirissa", name: "Mirissa", img: IMG.mirissa, color: "#12B5A6", soft: "#DDF6F3", region: "South Coast",
    best: "Nov – Apr", stay: "2–3 days", tag: "Palm beaches and whales",
    overview: "A crescent bay of golden sand, clear water and swaying palms. Mirissa is the place to slow down, swim, watch sunsets and, in season, head out to sea to look for whales.",
    todo: [
      ["Whale watching", "Seasonal boat trips from the harbour. Choose an operator that keeps a respectful distance."],
      ["Coconut Tree Hill", "A famous palm-topped headland, lovely at sunrise."],
      ["Beach sunset dinner", "Fresh seafood with your toes in the sand."],
      ["Swim, snorkel or surf", "Gentle bays for beginners and more active spots nearby."],
    ],
    getting: "Around 40–60 minutes from Galle by road.",
    tips: ["Whale season runs roughly Nov to Apr", "Take motion-sickness tablets for boat trips", "Use reef-safe sunscreen"] },
];

export const trips = [
  { slug: "ceylon-classic", name: "The Best of Ceylon", days: 11, kind: ["culture", "nature", "beach"], img: IMG.tea, color: "#FF6B5B", soft: "#FFECE8",
    about: "Culture, tea country and coast in one private journey.",
    stops: ["Colombo", "Sigiriya", "Kandy", "Ella", "Yala", "Galle", "Mirissa"] },
  { slug: "heritage-week", name: "Heritage Week", days: 7, kind: ["culture"], img: IMG.sigiriya, color: "#FF8A3D", soft: "#FFEBD9",
    about: "A slower week among ancient ruins and temples.", stops: ["Colombo", "Sigiriya", "Kandy"] },
  { slug: "tea-and-trains", name: "Tea & Trains", days: 6, kind: ["nature"], img: IMG.ella, color: "#2DB57A", soft: "#E2F6EC",
    about: "Hill-country railways and tea-estate stays.", stops: ["Kandy", "Nuwara Eliya", "Ella"] },
  { slug: "south-coast-escape", name: "South Coast Escape", days: 8, kind: ["beach", "culture"], img: IMG.mirissa, color: "#12B5A6", soft: "#DDF6F3",
    about: "Galle's old streets, then easy days at Mirissa.", stops: ["Galle", "Mirissa"] },
];

export const gallery = [
  { src: IMG.sigiriya, cap: "Sigiriya", kind: "culture" }, { src: IMG.ella, cap: "Ella", kind: "nature" },
  { src: IMG.tea, cap: "Tea country", kind: "nature" }, { src: IMG.galle, cap: "Galle Fort", kind: "culture" },
  { src: IMG.mirissa, cap: "Mirissa", kind: "beach" },
  { src: IMG.mirissa.replace("w=1400", "w=1401"), cap: "Southern shore", kind: "beach" },
];