"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Display, EASE, Reveal, Ribbon, Tag } from "../components/ui";

type Billing = "monthly" | "yearly";

const PLANS = [
  {
    name: "Solo",
    desc: "For freelancers getting organised.",
    price: { monthly: 9, yearly: 7 },
    features: ["Canvas + Docs", "10 GB asset library", "1 brand kit", "Share page on codesign.me"],
    highlight: false,
    from: "left" as const,
  },
  {
    name: "Studio",
    desc: "The full ecosystem for small teams.",
    price: { monthly: 24, yearly: 19 },
    features: ["All 4 products", "100 GB asset library", "Unlimited brand kits", "Up to 10 seats", "Client hand-off links"],
    highlight: true,
    from: "up" as const,
  },
  {
    name: "Team",
    desc: "For growing creative departments.",
    price: { monthly: 49, yearly: 39 },
    features: ["Everything in Studio", "1 TB asset library", "Unlimited seats", "SSO & roles", "Priority support"],
    highlight: false,
    from: "right" as const,
  },
];

function BillingToggle({ value, onChange }: { value: Billing; onChange: (b: Billing) => void }) {
  return (
    <div className="inline-flex rounded-full bg-white p-1.5 shadow-sm" role="radiogroup" aria-label="Billing period">
      {(["monthly", "yearly"] as Billing[]).map((b) => (
        <button
          key={b}
          role="radio"
          aria-checked={value === b}
          onClick={() => onChange(b)}
          className={`relative rounded-full px-6 py-2.5 font-nunito text-sm font-extrabold capitalize transition-colors ${
            value === b ? "text-white" : "text-ink/70 hover:text-ink"
          }`}
        >
          {value === b && (
            <motion.span
              layoutId="billing-pill"
              className="absolute inset-0 rounded-full bg-forest"
              transition={{ duration: 0.4, ease: EASE }}
            />
          )}
          <span className="relative">
            {b}
            {b === "yearly" && <span className="ml-2 rounded-full bg-lime px-2 py-0.5 text-[11px] text-forest">-20%</span>}
          </span>
        </button>
      ))}
    </div>
  );
}

export default function Pricing() {
  const [billing, setBilling] = useState<Billing>("yearly");

  return (
    <section id="pricing" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <Ribbon
        stroke="#E4FCD9"
        strokeWidth={220}
        d="M-140 300C120 120 360 520 640 420C920 320 900 80 1160 140C1380 190 1500 520 1700 500"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <Reveal from="down">
            <Tag>Pricing</Tag>
          </Reveal>
          <Reveal from="up" delay={0.1}>
            <Display className="mt-5 max-w-3xl text-ink">
              Simple plans.
              <br />
              Every product included.
            </Display>
          </Reveal>
          <Reveal from="up" delay={0.2} className="mt-8">
            <BillingToggle value={billing} onChange={setBilling} />
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} from={p.from} delay={0.15 + i * 0.1}>
              <motion.div
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className={`relative flex h-full flex-col rounded-[36px] p-8 sm:p-10 ${
                  p.highlight
                    ? "bg-forest text-white shadow-[0_40px_80px_-30px_rgba(31,112,0,0.6)] lg:-mt-4 lg:mb-4"
                    : "border border-ink/10 bg-mist text-ink"
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-5 right-8 flex h-20 w-20 rotate-12 items-center justify-center rounded-full bg-sun text-center font-oleo text-sm font-bold leading-tight text-ink shadow-lg">
                    Most
                    <br />
                    loved
                  </span>
                )}

                <h3 className="font-oleo text-4xl font-bold">{p.name}</h3>
                <p className={`mt-1 font-nunito text-base font-medium ${p.highlight ? "text-white/75" : "text-ink/65"}`}>
                  {p.desc}
                </p>

                <div className="mt-8 flex items-end gap-1">
                  <motion.span
                    key={`${p.name}-${billing}`}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="font-nunito text-6xl font-extrabold tracking-tight"
                  >
                    ${p.price[billing]}
                  </motion.span>
                  <span className={`mb-2 font-nunito text-sm font-bold ${p.highlight ? "text-white/70" : "text-ink/55"}`}>
                    / month
                  </span>
                </div>
                <p className={`font-nunito text-xs font-semibold ${p.highlight ? "text-white/60" : "text-ink/50"}`}>
                  {billing === "yearly" ? "Billed yearly" : "Billed monthly"}
                </p>

                <ul className="mt-8 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 font-nunito text-base font-semibold">
                      <span
                        className={`material-symbols-outlined flex h-7 w-7 items-center justify-center rounded-full !text-[18px] ${
                          p.highlight ? "bg-lime text-forest" : "bg-white text-forest"
                        }`}
                      >
                        check
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#get-started"
                  className={`mt-10 flex items-center justify-center gap-2 rounded-full px-6 py-4 font-nunito text-base font-extrabold transition-transform hover:scale-[1.03] ${
                    p.highlight ? "bg-lime text-forest" : "bg-ink text-white"
                  }`}
                >
                  Start with {p.name}
                  <span className="material-symbols-outlined !text-[20px]">arrow_outward</span>
                </a>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
