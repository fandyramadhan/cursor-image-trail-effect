"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ImageTrail from "../ImageTrail";

const avatars = [
  "https://i.pravatar.cc/100?img=47",
  "https://i.pravatar.cc/100?img=32",
  "https://i.pravatar.cc/100?img=12",
  "https://i.pravatar.cc/100?img=45",
  "https://i.pravatar.cc/100?img=68",
];

/* Intro choreography (seconds)
   0.0  → empty background only
   0.3  → shape-bg path-trim draws (1.5s)
   1.9  → navbar slides in (top → bottom)
   2.4  → headline slides in (bottom → top)
   3.0  → broadcast icon (top → bottom) + card (left → right) + circle (right → left), together */
const T = {
  shapeDelay: 0.3,
  shapeDuration: 1.5,
  nav: 1.9,
  headline: 2.4,
  trio: 3.0,
};

const EASE = [0.22, 1, 0.36, 1] as const;

const NAV = [
  { label: "Products", href: "#products" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Stories", href: "#stories" },
  { label: "Pricing", href: "#pricing" },
];

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header id="top" className="relative min-h-screen w-full overflow-hidden bg-canvas">
      {/* Background shape — path-trim drawn with framer-motion */}
      <div className="pointer-events-none absolute inset-0 select-none">
        <svg
          className="h-full w-full"
          viewBox="0 0 1512 914"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            d="M-142 778.191C-142 778.191 298.838 -42.2744 467.5 112.415C636.162 267.105 333.712 713.321 542.294 778.191C750.876 843.061 870.636 157.435 1132.11 138.473C1393.59 119.511 965.296 644.724 1214 669.5C1359.61 684.006 1691.5 367 1691.5 367"
            stroke="#90F569"
            strokeWidth="261.36"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              delay: T.shapeDelay,
              duration: T.shapeDuration,
              ease: "easeInOut",
            }}
          />
        </svg>
      </div>

      {/* Cursor image trail — sits above the background but below the content */}
      <ImageTrail />

      {/* Content wrapper */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1400px] flex-col px-5 py-5 sm:px-8 sm:py-8">
        {/* Navbar — slide in from top */}
        <motion.nav
          initial={{ y: -120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: T.nav, duration: 0.55, ease: EASE }}
          className="relative z-30 flex items-center justify-between rounded-full bg-white px-7 py-4 shadow-sm sm:px-9 sm:py-5"
        >
          <a href="#top" className="flex items-center gap-3">
            <Image
              src="/assets/logo-codesign.svg"
              alt="CODESIGN"
              width={177}
              height={39}
              className="h-7 w-auto sm:h-8"
              priority
            />
          </a>
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex items-center justify-center text-[#131313] transition-opacity hover:opacity-70"
          >
            <span className="material-symbols-outlined !text-[40px] leading-none">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>

          {/* Dropdown menu — slides down from the navbar */}
          <AnimatePresence>
            {menuOpen && (
              <motion.ul
                initial={{ y: -16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="absolute right-4 top-[calc(100%+12px)] w-60 rounded-[28px] bg-white p-3 shadow-xl"
              >
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3 font-nunito text-lg font-bold text-[#0A0A0A] transition-colors hover:bg-canvas"
                    >
                      {item.label}
                      <span className="material-symbols-outlined !text-[22px]">arrow_outward</span>
                    </a>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </motion.nav>

        {/* Hero */}
        <section className="relative flex flex-1 items-center justify-center px-4">
          {/* Decorative broadcast / cast icon — slide in from top */}
          <motion.svg
            initial={{ y: -90, opacity: 0, rotate: -30 }}
            animate={{ y: 0, opacity: 1, rotate: -30 }}
            transition={{ delay: T.trio, duration: 0.6, ease: EASE }}
            className="absolute left-[14%] top-[4%] h-36 w-36 sm:h-44 sm:w-44"
            viewBox="0 0 120 120"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M14 90 A48 48 0 0 1 106 90"
              stroke="#1F7000"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M34 90 A28 28 0 0 1 86 90"
              stroke="#1F7000"
              strokeWidth="12"
              strokeLinecap="round"
            />
          </motion.svg>

          {/* Headline — slide in from bottom */}
          <motion.h1
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: T.headline, duration: 0.6, ease: EASE }}
            className="text-center font-oleo font-bold leading-[0.95] text-[#0A0A0A] text-[clamp(3.2rem,12vw,9rem)]"
          >
            One System.
            <br />
            Many Powerful
            <br />
            Products.
          </motion.h1>

          {/* Stats card — slide in from left */}
          <motion.div
            initial={{ x: -160, opacity: 0, rotate: 8 }}
            animate={{ x: 0, opacity: 1, rotate: 8 }}
            transition={{ delay: T.trio, duration: 0.6, ease: EASE }}
            className="absolute left-[5%] top-[51%] w-[210px] rounded-[30px] border border-white/40 bg-white/50 p-[42px] text-center backdrop-blur-[20px] sm:w-[226px]"
          >
            <div className="flex justify-center -space-x-3">
              {avatars.map((src, i) => (
                <span
                  key={i}
                  className="inline-block h-11 w-11 overflow-hidden rounded-full ring-2 ring-white"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </span>
              ))}
            </div>
            <p className="mt-4 font-nunito text-4xl font-extrabold tracking-tight text-[#0A0A0A]">
              10,000+
            </p>
            <p className="mt-2 font-nunito text-sm font-medium leading-snug text-[#0A0A0A]/80">
              Users already inside
              <br />
              the platform
            </p>
          </motion.div>

          {/* Rotating circle button — slide in from right */}
          <motion.a
            href="#pricing"
            aria-label="Access Ecosystem"
            initial={{ x: 160, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            whileHover={{ scale: 1.05, transition: { duration: 0.25 } }}
            transition={{ delay: T.trio, duration: 0.6, ease: EASE }}
            className="group absolute right-[9%] top-[63%] flex h-40 w-40 items-center justify-center rounded-full bg-forest sm:h-48 sm:w-48"
          >
            {/* Rotating text ring */}
            <svg
              className="absolute inset-0 h-full w-full animate-spin-slow"
              viewBox="0 0 200 200"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="circlePath"
                  d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"
                />
              </defs>
              <text
                className="fill-white font-nunito text-[20px] font-bold"
                textLength="452"
                lengthAdjust="spacingAndGlyphs"
              >
                <textPath href="#circlePath" startOffset="0%">
                  Access Ecosystem - Access Ecosystem -
                </textPath>
              </text>
            </svg>

            {/* Arrow icon */}
            <span className="material-symbols-outlined text-white !text-[80px] leading-none sm:!text-[92px]">
              arrow_outward
            </span>
          </motion.a>
        </section>
      </div>
    </header>
  );
}
