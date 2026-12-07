"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { EASE, Reveal } from "../components/ui";

const COLS = [
  { title: "Products", links: ["Canvas", "Docs", "Board", "Share"] },
  { title: "Company", links: ["About", "Careers", "Press", "Contact"] },
  { title: "Resources", links: ["Help center", "Templates", "Community", "Status"] },
];

const SOCIALS = ["Instagram", "Dribbble", "X", "LinkedIn"];

export default function Footer() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <footer className="relative z-10 -mt-12 overflow-hidden rounded-t-[48px] bg-ink pt-20 text-white">
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <Reveal from="left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-codesign-white.svg" alt="CODESIGN" className="h-8 w-auto" />
            <p className="mt-8 font-oleo text-4xl font-bold leading-tight sm:text-5xl">
              Fresh templates &amp; tips,
              <br />
              once a month.
            </p>
            <form onSubmit={onSubmit} className="mt-8 flex max-w-md items-center rounded-full bg-white/10 p-1.5">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder="you@studio.com"
                className="min-w-0 flex-1 bg-transparent px-5 font-nunito text-base font-semibold text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="submit"
                className="flex items-center gap-1 rounded-full bg-lime px-5 py-3 font-nunito text-sm font-extrabold text-forest transition-transform hover:scale-105"
              >
                {sent ? "Subscribed" : "Subscribe"}
                <span className="material-symbols-outlined !text-[18px]">{sent ? "check" : "arrow_outward"}</span>
              </button>
            </form>
          </Reveal>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLS.map((c, i) => (
              <Reveal key={c.title} from="up" delay={0.1 + i * 0.1}>
                <p className="font-nunito text-sm font-extrabold uppercase tracking-widest text-lime">{c.title}</p>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#top" className="font-nunito text-base font-semibold text-white/70 transition-colors hover:text-white">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/10 py-8 sm:flex-row sm:items-center">
          <p className="font-nunito text-sm font-semibold text-white/50">© 2026 CODESIGN. All rights reserved.</p>
          <div className="flex flex-wrap gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s}
                href="#top"
                className="rounded-full border border-white/15 px-4 py-2 font-nunito text-sm font-bold text-white/80 transition-colors hover:border-lime hover:text-lime"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Giant wordmark rising from the bottom edge */}
      <motion.p
        aria-hidden="true"
        initial={{ y: 120 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
        className="pointer-events-none select-none whitespace-nowrap text-center font-oleo font-bold leading-[0.75] text-lime text-[clamp(5rem,21vw,20rem)]"
      >
        CoDesign
      </motion.p>
    </footer>
  );
}
