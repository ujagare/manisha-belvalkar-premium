import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpenText, Check, Clock3, MapPin, Phone, Sparkles } from "lucide-react";

import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { BreadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { brand } from "@/lib/data";
import { socialMeta } from "@/lib/seo";

const BASE = "https://www.manishabelvalkar.com";
const description =
  "Looking for a Tarot reader in Pune? Book a private Tarot consultation with Dr. Manisha Belvalkar — 30+ years of practice, in Erandwane or online.";

export const metadata: Metadata = {
  title: "Tarot Reader in Pune — Manisha Belvalkar",
  description,
  alternates: { canonical: "/tarot-reader-pune" },
  ...socialMeta({
    title: "Tarot Reader in Pune — Dr. Manisha Belvalkar",
    description,
    image: "/images/page-heroes/services-hero.webp",
    path: "/tarot-reader-pune",
  }),
};

const readings = [
  {
    icon: Sparkles,
    title: "Career & direction",
    text: "A reading can illuminate the dynamics behind a decision, the strengths you are underusing and the timing of the choices ahead.",
  },
  {
    icon: BookOpenText,
    title: "Relationships & patterns",
    text: "See recurring situations more honestly — what keeps repeating, what you can change and which conversations deserve attention.",
  },
  {
    icon: Check,
    title: "Clarity without certainty",
    text: "Cards support reflection. They do not remove uncertainty or make choices for you, and you decide what to carry forward.",
  },
];

const formats = [
  ["30 minutes", "A focused reading for one clear question. Best when you already know what you want to explore."],
  ["60 minutes", "A deeper consultation with context, related patterns and practical next steps. Most clients choose this."],
  ["Online", "The same private reading by secure video, for clients outside Pune and Mumbai."],
];

const faqs = [
  {
    q: "Who is the Tarot reader in Pune?",
    a: "Readings in Pune are held by Dr. Manisha Belvalkar, a spiritual mentor with over 30 years of practice in Tarot, soul purpose reading, Goddess attunement and chakra therapy.",
  },
  {
    q: "Where is the Pune reading held?",
    a: "Private sessions take place by appointment in Erandwane, Pune. Online readings are available across India. The address or private video link is shared after confirmation.",
  },
  {
    q: "What should I ask in a Tarot reading?",
    a: "Open questions work best — for example, 'What am I not seeing clearly?' or 'What would help me move forward?' Bring context, but keep sensitive details private if you prefer.",
  },
  {
    q: "Can a reading predict the future?",
    a: "Tarot is used here for reflection and perspective, not guaranteed prediction. It does not replace medical, legal, financial or mental-health advice.",
  },
  {
    q: "How do I book a session in Pune?",
    a: "Write through the contact page or WhatsApp with the area you want to explore and your preferred city. The team will suggest the earliest suitable slot.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Tarot reading in Pune",
  serviceType: "Tarot consultation",
  description: "Private Tarot consultation in Pune with Dr. Manisha Belvalkar — reflective guidance for career, relationships and direction.",
  url: `${BASE}/tarot-reader-pune`,
  provider: { "@id": `${BASE}/#person` },
  areaServed: ["Pune", "Maharashtra", "India"],
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: `${BASE}/contact`,
    servicePhone: brand.phoneHref.replace("tel:", ""),
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function TarotReaderPunePage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Tarot Reader in Pune", path: "/tarot-reader-pune" }]} />

      <PageHero
        eyebrow="Tarot Reader · Pune"
        image="/images/page-heroes/services-hero.webp"
        imageAlt="Tarot cards laid out for a private consultation"
        title={<span>A Tarot reader in Pune who listens first.</span>}
        subtitle="Private consultations with Dr. Manisha Belvalkar — thoughtful, unhurried guidance built on more than 30 years of practice."
      />

      <section className="bg-cream px-4 py-12 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1100px]">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">A reading, not a verdict</p>
              <h2 className="mt-3 font-serif text-[1.7rem] leading-tight text-charcoal sm:text-4xl lg:text-5xl">
                Perspective you can <em className="text-primary">actually use.</em>
              </h2>
              <p className="mt-4 text-sm leading-7 text-warmgray sm:text-base sm:leading-8">
                A good reading leaves you clearer than when you arrived — not more dependent on an answer. Manisha&apos;s approach pairs intuitive Tarot with ordinary, practical conversation so the insight has somewhere to land.
              </p>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-3">
            {readings.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07}>
                <article className="h-full rounded-2xl border border-parchment bg-white p-5 sm:p-7">
                  <item.icon className="size-5 text-gold-deep" strokeWidth={1.4} />
                  <h3 className="mt-3 font-serif text-xl text-charcoal">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-warmgray">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary-deeper px-4 py-12 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1100px]">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">Choose a format</p>
            <h2 className="mt-3 font-serif text-[1.7rem] leading-tight sm:text-4xl lg:text-5xl">
              The right reading, <em className="text-gold-light">for the question you have.</em>
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:mt-12 md:grid-cols-3">
            {formats.map(([title, text], index) => (
              <Reveal key={title} delay={index * 0.08}>
                <div className="border-t border-gold/40 pt-5">
                  <h3 className="font-serif text-2xl text-gold-light">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-white/75">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-9">
              <Button href="/services/tarot-consultation-60" variant="gold" size="lg">See consultation details <ArrowUpRight className="size-4" /></Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory px-4 py-12 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[1100px] gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
          <Reveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">Pune, by appointment</p>
              <h2 className="mt-3 font-serif text-[1.7rem] leading-tight text-charcoal sm:text-4xl">A quiet room in Erandwane.</h2>
              <p className="mt-4 text-sm leading-7 text-warmgray sm:text-base sm:leading-8">
                In-person readings are held at the Pune practice, with online sessions for clients elsewhere. We share the exact address or a private video link once your slot is confirmed.
              </p>
              <div className="mt-6 space-y-3 text-sm text-charcoal">
                <p className="flex items-start gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-gold-deep" />B211, Krishnanagar Housing Society, Near Mhatre Bridge, Erandwane Gaon, Pune 411004</p>
                <p className="flex items-center gap-3"><Clock3 className="size-4 shrink-0 text-gold-deep" />By appointment · sessions from 11 AM</p>
                <p className="flex items-center gap-3"><Phone className="size-4 shrink-0 text-gold-deep" /><a href={brand.phoneHref} className="hover:text-primary">{brand.phone}</a></p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/contact" variant="gold" size="lg">Book a reading <ArrowUpRight className="size-4" /></Button>
                <Button href={brand.whatsappHref} variant="outline" size="lg">Ask on WhatsApp</Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-parchment bg-white p-5 sm:p-8">
              <h3 className="font-serif text-xl text-charcoal sm:text-2xl">Before you book</h3>
              <div className="mt-4 divide-y divide-parchment">
                {faqs.map((item) => (
                  <details key={item.q} className="group py-3">
                    <summary className="cursor-pointer list-none text-sm font-semibold text-charcoal marker:hidden group-open:text-primary">{item.q}</summary>
                    <p className="mt-2 text-sm leading-7 text-warmgray">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream px-4 py-12 sm:px-8 sm:py-20">
        <Reveal>
          <div className="mx-auto flex max-w-[1100px] flex-col items-start justify-between gap-5 rounded-2xl border border-gold/30 bg-mist px-6 py-7 sm:flex-row sm:items-center sm:px-10 sm:py-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">Your question, your pace</p>
              <h2 className="mt-2 font-serif text-2xl text-charcoal sm:text-3xl">Begin with a conversation, not a commitment.</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" variant="primary" size="lg">Enquire about a reading <ArrowUpRight className="size-4" /></Button>
              <Link href="/insights/preparing-for-a-tarot-consultation" className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-primary hover:underline">How to prepare <Check className="size-4" /></Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
