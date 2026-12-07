"use client";

import { motion } from "framer-motion";
import { Display, Reveal, Sparkle, Tag } from "../components/ui";

const AVATAR = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=160&h=160&q=80`;

const QUOTES = [
  {
    quote:
      "We killed four subscriptions the week we moved to CODESIGN. Briefs, boards and final files finally live in one place.",
    name: "Aisha Rahman",
    role: "Creative Director, Lumen",
    img: AVATAR("1494790108377-be9c29b29330"),
    bg: "bg-lime",
    rotate: -4,
    from: "left" as const,
  },
  {
    quote:
      "My Share page updates itself every time I finish a piece in Canvas. Clients think I have an assistant.",
    name: "Daniel Okafor",
    role: "Freelance Illustrator",
    img: AVATAR("1507003211169-0a1dd7228f2d"),
    bg: "bg-white",
    rotate: 2,
    from: "up" as const,
  },
  {
    quote:
      "Onboarding a new designer used to take a week. Now it's one invite and they have the whole brand kit.",
    name: "Sofia Marquez",
    role: "Studio Lead, Pixelfold",
    img: AVATAR("1438761681033-6461ffad8d80"),
    bg: "bg-sun",
    rotate: -2,
    from: "right" as const,
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="material-symbols-outlined !text-[20px] text-ink"
          style={{ fontVariationSettings: '"FILL" 1' }}
        >
          star
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="stories" className="relative overflow-hidden bg-mist py-24 sm:py-32">
      <Sparkle className="absolute left-[12%] top-28 h-8 w-8" color="#90F569" />
      <Sparkle className="absolute right-[14%] top-40 h-12 w-12" delay={0.2} />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="text-center">
          <Reveal from="down">
            <Tag>Stories</Tag>
          </Reveal>
          <Reveal from="up" delay={0.1}>
            <Display className="mx-auto mt-5 max-w-3xl text-ink">Loved by makers.</Display>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          {QUOTES.map((q, i) => (
            <Reveal key={q.name} from={q.from} delay={0.15 + i * 0.1}>
              <motion.figure
                style={{ rotate: q.rotate }}
                whileHover={{ rotate: 0, scale: 1.03, transition: { duration: 0.25 } }}
                className={`flex h-full flex-col rounded-[32px] border border-ink/5 p-8 shadow-[0_30px_60px_-30px_rgba(10,10,10,0.25)] ${q.bg}`}
              >
                <span className="font-oleo text-7xl font-bold leading-[0.6] text-ink/20">&ldquo;</span>
                <blockquote className="mt-2 flex-1 font-nunito text-lg font-semibold leading-relaxed text-ink">
                  {q.quote}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={q.img} alt={q.name} className="h-14 w-14 rounded-full object-cover ring-4 ring-white" />
                  <div className="flex-1">
                    <p className="font-nunito text-base font-extrabold text-ink">{q.name}</p>
                    <p className="font-nunito text-sm font-medium text-ink/60">{q.role}</p>
                  </div>
                  <Stars />
                </figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
