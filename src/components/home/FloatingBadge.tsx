"use client";

/** Small notification card that gently floats beside the hero phone (decoration only). */
import { motion } from "framer-motion";
import { Icon, type IconName } from "../Icon";

export function FloatingBadge({
  icon,
  title,
  text,
  className = "",
  delay = 0,
  tone = "teal",
}: {
  icon: IconName;
  title: string;
  text: string;
  className?: string;
  delay?: number;
  tone?: "teal" | "coral";
}) {
  return (
    <motion.div
      aria-hidden
      className={`absolute z-10 flex items-center gap-2.5 rounded-2xl bg-white px-3 py-2.5 text-ink shadow-lift ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
      transition={{
        opacity: { duration: 0.4, delay: 0.6 + delay },
        scale: { duration: 0.4, delay: 0.6 + delay },
        y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay },
      }}
    >
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${tone === "coral" ? "bg-accent-soft text-accent-text" : "bg-mint text-brand"}`}>
        <Icon name={icon} size={18} />
      </span>
      <span className="leading-tight">
        <b className="block text-[13px]">{title}</b>
        <span className="block text-[11.5px] text-ink-soft">{text}</span>
      </span>
    </motion.div>
  );
}
