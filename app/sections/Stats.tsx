"use client";

import { Broadcast, CountUp, Reveal, Ribbon, Sparkle } from "../components/ui";

const STATS = [
  { icon: "groups", bg: "bg-lime", to: 10000, suffix: "+", label: "Creators inside", note: "Freelancers, studios & teams" },
  { icon: "auto_awesome", bg: "bg-sun", to: 4, suffix: "", label: "Connected products", note: "One login for all of them" },
  { icon: "schedule", bg: "bg-lilac", to: 6.5, suffix: "h", decimals: 1, label: "Saved per week", note: "Less exporting, more making" },
  { icon: "favorite", bg: "bg-peach", to: 98, suffix: "%", label: "Would recommend", note: "From our 2026 user survey" },
];

// Dashed dividers: 1 col → 2 cols (sm) → 4 cols (lg)
const BORDERS = [
  "",
  "border-t sm:border-t-0 sm:border-l",
  "border-t lg:border-t-0 lg:border-l",
  "border-t sm:border-l lg:border-t-0",
];

export default function Stats() {
  return (
    <section aria-label="CODESIGN in numbers" className="relative overflow-hidden bg-canvas py-24 sm:py-28">
      <Ribbon
        strokeWidth={240}
        d="M-160 640C140 420 300 120 620 260C940 400 900 760 1200 640C1400 560 1500 300 1700 260"
      />
      <Broadcast className="absolute left-[6%] top-10 h-24 w-24 sm:h-32 sm:w-32" delay={0.2} />
      <Sparkle className="absolute bottom-12 right-[10%] h-10 w-10" delay={0.4} />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal from="up">
          <div className="grid grid-cols-1 overflow-hidden rounded-[40px] bg-white/70 backdrop-blur-[20px] sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal
                key={s.label}
                from="up"
                delay={0.1 + i * 0.1}
                className={`border-dashed border-ink/15 p-8 sm:p-10 ${BORDERS[i]}`}
              >
                <span
                  className={`material-symbols-outlined flex h-14 w-14 items-center justify-center rounded-2xl ${s.bg} !text-[28px] text-ink`}
                >
                  {s.icon}
                </span>
                <p className="mt-6 font-nunito text-5xl font-extrabold tracking-tight text-ink sm:text-6xl">
                  <CountUp to={s.to} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </p>
                <p className="mt-2 font-nunito text-lg font-extrabold text-ink">{s.label}</p>
                <p className="font-nunito text-sm font-medium text-ink/60">{s.note}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
