"use client";

/**
 * Sticky top header with the logo, links and a mobile menu.
 * On phones the links fold into a menu button.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { navLinks } from "@/content/site";
import { LangSwitch } from "./LangSwitch";
import { useT } from "@/i18n/client";

export function Header() {
  const pathname = usePathname();
  const t = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close the menu when the page changes.
  useEffect(() => setOpen(false), [pathname]);

  // Slight shadow after scrolling.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close with the Escape key.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={`sticky top-0 z-40 bg-brand text-white transition-shadow ${scrolled ? "shadow-lg shadow-brand/20" : ""}`}
    >
      <div className="wrap flex items-center justify-between gap-4 py-2">
        <Link href="/" aria-label={t("ZERO DOT Tech home")} className="rounded-lg">
          {/* only the ZD monogram in the header; the full name is in the footer, emails and share picture */}
          <Logo compact background="teal" height={56} priority className="h-12 w-auto sm:h-14" />
        </Link>

        <nav aria-label={t("Main")} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-medium transition-colors hover:bg-brand-light xl:px-3.5 ${
                    isActive(l.href) ? "bg-brand-light text-white" : "text-white/90"
                  }`}
                >
                  {t(l.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch />
          <Link href="/contact" className="btn btn-accent hidden whitespace-nowrap md:inline-flex lg:hidden xl:inline-flex">
            {t("Get a free demo")}
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-brand-light lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("Close menu") : t("Open menu")}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "close" : "menu"} size={24} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={t("Mobile")}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <ul className="wrap flex flex-col gap-1 py-3">
              <li>
                <Link href="/" className="block rounded-xl px-3 py-3 text-base font-medium hover:bg-brand-light">
                  {t("Home")}
                </Link>
              </li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`block rounded-xl px-3 py-3 text-base font-medium hover:bg-brand-light ${
                      isActive(l.href) ? "text-accent-light" : ""
                    }`}
                  >
                    {t(l.label)}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link href="/contact" className="btn btn-accent w-full">
                  {t("Get a free demo")}
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
