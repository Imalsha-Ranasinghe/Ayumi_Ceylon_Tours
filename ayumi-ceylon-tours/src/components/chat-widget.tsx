"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING = "Hi! I'm the Ayumi Ceylon assistant. Ask me about our tours, destinations or how to get a quote.";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  // Scroll to the newest message
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const send = async () => {
    const content = text.trim();
    if (!content || loading) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setText("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      if (res.status === 429) {
        setMessages([...next, { role: "assistant", content: "You're sending messages very fast. Please wait a few minutes, or use WhatsApp." }]);
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error();
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "Sorry, something went wrong. Please try WhatsApp or the Plan page." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-4 z-50 flex h-[480px] max-h-[75vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#12313B] px-5 py-4 text-white">
            <div>
              <p className="font-extrabold">Ayumi Ceylon</p>
              <p className="text-xs text-white/70">Ask us anything</p>
            </div>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)}>
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F5FAF9] p-4 text-sm">
            <p className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white p-3 shadow-sm">{GREETING}</p>
            {messages.map((m, i) => (
              <p
                key={i}
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl p-3 ${
                  m.role === "user" ? "ml-auto rounded-br-sm bg-[#12B5A6] text-white" : "rounded-bl-sm bg-white shadow-sm"
                }`}
              >
                {m.content}
              </p>
            ))}
            {loading && <p className="w-fit rounded-2xl bg-white p-3 text-[#12313B]/60 shadow-sm">Typing...</p>}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 border-t border-[#12313B]/10 p-3">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type your question"
              maxLength={500}
              className="min-w-0 flex-1 rounded-full border-2 border-[#12313B]/10 px-4 py-2.5 text-sm outline-none focus:border-[#12B5A6]"
            />
            <button
              type="button"
              aria-label="Send"
              onClick={send}
              disabled={loading || !text.trim()}
              className="grid size-11 place-items-center rounded-full bg-[#086483] text-white transition hover:bg-[#28b2d1] disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        type="button"
        aria-label={open ? "Close chat" : "Open customer support chat"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-4 z-50 inline-flex min-h-16 items-center gap-3 rounded-full border-2 border-white bg-[#086483] px-5 text-white shadow-2xl shadow-[#086483]/50 ring-2 ring-[#28b2d1]/50 transition duration-200 hover:-translate-y-1 hover:bg-[#28b2d1] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#28b2d1]"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        <span className="text-sm font-extrabold tracking-wide">{open ? "Close chat" : "Chat with us"}</span>
      </button>
    </>
  );
}
