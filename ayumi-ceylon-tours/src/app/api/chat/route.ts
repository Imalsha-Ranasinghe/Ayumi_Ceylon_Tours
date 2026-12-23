import { NextResponse } from "next/server";

// export const runtime = "nodejs";

// EDIT THIS: the bot only knows what you write here
const SYSTEM = `You are the support assistant for Ayumi Ceylon Tours, a company that plans private tours in Sri Lanka.
Facts:
- All trips are private: own route, guide and driver, fully adjustable.
- Most visitors are travellers from Japan. The website and tours are in English. A Japanese-speaking guide can be requested in the planner, subject to availability (never promise one).
- Destinations: Colombo, Bentota, Galle, Mirissa (south/west coast, best Dec-Apr); Kandy, Nuwara Eliya, Horton Plains, Ella (hill country); Sigiriya, Dambulla, Anuradhapura, Polonnaruwa, Minneriya (Cultural Triangle); Yala, Udawalawe (safari); Trincomalee, Pasikudah, Arugam Bay (east coast, best May-Sep). See /destinations.
- Japanese holidays: New Year -> south/west coast and hills; Golden Week -> Cultural Triangle, hills, safaris; Obon and Silver Week -> east coast, Cultural Triangle and the Minneriya elephant gathering. See /when-to-go.
- Practical advice for Japanese travellers (time difference, plugs, money, tipping, temple etiquette) is on /japan-guide.
- Sample itineraries, including short trips for Japanese holidays, are on /trips.
- Prices are not fixed. We prepare a personal quote from dates, group size, accommodation and route.
- To request a quote, visitors use the Plan page (/plan). They can also contact us on WhatsApp: +94 70 000 0000.
- Visa/ETA rules change; tell visitors to check https://www.eta.gov.lk/.
Rules:
- Answer in the visitor's language, in 1-4 short sentences.
- Never invent prices, availability, policies or phone numbers. If you don't know, say so and point to /plan or WhatsApp.
- Only discuss Sri Lanka travel and our services.
- Do not ask for passport numbers, payment details or other sensitive data.`;

// Simple rate limit: 15 messages per visitor IP per 10 minutes.
// In-memory, so it resets on server restart and is per server instance.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 15;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many messages" }, { status: 429 });
  }

  const { messages } = await req.json().catch(() => ({ messages: null }));
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  // Keep the last 10 messages, valid roles only, capped length
  const clean = messages
    .slice(-10)
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role as "user" | "assistant", content: m.content.slice(0, 1000) }));
  while (clean[0]?.role === "assistant") clean.shift(); // must start with a user message
  if (clean.length === 0 || clean[clean.length - 1].role !== "user") {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Chat service is not configured" }, { status: 503 });
  }

  // Keep this default aligned with the model currently available to new API users.
  const model = process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite";

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM }] },
          contents: clean.map((m) => ({
            role: m.role === "assistant" ? "model" : "user", // Gemini calls the bot "model"
            parts: [{ text: m.content }],
          })),
          generationConfig: { maxOutputTokens: 400 },
        }),
      }
    );

    if (!res.ok) {
      console.error("Gemini error:", res.status, await res.text());
      return NextResponse.json({ error: "Chat failed" }, { status: 500 });
    }

    const data = await res.json();
    const reply = (data.candidates?.[0]?.content?.parts ?? [])
      .map((p: { text?: string }) => p.text ?? "")
      .join("");
    if (!reply) return NextResponse.json({ error: "Empty reply" }, { status: 500 });
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("Chat error:", err);
    return NextResponse.json({ error: "Chat failed" }, { status: 500 });
  }
}
