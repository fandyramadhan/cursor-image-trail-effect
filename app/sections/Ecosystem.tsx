"use client";

import { motion } from "framer-motion";
import { DrawPath, Display, EASE, Reveal, Ribbon, Tag } from "../components/ui";

const SIZE = 520;
const C = { x: 260, y: 260 };

const NODES = [
  { name: "Canvas", icon: "brush", bg: "bg-lime", x: 92, y: 104 },
  { name: "Docs", icon: "description", bg: "bg-sun", x: 432, y: 92 },
  { name: "Board", icon: "view_kanban", bg: "bg-lilac", x: 84, y: 420 },
  { name: "Share", icon: "share", bg: "bg-peach", x: 436, y: 424 },
];

// Gentle curve from the core to each node
const curve = (x: number, y: number) => {
  const mx = (C.x + x) / 2 + (y < C.y ? 40 : -40);
  const my = (C.y + y) / 2;
  return `M${C.x} ${C.y} Q${mx} ${my} ${x} ${y}`;
};

const POINTS = [
  { icon: "cloud_sync", t: "One asset library", d: "Upload once, use it in every product." },
  { icon: "palette", t: "Shared brand kit", d: "Fonts, colours and logos stay on-brand everywhere." },
  { icon: "group", t: "One team, one bill", d: "Invite people once. Pay for one plan." },
];

function Diagram() {
  const pct = (v: number) => `${(v / SIZE) * 100}%`;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        {/* Slow orbit ring */}
        <g className="origin-center animate-spin-slow" style={{ transformBox: "fill-box" }}>
          <circle cx={C.x} cy={C.y} r="150" stroke="#90F569" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 12" />
        </g>
        {NODES.map((n, i) => (
          <DrawPath key={n.name} d={curve(n.x, n.y)} stroke="#90F569" strokeWidth={4} delay={0.3 + i * 0.15} duration={1.2} />
        ))}
      </svg>

      {/* Core */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
        className="absolute flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white shadow-[0_0_0_14px_rgba(144,245,105,0.25)] sm:h-40 sm:w-40"
        style={{ left: pct(C.x), top: pct(C.y), x: "-50%", y: "-50%" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/logo-codesign.svg" alt="CODESIGN" className="w-24 sm:w-28" />
        <span className="mt-1 font-nunito text-[11px] font-bold uppercase tracking-widest text-ink/50">
          Core
        </span>
      </motion.div>

      {/* Product nodes — pop in after their line is drawn */}
      {NODES.map((n, i) => (
        <motion.div
          key={n.name}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 + i * 0.15, duration: 0.5, ease: EASE }}
          className="absolute"
          style={{ left: pct(n.x), top: pct(n.y), x: "-50%", y: "-50%" }}
        >
          <div
            className={`flex items-center gap-2 rounded-full ${n.bg} py-2 pl-2 pr-5 shadow-lg animate-floaty`}
            style={{ animationDelay: `${i * 0.6}s` }}
          >
            <span className="material-symbols-outlined flex h-10 w-10 items-center justify-center rounded-full bg-white !text-[20px] text-ink">
              {n.icon}
            </span>
            <span className="font-nunito text-base font-extrabold text-ink">{n.name}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="relative overflow-hidden bg-forest py-24 sm:py-32">
      <Ribbon
        stroke="#2A8A0A"
        strokeWidth={200}
        d="M-120 200C160 80 300 520 560 420C820 320 760 40 1040 120C1320 200 1300 700 1640 640"
      />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <Reveal from="down">
            <Tag dark>How it connects</Tag>
          </Reveal>
          <Reveal from="up" delay={0.1}>
            <Display className="mt-5 text-white">
              Everything talks
              <br />
              to everything.
            </Display>
          </Reveal>
          <Reveal from="up" delay={0.2}>
            <p className="mt-6 max-w-md font-nunito text-lg font-medium text-white/75">
              CODESIGN is built on one core. Change a logo in Canvas and it updates in your
              Docs, your Board and your Share page — instantly.
            </p>
          </Reveal>

          <ul className="mt-10 space-y-4">
            {POINTS.map((p, i) => (
              <Reveal key={p.t} from="left" delay={0.3 + i * 0.1}>
                <li className="flex items-start gap-4 rounded-[24px] bg-white/10 p-4 backdrop-blur-[20px]">
                  <span className="material-symbols-outlined flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lime !text-[24px] text-forest">
                    {p.icon}
                  </span>
                  <div>
                    <p className="font-nunito text-lg font-extrabold text-white">{p.t}</p>
                    <p className="font-nunito text-sm font-medium text-white/70">{p.d}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal from="right" delay={0.1}>
          <Diagram />
        </Reveal>
      </div>
    </section>
  );
}
