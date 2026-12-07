"use client";

import { motion } from "framer-motion";
import { EASE } from "../components/ui";

const PRIMARY = ["Canvas", "Docs", "Board", "Share", "One System"];
const SECONDARY = ["Design", "Write", "Plan", "Publish", "Repeat"];

function Star({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 40 40" className="h-7 w-7 shrink-0 sm:h-9 sm:w-9" aria-hidden="true">
      <path
        d="M20 0C21.5 12 28 18.5 40 20C28 21.5 21.5 28 20 40C18.5 28 12 21.5 0 20C12 18.5 18.5 12 20 0Z"
        fill={color}
      />
    </svg>
  );
}

function Track({
  words,
  textClass,
  starColor,
  reverse,
}: {
  words: string[];
  textClass: string;
  starColor: string;
  reverse?: boolean;
}) {
  // Duplicate the list so the -50% translate loops seamlessly
  const loop = [...words, ...words, ...words, ...words];
  return (
    <div
      className={`flex w-max items-center gap-8 py-5 sm:gap-10 sm:py-6 ${
        reverse ? "animate-marquee-reverse" : "animate-marquee"
      }`}
    >
      {loop.map((w, i) => (
        <span key={i} className="flex items-center gap-8 sm:gap-10">
          <span className={`whitespace-nowrap ${textClass}`}>{w}</span>
          <Star color={starColor} />
        </span>
      ))}
    </div>
  );
}

/** Two crossing ribbons of text — a typographic echo of the hero ribbon. */
export default function Marquee() {
  return (
    <section aria-label="Products in the ecosystem" className="relative z-20 overflow-hidden bg-[linear-gradient(to_bottom,#BEF9A7_50%,#F4FDEF_50%)] py-16">
      {/* Back strip */}
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2">
        <motion.div
          initial={{ x: 200, opacity: 0, rotate: 3 }}
          whileInView={{ x: 0, opacity: 1, rotate: 3 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="bg-white"
        >
          <Track
            words={SECONDARY}
            reverse
            starColor="#90F569"
            textClass="font-nunito text-2xl font-extrabold uppercase tracking-wide text-[#0A0A0A] sm:text-3xl"
          />
        </motion.div>
      </div>

      {/* Front strip */}
      <motion.div
        initial={{ x: -200, opacity: 0, rotate: -2 }}
        whileInView={{ x: 0, opacity: 1, rotate: -2 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.6, ease: EASE }}
        className="relative mx-[-5%] bg-forest shadow-[0_20px_40px_-20px_rgba(31,112,0,0.6)]"
      >
        <Track
          words={PRIMARY}
          starColor="#90F569"
          textClass="font-oleo text-4xl font-bold text-white sm:text-5xl"
        />
      </motion.div>
    </section>
  );
}
