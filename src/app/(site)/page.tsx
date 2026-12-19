import Link from "next/link";
import { getT } from "@/i18n/server";
import { Hero } from "@/components/home/Hero";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { BusinessTypes } from "@/components/home/BusinessTypes";
import { Steps } from "@/components/home/Steps";
import { TrustStrip } from "@/components/home/TrustStrip";
import { Comparison } from "@/components/home/Comparison";
import { DeviceShowcase } from "@/components/home/DeviceShowcase";
import { CallBand } from "@/components/CallBand";
import { BigProjectBand } from "@/components/BigProjectBand";
import { WebsiteKinds } from "@/components/WebsiteKinds";
import { Packages } from "@/components/Packages";
import { ProjectCard } from "@/components/ProjectCard";
import { FounderCard } from "@/components/FounderCard";
import { SectionHead } from "@/components/SectionHead";
import { ContactForm } from "@/components/ContactForm";
import { ContactCards } from "@/components/ContactCards";
import { Icon } from "@/components/Icon";
import { Stagger, StaggerItem } from "@/components/motion";
import { projects } from "@/content/projects";

export default async function HomePage() {
  const t = await getT();
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <Hero />
      <TrustStrip />

      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow={t("Why go online")}
            title={t("Your customers are searching on their phones")}
            text={t("If they can't find you, they find someone else. Here is what changes when your business is online.")}
          />
          <Comparison />
        </div>
      </section>

      <section id="services" className="section bg-white">
        <div className="wrap">
          <SectionHead
            eyebrow={t("What we do")}
            title={t("Everything your business needs online")}
            text={t("Pick one service or a full package. We explain everything in simple words.")}
          />
          <ServicesGrid />
        </div>
      </section>

      <section className="section bg-mint/60">
        <div className="wrap">
          <DeviceShowcase />
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHead
            eyebrow={t("Who we work with")}
            title={t("Websites for every type of business")}
            text={t("Tap your business to get a free demo made for it.")}
          />
          <BusinessTypes />
        </div>
      </section>

      <section id="static-or-dynamic" className="section bg-mint/60">
        <div className="wrap">
          <SectionHead
            eyebrow={t("Static or dynamic?")}
            title={t("Which type of website do you need?")}
            text={t("There are two types. Here is the difference in simple words, so you pay only for what you need.")}
          />
          <WebsiteKinds />
        </div>
      </section>

      <section id="prices" className="section">
        <div className="wrap">
          <SectionHead
            eyebrow={t("Packages")}
            title={t("Clear prices, no hidden charges")}
            text={t("Starting prices. The final price depends on what you need, and we tell you before we start.")}
          />
          <Packages />
          <div className="mt-12">
            <CallBand />
          </div>
          <div className="mt-6">
            <BigProjectBand />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHead eyebrow={t("How it works")} title={t("From first call to going live")} />
          <Steps />
        </div>
      </section>

      <section id="work" className="section">
        <div className="wrap">
          <SectionHead
            eyebrow={t("Sample work")}
            title={t("See what your website could look like")}
            text={t("Open these on your phone. Try the booking form and the chat assistant.")}
          />
          <Stagger className="grid gap-5 md:grid-cols-2">
            {featured.map((p) => (
              <StaggerItem key={p.slug} className="h-full">
                <ProjectCard project={p} />
              </StaggerItem>
            ))}
          </Stagger>
          <Link href="/work" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-accent-text underline underline-offset-2">
            {t("See all our work")} <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <FounderCard />
        </div>
      </section>

      <section id="contact" className="section surface-hero">
        <div className="wrap grid items-start gap-10 lg:grid-cols-2">
          <div>
            <SectionHead
              tone="light"
              eyebrow={t("Contact")}
              title={t("Get a free demo for your business")}
              text={t("Leave your name and number. We will call you back within 2 hours (10 am – 8 pm).")}
              className="mb-6"
            />
            <ContactCards tone="dark" />
          </div>
          <div className="text-ink">
            <ContactForm variant="quick" idPrefix="home" />
          </div>
        </div>
      </section>
    </>
  );
}
