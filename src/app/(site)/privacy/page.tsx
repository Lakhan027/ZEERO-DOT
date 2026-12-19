import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How ZERO DOT Tech collects, uses and protects the details you share with us.",
  alternates: { canonical: "/privacy" },
};

const updated = "6 November 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy Policy" text={`Last updated: ${updated}`} />
      <section className="section">
        <div className="wrap prose-simple max-w-3xl">
          <p>
            This page explains, in simple words, what information {site.name} (&ldquo;we&rdquo;) collects when you use this
            website, and how we use it. We follow India&apos;s Digital Personal Data Protection Act, 2023.
          </p>

          <h2>What we collect</h2>
          <ul>
            <li>Details you type in our contact form: name, mobile number, email, business name, business type, services you need, budget, how you want to be contacted, and your message.</li>
            <li>The page you sent the form from, and the date and time.</li>
            <li>If you use the chat assistant: your messages, and your name and number if you choose to share them.</li>
            <li>If Google Analytics is switched on: basic, anonymous visit information such as pages viewed and device type.</li>
          </ul>

          <h2>Why we collect it</h2>
          <ul>
            <li>To call, WhatsApp or email you about your enquiry.</li>
            <li>To send you a thank-you email if you give your email address.</li>
            <li>To understand which pages are useful, so we can improve the website.</li>
          </ul>
          <p>We never sell your details, and we never send you spam.</p>

          <h2>Where it is stored</h2>
          <p>
            Your enquiry is stored securely in our database (Supabase) and sent to us by email (Resend). Only {site.founder}{" "}
            can see your enquiries, through a password-protected admin page.
          </p>
          <p>
            Chat assistant messages are answered by Google Gemini, an AI service. Please do not share private
            information such as bank details in the chat.
          </p>

          <h2>How long we keep it</h2>
          <p>We keep enquiries for up to 3 years, or less if you ask us to delete them.</p>

          <h2>Your rights</h2>
          <p>
            You can ask us to show, correct or delete your details at any time. Email{" "}
            <a className="font-semibold text-accent-text underline" href={`mailto:${site.email}`}>{site.email}</a> or WhatsApp{" "}
            {site.phoneDisplay}, and we will do it within 7 days.
          </p>

          <h2>Cookies</h2>
          <p>
            This site does not use advertising cookies. If Google Analytics is switched on, it uses cookies to count visits
            anonymously. The admin area uses one secure cookie to keep {site.founder} logged in.
          </p>

          <h2>Contact</h2>
          <p>
            {site.name}, {site.city}, {site.region}. Phone / WhatsApp: {site.phoneDisplay}. Email: {site.email}.
          </p>
        </div>
      </section>
    </>
  );
}
