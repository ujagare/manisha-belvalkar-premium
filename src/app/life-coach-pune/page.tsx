import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Clock3, MapPin, Phone, Sparkles } from "lucide-react";

import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { BreadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { brand } from "@/lib/data";
import { socialMeta } from "@/lib/seo";

const BASE = "https://www.manishabelvalkar.com";
const description =
  "Looking for a life coach in Pune? Work with Dr. Manisha Belvalkar — 30+ years in Tarot, soul purpose and clarity alignment. In person in Erandwane or online.";

export const metadata: Metadata = {
  title: "Life Coach in Pune — Spiritual Mentor",
  description,
  alternates: { canonical: "/life-coach-pune" },
  ...socialMeta({
    title: "Life Coach in Pune — Dr. Manisha Belvalkar",
    description,
    image: "/images/page-heroes/mentoring-hero.webp",
    path: "/life-coach-pune",
  }),
};

const focusAreas = [
  {
    title: "Career & crossroads",
    text: "A decision that feels bigger than a pros-and-cons list. We slow it down, name what is really at stake and look at the patterns behind the choice.",
  },
  {
    title: "Purpose & alignment",
    text: "When outer success feels incomplete, we explore the work, relationships and rhythms that would make daily life feel genuinely your own.",
  },
  {
    title: "Relationships & boundaries",
    text: "Understand repeating dynamics, practise clearer boundaries and choose conversations from steadiness rather than reaction.",
  },
  {
    title: "Confidence & inner steadiness",
    text: "Build a quieter, more reliable sense of direction — one that does not disappear the moment circumstances change.",
  },
];

const steps = [
  ["01", "Name the real question", "Before the session, write down the situation, what you have tried and what a good outcome would feel like. No preparation is required beyond honesty."],
  ["02", "Reflect with depth", "Tarot and intuitive mentoring act as a mirror — surfacing blind spots, strengths and the timing of the choices in front of you."],
  ["03", "Leave with a next step", "Every conversation closes with two or three grounded actions you can take that week, plus remedies or practices where helpful."],
];

const faqs = [
  {
    q: "Where do life coaching sessions happen in Pune?",
    a: "Sessions are held by appointment in Erandwane, Pune, and online for clients elsewhere. The exact address and directions are shared when your slot is confirmed.",
  },
  {
    q: "Is life coaching the same as therapy?",
    a: "No. Coaching supports reflection, clarity and practical next steps. It does not diagnose or treat a physical or mental-health condition, and it does not replace a qualified professional.",
  },
  {
    q: "Do I need to believe in Tarot to benefit?",
    a: "No. Many clients come for a structured, thoughtful conversation. The cards are used as a reflective tool, and you keep your own judgement throughout.",
  },
  {
    q: "How long is a session and how do I book?",
    a: "Sessions are usually 60 minutes. Write to us through the contact page or WhatsApp with the area you want to work on, and the team will suggest the earliest suitable slot.",
  },
  {
    q: "Can I start with a single session?",
    a: "Yes. A single session is a good way to see whether the approach suits you. Ongoing mentoring is optional and planned only if it genuinely helps.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Life coaching and spiritual mentoring in Pune",
  serviceType: "Life coaching",
  description: "Private life coaching in Pune with Dr. Manisha Belvalkar, combining Tarot, soul purpose reading and clarity alignment.",
  url: `${BASE}/life-coach-pune`,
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

export default function LifeCoachPunePage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Life Coach in Pune", path: "/life-coach-pune" }]} />

      <PageHero
        eyebrow="Life Coach · Pune"
        image="/images/page-heroes/mentoring-hero.webp"
        imageAlt="A calm consultation space prepared for reflective coaching in Pune"
        title={<span>Life coaching in Pune, rooted in clarity.</span>}
        subtitle="Private, unhurried guidance with Dr. Manisha Belvalkar — 30+ years of Tarot, soul purpose work and practical spiritual mentoring."
      />

      <section className="bg-cream px-4 py-12 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1100px]">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">A different kind of coaching</p>
              <h2 className="mt-3 font-serif text-[1.7rem] leading-tight text-charcoal sm:text-4xl lg:text-5xl">
                Less advice. <em className="text-primary">More clarity you can trust.</em>
              </h2>
              <p className="mt-4 text-sm leading-7 text-warmgray sm:text-base sm:leading-8">
                Good coaching does not hand you a script for someone else&apos;s life. It creates the conditions to hear your own thinking more clearly — and then make a decision you can actually live with. Sessions in Pune are personal, confidential and grounded in decades of reflective practice.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2">
            {focusAreas.map((area, index) => (
              <Reveal key={area.title} delay={index * 0.06}>
                <article className="h-full rounded-2xl border border-parchment bg-white p-5 shadow-[0_18px_44px_-36px_rgba(80,20,20,0.5)] sm:p-8">
                  <Sparkles className="size-5 text-gold-deep" strokeWidth={1.4} />
                  <h3 className="mt-3 font-serif text-xl text-charcoal sm:text-2xl">{area.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-warmgray">{area.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary-deeper px-4 py-12 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1100px]">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">How a session works</p>
            <h2 className="mt-3 font-serif text-[1.7rem] leading-tight sm:text-4xl lg:text-5xl">
              Three steps, <em className="text-gold-light">one honest conversation.</em>
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:mt-12 md:grid-cols-3">
            {steps.map(([number, title, text], index) => (
              <Reveal key={number} delay={index * 0.08}>
                <div className="border-t border-gold/40 pt-5">
                  <span className="font-serif text-3xl italic text-gold-light">{number}</span>
                  <h3 className="mt-2 font-serif text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-white/75">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory px-4 py-12 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[1100px] gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
          <Reveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">In person, in Pune</p>
              <h2 className="mt-3 font-serif text-[1.7rem] leading-tight text-charcoal sm:text-4xl">Find us in Erandwane.</h2>
              <p className="mt-4 text-sm leading-7 text-warmgray sm:text-base sm:leading-8">
                Private sessions are held by appointment at the Pune practice in Erandwane, with online sessions available across India. The address and a private video link are shared after confirmation.
              </p>
              <div className="mt-6 space-y-3 text-sm text-charcoal">
                <p className="flex items-start gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-gold-deep" />B211, Krishnanagar Housing Society, Near Mhatre Bridge, Erandwane Gaon, Pune 411004</p>
                <p className="flex items-center gap-3"><Clock3 className="size-4 shrink-0 text-gold-deep" />By appointment · sessions from 11 AM</p>
                <p className="flex items-center gap-3"><Phone className="size-4 shrink-0 text-gold-deep" /><a href={brand.phoneHref} className="hover:text-primary">{brand.phone}</a></p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/contact" variant="gold" size="lg">Book a Pune session <ArrowUpRight className="size-4" /></Button>
                <Button href={brand.whatsappHref} variant="outline" size="lg">Ask on WhatsApp</Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-parchment bg-white p-5 sm:p-8">
              <h3 className="font-serif text-xl text-charcoal sm:text-2xl">Common questions</h3>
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
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">A calm place to begin</p>
              <h2 className="mt-2 font-serif text-2xl text-charcoal sm:text-3xl">Tell us what feels unclear right now.</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" variant="primary" size="lg">Start a conversation <ArrowUpRight className="size-4" /></Button>
              <Link href="/mentoring" className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-primary hover:underline">Explore mentoring <Check className="size-4" /></Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
