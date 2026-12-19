/**
 * Demo sites have their own look (no ZERO DOT Tech header), but keep a
 * small banner at the top and an advert strip at the bottom.
 */
import Link from "next/link";
import { waLink } from "@/lib/whatsapp";

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="relative z-50 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-brand px-4 py-2 text-center text-[13px] text-white">
        <span>
          <b className="text-accent-light">Sample website</b> made by ZERO DOT Tech (names and details are examples)
        </span>
        <Link href="/work" className="font-semibold underline underline-offset-2 hover:text-accent-light">
          ← Back to ZERO DOT Tech
        </Link>
      </div>
      {children}
      <div className="bg-[#0E1626] py-5 text-white">
        <div className="wrap flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <span className="text-[15px]">Want a website like this for your business?</span>
          <a
            href={waLink("Hi ZERO DOT Tech, I saw your demo website. I want one for my business.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent btn-sm"
          >
            ZERO DOT Tech · WhatsApp +91 96808 41772
          </a>
        </div>
      </div>
    </>
  );
}
