"use client";

import { useEffect, useRef, useState } from "react";
import { guideReply } from "@/lib/portfolioGuide";
import { playMessage, playSent } from "@/lib/aimSounds";

type Msg = { role: "user" | "assistant"; content: string; ts: number };

const APP_LABEL: Record<string, string> = {
  work: "work.explorer",
  happytrails: "Happy Trails AI",
  brainmode: "BrainMode",
  abrc: "Anti Brain Rot Club",
  phantomprd: "The Phantom PRD",
  governance: "AI Governance Framework",
  systemmap: "System Map",
  growth: "setup and checkout demo",
  soci: "SOCi Highlights",
  brainlab: "Brain Lab",
  spill: "Spill the Beans",
  resume: "Resume",
  contact: "Contact",
  whatsnew: "What's New",
  welcome: "Welcome",
};

const STARTERS = [
  "what does mariah do at OpenLoop?",
  "show me the setup and checkout demo",
  "what has she tested with real users?",
  "how did she help teams adopt AI?",
  "tell me about Happy Trails AI",
  "what's her github?",
  "show me her resume",
  "what does ABRC stand for?",
];

type Props = {
  onOpenApp: (id: string) => void;
};

export default function AIMChat({ onOpenApp }: Props) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "hi, i'm mariah's AIM-style chat assistant :)\nask me anything about mariah - i can show you her work, projects, the case studies, or how to navigate this site!",
      ts: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("portfolio chat");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  async function send(textOverride?: string) {
    const text = (textOverride ?? input).trim();
    if (!text || loading) return;
    setInput("");
    const next: Msg[] = [
      ...messages,
      { role: "user", content: text, ts: Date.now() },
    ];
    setMessages(next);
    playSent();
    setLoading(true);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 18000);
    let answer: string;
    try {
      const r = await fetch("/api/aim-chat", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.slice(1).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await r.json();
      if (!r.ok || typeof data.text !== "string" || !data.text.trim()) throw new Error();
      answer = data.text;
      setMode(data.mode === "openai" ? "OpenAI" : "built-in guide");
    } catch {
      answer = guideReply(text);
      setMode("built-in guide");
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
    setMessages(prev => [...prev, { role: "assistant", content: answer, ts: Date.now() }]);
    playMessage();
  }

  return (
    <div className="-m-3 flex flex-col" style={{ height: "calc(100% + 24px)" }}>
      {/* Title-bar-style header inside the AIM window */}
      <div
        className="px-2 py-1 flex items-center justify-between text-[11px]"
        style={{
          background: "linear-gradient(180deg, #FFD84D 0%, #F5B800 100%)",
          borderBottom: "1px solid #c79200",
        }}
      >
        <div className="flex items-center gap-2">
          <span style={{ fontSize: 14 }}>🏃</span>
          <strong>IM with mariahtheoptimist</strong>
        </div>
        <span className="text-[10px] italic">{mode}</span>
      </div>

      {/* Chat history */}
      <div
        role="log" aria-label="Chat messages" ref={scrollRef}
        className="aim-chat-log flex-1 overflow-auto p-3 space-y-2"
        style={{ background: "#fffef5", lineHeight: 1.4 }}
      >
        {messages.map((m, i) => (
          <Bubble key={i} msg={m} onOpenApp={onOpenApp} />
        ))}
        {loading && (
          <div className="text-[11px] italic text-[#888] pl-2">
            mariahtheoptimist is typing<span className="dots">...</span>
          </div>
        )}
      </div>

      {/* Starter chips */}
      {messages.length <= 1 && (
        <div
          className="px-2 py-2 flex flex-wrap gap-1"
          style={{ background: "#fffaeb", borderTop: "1px solid #c79200" }}
        >
          <span className="text-[10px] text-[#888] mr-1 self-center">try:</span>
          {STARTERS.map((s) => (
            <button
              key={s}
              className="px-2 py-0.5 text-[10px] bg-white border border-[#c79200] rounded-full hover:bg-[#fff3b3]"
              onClick={() => send(s)}
              disabled={loading}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input bar */}
      <div
        className="p-2 flex gap-2"
        style={{
          background: "#fff",
          borderTop: "2px solid #c79200",
        }}
      >
        <textarea
          rows={2}
          maxLength={2000}
          aria-label="Ask about Mariah"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          className="xp-inset flex-1"
          placeholder="type a message and hit enter..."
          style={{ fontFamily: "inherit", fontSize: 12, resize: "none" }}
        />
        <button
          className="xp-btn"
          onClick={() => send()}
          disabled={!input.trim() || loading}
          style={{ alignSelf: "stretch", paddingLeft: 16, paddingRight: 16 }}
        >
          Send
        </button>
      </div>

      <style>{`
        @keyframes blink-dots { 0%,20%{opacity:0}50%{opacity:1}100%{opacity:0} }
        .dots { animation: blink-dots 1s infinite; }
      `}</style>
    </div>
  );
}

// Match full URLs and bare domains (allowlisted TLDs so "next.js" etc. don't match).
const URL_RE =
  /((?:https?:\/\/|www\.)[^\s<]+|[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9-]+)*\.(?:com|org|net|io|dev|app|ai|website)(?:\/[^\s<]*)?)/gi;

/** Turn URLs / known bare domains in chat text into clickable links. */
function linkify(text: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(URL_RE)) {
    const raw = m[0];
    const idx = m.index ?? 0;
    // Skip email hosts (e.g. the "gmail.com" inside an address).
    if (idx > 0 && text[idx - 1] === "@") continue;
    if (idx > last) out.push(text.slice(last, idx));
    const trimmed = raw.replace(/[.,);:]+$/, "");
    const trailing = raw.slice(trimmed.length);
    const href = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    out.push(
      <a
        key={key++}
        className="xp-link"
        href={href}
        target="_blank"
        rel="noreferrer"
      >
        {trimmed}
      </a>,
    );
    if (trailing) out.push(trailing);
    last = idx + raw.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Bubble({
  msg,
  onOpenApp,
}: {
  msg: Msg;
  onOpenApp: (id: string) => void;
}) {
  // Extract [open:foo] tokens into clickable buttons
  const openMatches = msg.role === "user" ? [] : Array.from(new Set(
    Array.from(msg.content.matchAll(/\[open:([a-z]+)\]/gi), m => m[1].toLowerCase())
      .filter(id => Object.prototype.hasOwnProperty.call(APP_LABEL, id))
  ));
  const cleaned = msg.content.replace(/\[open:[a-z]+\]/gi, "").trim();
  const isMe = msg.role === "user";
  const name = isMe ? "you" : "mariahtheoptimist";
  const color = isMe ? "#a52a8c" : "#0a4ec3"; // hot pink vs AIM blue

  return (
    <div>
      <div className="text-[11px]" style={{ color }}>
        <strong>{name}:</strong>{" "}
        <span style={{ color: "#000" }} className="whitespace-pre-wrap">
          {linkify(cleaned)}
        </span>
      </div>
      {openMatches.length > 0 && (
        <div className="mt-1 pl-3 flex flex-wrap gap-1">
          {openMatches.map((id) => (
            <button
              key={id}
              className="xp-btn text-[11px]"
              onClick={() => onOpenApp(id)}
              style={{ padding: "2px 8px" }}
            >
              → open {APP_LABEL[id] || id}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
