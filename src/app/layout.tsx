/**
 * Root layout: fonts, SEO defaults, Google Analytics and business info for Google.
 * The visible header/footer are added in app/(site)/layout.tsx so that
 * demo pages and the admin panel can have their own look.
 */
import type { Metadata, Viewport } from "next";
import { Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Analytics } from "@/components/Analytics";
import { LocalBusinessJsonLd } from "@/components/JsonLd";
import { MotionProvider } from "@/components/motion";

/** Theme font. To change it, swap Plus_Jakarta_Sans for another Google font here. */
const brandFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-brand",
});

/** Hindi (Devanagari) letters. Plus Jakarta Sans has none, so this is used for them. */
const hindiFont = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-deva",
  preload: false, // English visitors do not download it
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seo.defaultTitle, template: `%s | ${site.name} Jaipur` },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  applicationName: site.name,
  authors: [{ name: site.founder, url: site.linkedin }],
  creator: site.founder,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: site.seo.defaultTitle,
    description: site.seo.description,
  },
  twitter: { card: "summary_large_image", title: site.seo.defaultTitle, description: site.seo.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0A3D3D",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${brandFont.variable} ${hindiFont.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
        <LocalBusinessJsonLd />
        <Analytics />
      </body>
    </html>
  );
}
