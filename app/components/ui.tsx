"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";

/* Shared motion language — identical to the hero choreography */
export const EASE = [0.22, 1, 0.36, 1] as const;

type Dir = "up" | "down" | "left" | "right" | "none";

const OFFSET: Record<Dir, { x?: number; y?: number }> = {
  up: { y: 70 }, // slides bottom → top
  down: { y: -70 }, // slides top → bottom
  left: { x: -110 }, // slides left → right
  right: { x: 110 }, // slides right → left
  none: {},
};

/** Scroll-triggered slide + fade, same easing/duration as the hero. */
export function Reveal({
  children,
  from = "up",
  delay = 0,
  rotate,
  className,
}: {
  children: ReactNode;
  from?: Dir;
  delay?: number;
  rotate?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...OFFSET[from], rotate }}
      whileInView={{ opacity: 1, x: 0, y: 0, rotate }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay, duration: 0.6, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Path-trim draw (pathLength 0 → 1, 1.5s).
 *  Standalone it triggers on its own visibility; inside a <DrawSvg> it follows
 *  the parent svg's "show" state (more reliable for huge, cropped ribbons). */
export function DrawPath({
  d,
  stroke,
  strokeWidth,
  delay = 0,
  duration = 1.5,
  controlled,
  className,
}: {
  d: string;
  stroke: string;
  strokeWidth: number;
  delay?: number;
  duration?: number;
  controlled?: boolean;
  className?: string;
}) {
  const transition = { delay, duration, ease: "easeInOut" as const };
  const trigger = controlled
    ? {
        variants: {
          hidden: { pathLength: 0 },
          show: { pathLength: 1, transition },
        },
      }
    : {
        initial: { pathLength: 0 },
        whileInView: { pathLength: 1 },
        viewport: { once: true, amount: 0.2 },
        transition,
      };
  return (
    <motion.path
      d={d}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      fill="none"
      className={className}
      {...trigger}
    />
  );
}

/** SVG layer that fires its child DrawPaths once it scrolls into view. */
export function DrawSvg({
  children,
  viewBox,
  className = "",
}: {
  children: ReactNode;
  viewBox: string;
  className?: string;
}) {
  return (
    <motion.svg
      className={`pointer-events-none absolute inset-0 h-full w-full select-none ${className}`}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </motion.svg>
  );
}

/** Thick ribbon background — the hero's signature shape, re-used per section. */
export function Ribbon({
  d,
  stroke = "#90F569",
  strokeWidth = 220,
  viewBox = "0 0 1512 914",
  delay = 0,
  className = "",
}: {
  d: string;
  stroke?: string;
  strokeWidth?: number;
  viewBox?: string;
  delay?: number;
  className?: string;
}) {
  return (
    <DrawSvg viewBox={viewBox} className={className}>
      <DrawPath d={d} stroke={stroke} strokeWidth={strokeWidth} delay={delay} controlled />
    </DrawSvg>
  );
}

/** 4-point sparkle that gently pulses. */
export function Sparkle({
  className = "",
  color = "#1F7000",
  delay = 0,
}: {
  className?: string;
  color?: string;
  delay?: number;
}) {
  return (
    <motion.svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
      initial={{ scale: 0, rotate: -45 }}
      whileInView={{ scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6, ease: EASE }}
    >
      <path
        className="origin-center animate-pulse-soft"
        d="M20 0C21.5 12 28 18.5 40 20C28 21.5 21.5 28 20 40C18.5 28 12 21.5 0 20C12 18.5 18.5 12 20 0Z"
        fill={color}
      />
    </motion.svg>
  );
}

/** Two-arc "broadcast" mark from the hero. */
export function Broadcast({
  className = "",
  color = "#1F7000",
  rotate = -30,
  delay = 0,
}: {
  className?: string;
  color?: string;
  rotate?: number;
  delay?: number;
}) {
  return (
    <motion.svg
      initial={{ y: -90, opacity: 0, rotate }}
      whileInView={{ y: 0, opacity: 1, rotate }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6, ease: EASE }}
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <path d="M14 90 A48 48 0 0 1 106 90" stroke={color} strokeWidth="12" strokeLinecap="round" />
      <path d="M34 90 A28 28 0 0 1 86 90" stroke={color} strokeWidth="12" strokeLinecap="round" />
    </motion.svg>
  );
}

/** Small pill label above section headings. */
export function Tag({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-nunito text-sm font-bold ${
        dark ? "bg-white/10 text-white" : "bg-white text-[#0A0A0A] shadow-sm"
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${dark ? "bg-[#90F569]" : "bg-forest"}`} />
      {children}
    </span>
  );
}

/** Circular button with rotating text ring — same as the hero CTA. */
export function RotatingButton({
  label = "Access Ecosystem",
  href = "#pricing",
  className = "",
  bg = "bg-forest",
  id,
}: {
  label?: string;
  href?: string;
  className?: string;
  bg?: string;
  id: string;
}) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      whileHover={{ scale: 1.05, transition: { duration: 0.25 } }}
      className={`relative flex h-40 w-40 items-center justify-center rounded-full sm:h-48 sm:w-48 ${bg} ${className}`}
    >
      <svg className="absolute inset-0 h-full w-full animate-spin-slow" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id={id} d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
        </defs>
        <text className="fill-white font-nunito text-[20px] font-bold" textLength="452" lengthAdjust="spacingAndGlyphs">
          <textPath href={`#${id}`}>
            {label} - {label} -
          </textPath>
        </text>
      </svg>
      <span className="material-symbols-outlined text-white !text-[80px] leading-none sm:!text-[92px]">
        arrow_outward
      </span>
    </motion.a>
  );
}

/** Counts up from 0 when scrolled into view. */
export function CountUp({
  to,
  suffix = "",
  decimals = 0,
}: {
  to: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: EASE,
      onUpdate: setVal,
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}

/** Section heading in the hero's cursive display face. */
export function Display({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-oleo font-bold leading-[0.95] text-[clamp(2.6rem,6.5vw,5.5rem)] ${className}`}
    >
      {children}
    </h2>
  );
}
