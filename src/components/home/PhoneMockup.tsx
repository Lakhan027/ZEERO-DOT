"use client";

/**
 * Phone showing a WhatsApp chatbot conversation.
 * Messages appear one by one (with a "typing…" bubble) and then repeat.
 * If the visitor has "reduce motion" turned on, all messages show at once.
 */
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { WhatsAppIcon } from "../Icon";
import { useT } from "@/i18n/client";

type Msg = { from: "customer" | "bot"; text: string; time: string };

const conversation: Msg[] = [
  { from: "customer", text: "Hi, I have a small shop. Can you make a website for me?", time: "9:41" },
  { from: "bot", text: "Namaste! 🙏 Yes, we can. Websites start from ₹3,000 and are ready in 7 to 15 days.", time: "9:41" },
  { from: "customer", text: "Great! Can I see a demo first?", time: "9:42" },
  { from: "bot", text: "Of course ✅ The demo is free. Lakhan will call you within 2 hours.", time: "9:42" },
  { from: "customer", text: "Thank you! 😊", time: "9:42" },
];

export function PhoneMockup() {
  const t = useT();
  const reduce = useReducedMotion();
  const [count, setCount] = useState(reduce ? conversation.length : 0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (reduce) {
      setCount(conversation.length);
      return;
    }
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));

    (async () => {
      while (!cancelled) {
        setCount(0);
        await wait(700);
        for (let i = 0; i < conversation.length && !cancelled; i++) {
          if (conversation[i].from === "bot") {
            setTyping(true);
            await wait(1200);
            setTyping(false);
          } else {
            await wait(900);
          }
          if (cancelled) return;
          setCount(i + 1);
        }
        await wait(4000);
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [reduce]);

  return (
    <div
      role="img"
      aria-label={t("Example: the ZERO DOT Tech assistant answers a customer's website question and offers a free demo.")}
      className="relative mx-auto w-full max-w-[300px] sm:max-w-[320px]"
    >
      {/* Soft coral glow behind the phone */}
      <div aria-hidden className="absolute -inset-6 rounded-[48px] bg-accent/20 blur-3xl" />

      <div className="relative rounded-[40px] bg-[#0E1626] p-2.5 shadow-phone ring-1 ring-white/10">
        <div className="overflow-hidden rounded-[32px] bg-[#ECE5DD]" aria-hidden="true">
          {/* WhatsApp-style top bar */}
          <div className="flex items-center gap-2.5 bg-[#075E54] px-4 pb-3 pt-5 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-bold text-ink">ZD</span>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-[14px] font-semibold">{t("ZERO DOT Tech · Assistant")}</div>
              <div className="text-[11px] text-white/75">{typing ? t("typing…") : t("online")}</div>
            </div>
            <WhatsAppIcon size={20} className="ml-auto opacity-80" />
          </div>

          {/* Messages */}
          <div className="flex h-[340px] flex-col justify-end gap-2 px-3 py-3 text-[13px] leading-snug">
            <AnimatePresence initial={false}>
              {conversation.slice(0, count).map((m, i) => (
                <motion.div
                  key={i}
                  layout
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`max-w-[82%] rounded-xl px-3 py-2 shadow-sm ${
                    m.from === "customer" ? "self-end rounded-tr-sm bg-[#DCF8C6] text-[#111]" : "self-start rounded-tl-sm bg-white text-[#111]"
                  }`}
                >
                  {t(m.text)}
                  <span className="ml-2 inline-block translate-y-0.5 text-[10px] text-black/45">{m.time}</span>
                </motion.div>
              ))}
              {typing && (
                <motion.div
                  key="typing"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex gap-1 self-start rounded-xl rounded-tl-sm bg-white px-3 py-3 shadow-sm"
                >
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="h-1.5 w-1.5 animate-typing-dot rounded-full bg-black/50"
                      style={{ animationDelay: `${d * 0.15}s` }}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Fake input bar */}
          <div className="flex items-center gap-2 bg-[#F0F0F0] px-3 py-2.5">
            <div className="h-9 flex-1 rounded-full bg-white px-4 text-[12px] leading-9 text-black/40">{t("Type a message")}</div>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#075E54] text-white">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5 21 12 3 3.5v6.6L15 12 3 13.9Z" /></svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
