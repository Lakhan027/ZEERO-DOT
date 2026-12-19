"use client";

import { useState } from "react";
import { useT } from "@/i18n/client";

export function CopyButton({ text, dark = false }: { text: string; dark?: boolean }) {
  const t = useT();
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={`btn btn-sm ${dark ? "btn-outline-light" : "btn-outline"}`}
      aria-label={t("Copy {text}", { text })}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard blocked - ignore */
        }
      }}
    >
      <span aria-live="polite">{copied ? t("Copied ✓") : t("Copy")}</span>
    </button>
  );
}
