"use client";

/**
 * AI chat assistant (Gemini). Sits above the WhatsApp button.
 * Answers in Hindi or English and can save the visitor as a lead.
 * Shown only when GEMINI_API_KEY is set (see (site)/layout.tsx).
 */
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Icon, WhatsAppIcon } from "./Icon";
import { LogoMark } from "./Logo";
import { waLink } from "@/lib/whatsapp";
import { trackEvent } from "./Analytics";
import { useLang, useT } from "@/i18n/client";

type Msg = { role: "user" | "model"; text: string };

const GREETING = "Namaste! 🙏 I am the ZERO DOT Tech assistant. Ask me anything about websites, apps, prices or how we work, in Hindi or English.";
const suggestions = ["Website kitne mein banegi?", "How long does it take?", "Hotel ke liye kya milega?", "I want a free demo"];

export function ChatWidget() {
  const pathname = usePathname();
  const t = useT();
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [leadSaved, setLeadSaved] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 80);
  }, [open]);

  const close = () => {
    setOpen(false);
    setTimeout(() => launcherRef.current?.focus(), 250);
  };

  async function send(text: string) {
    const q = text.trim().slice(0, 1000);
    if (!q || busy) return;
    const next = [...msgs, { role: "user" as const, text: q }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // The greeting is not sent; the conversation starts with the visitor.
        body: JSON.stringify({ messages: next, leadSaved, page: pathname, lang }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; reply?: string; leadSaved?: boolean };
      if (data.leadSaved && !leadSaved) trackEvent("generate_lead", { form_type: "chat", page: pathname });
      if (data.leadSaved) setLeadSaved(true);
      setMsgs((m) => [...m, { role: "model", text: data.reply || t("Sorry, something went wrong. Please WhatsApp us at +91 96808 41772.") }]);
    } catch {
      setMsgs((m) => [...m, { role: "model", text: t("No internet connection? Please try again, or WhatsApp us at +91 96808 41772.") }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {/* Launcher: sits just above the WhatsApp button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            ref={launcherRef}
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => {
              setOpen(true);
              trackEvent("chat_open", { page: pathname });
            }}
            aria-haspopup="dialog"
            aria-controls="kt-chat"
            className="fixed bottom-[calc(80px+env(safe-area-inset-bottom))] md:bottom-[calc(86px+env(safe-area-inset-bottom))] right-[calc(18px+env(safe-area-inset-right))] z-50 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white shadow-lift ring-2 ring-accent/70 transition-transform hover:scale-105"
          >
            <Icon name="sparkle" size={18} className="text-accent-light" />
            <span>{t("Ask us")}</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            id="kt-chat"
            role="dialog"
            aria-modal="false"
            aria-label={t("ZERO DOT Tech chat assistant")}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.22 }}
            onKeyDown={(e) => e.key === "Escape" && close()}
            className="fixed inset-x-2 bottom-[calc(8px+env(safe-area-inset-bottom))] z-[60] flex h-[min(620px,calc(100dvh-80px))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-lift sm:inset-x-auto sm:bottom-[calc(18px+env(safe-area-inset-bottom))] sm:right-[calc(18px+env(safe-area-inset-right))] sm:w-[390px]"
          >
            {/* Header */}
            <div className="flex items-center gap-3 bg-brand px-4 py-3 text-white">
              <LogoMark size={36} />
              <div className="min-w-0 flex-1 leading-tight">
                <b className="block">{t("ZERO DOT Tech Assistant")}</b>
                <small className="text-[12px] text-onbrand">{t("Replies instantly · Hindi & English")}</small>
              </div>
              <a
                href={waLink("Hi ZERO DOT Tech, I was chatting on your website.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-whatsapp text-whatsapp-ink"
                aria-label={t("Continue on WhatsApp")}
                title={t("Continue on WhatsApp")}
              >
                <WhatsAppIcon size={20} />
              </a>
              <button type="button" onClick={close} aria-label={t("Close chat")} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-brand-light">
                <Icon name="close" size={22} />
              </button>
            </div>

            {/* Messages */}
            <div ref={listRef} className="flex flex-1 flex-col gap-2.5 overflow-y-auto bg-ground p-3.5" aria-live="polite" aria-relevant="additions">
              {[{ role: "model" as const, text: t(GREETING) }, ...msgs].map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[86%] whitespace-pre-line break-words rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed ${
                    m.role === "model" ? "self-start rounded-tl-sm border border-line bg-white text-ink" : "self-end rounded-tr-sm bg-brand text-white"
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {busy && (
                <div className="flex gap-1 self-start rounded-2xl rounded-tl-sm border border-line bg-white px-3.5 py-3.5" role="status" aria-label={t("Assistant is typing")}>
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 animate-typing-dot rounded-full bg-brand/60" style={{ animationDelay: `${d * 0.15}s` }} />
                  ))}
                </div>
              )}
              {leadSaved && (
                <p className="self-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">{t("✓ Details shared with Lakhan")}</p>
              )}
            </div>

            {/* Suggestions (only before the first question) */}
            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-1.5 border-t border-line bg-white px-3 pt-2.5">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(t(s))}
                    className="min-h-9 rounded-full border border-accent/60 bg-accent-soft/50 px-3 text-[13px] font-medium text-brand hover:bg-accent-soft"
                  >
                    {t(s)}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              className="flex items-end gap-2 bg-white p-3"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <label htmlFor="kt-chat-input" className="sr-only">{t("Type your message")}</label>
              <textarea
                id="kt-chat-input"
                ref={inputRef}
                rows={1}
                maxLength={1000}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                placeholder={t("Type here…")}
                className="input max-h-28 min-h-11 resize-none py-2.5"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label={t("Send")}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-ink transition-colors hover:bg-accent-hover disabled:opacity-50"
              >
                <Icon name="arrow" size={20} strokeWidth={2.5} />
              </button>
            </form>
            <p className="bg-white px-3 pb-2 text-center text-[11px] text-ink-soft">{t("AI assistant. For exact prices, Lakhan will confirm on a call.")}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
