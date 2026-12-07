"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { DrawPath, DrawSvg, Display, Reveal, Sparkle, Tag } from "../components/ui";

const IMG = (id: string, w = 640) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

type Product = {
  name: string;
  icon: string;
  blurb: string;
  bg: string;
  ribbon: string;
  path: string;
  span: string;
  from: "left" | "right" | "up";
  mock: ReactNode;
};

/* ---------- Mini UI mocks (pure markup, no images of UI) ---------- */

function CanvasMock() {
  return (
    <div className="relative w-full max-w-[460px] rounded-[22px] bg-white p-3 shadow-[0_24px_50px_-24px_rgba(10,10,10,0.35)]">
      <div className="flex items-center gap-1.5 px-1 pb-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF8A65]" />
        <span className="h-2.5 w-2.5 rounded-full bg-sun" />
        <span className="h-2.5 w-2.5 rounded-full bg-lime" />
        <span className="ml-auto rounded-full bg-canvas px-3 py-1 text-[11px] font-bold text-forest">
          Export
        </span>
      </div>
      <div className="flex gap-3">
        <div className="flex flex-col gap-2 rounded-2xl bg-mist p-2">
          {["brush", "crop", "text_fields", "palette"].map((i) => (
            <span
              key={i}
              className="material-symbols-outlined flex h-8 w-8 items-center justify-center rounded-xl bg-white !text-[18px] text-ink"
            >
              {i}
            </span>
          ))}
        </div>
        <div className="relative flex-1 overflow-hidden rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={IMG("1531403009284-440f080d1e12")}
            alt="Design canvas preview"
            className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold backdrop-blur">
            Poster_v3.png
          </span>
        </div>
      </div>
    </div>
  );
}

function DocsMock() {
  return (
    <div className="w-full rounded-[22px] bg-white p-5 shadow-[0_24px_50px_-24px_rgba(10,10,10,0.35)]">
      <p className="font-oleo text-xl font-bold">Campaign brief</p>
      <div className="mt-3 space-y-2">
        <div className="h-2.5 w-full rounded-full bg-ink/10" />
        <div className="h-2.5 w-5/6 rounded-full bg-ink/10" />
        <div className="h-2.5 w-2/3 rounded-full bg-ink/10" />
      </div>
      <div className="mt-4 flex gap-2">
        <span className="rounded-full bg-sun px-3 py-1 text-[11px] font-bold">#launch</span>
        <span className="rounded-full bg-mist px-3 py-1 text-[11px] font-bold">3 comments</span>
      </div>
    </div>
  );
}

function BoardMock() {
  const cols = [
    { t: "To do", n: 2 },
    { t: "Doing", n: 1 },
    { t: "Done", n: 2 },
  ];
  return (
    <div className="grid w-full grid-cols-3 gap-2 rounded-[22px] bg-white p-3 shadow-[0_24px_50px_-24px_rgba(10,10,10,0.35)]">
      {cols.map((c, ci) => (
        <div key={c.t} className="rounded-2xl bg-mist p-2">
          <p className="mb-2 text-[11px] font-extrabold">{c.t}</p>
          {Array.from({ length: c.n }).map((_, i) => (
            <div key={i} className="mb-2 rounded-xl bg-white p-2 shadow-sm">
              <div className={`mb-1.5 h-1.5 w-8 rounded-full ${ci === 2 ? "bg-lime" : "bg-lilac"}`} />
              <div className="h-1.5 w-full rounded-full bg-ink/10" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function ShareMock() {
  return (
    <div className="flex w-full max-w-[460px] items-stretch gap-3">
      <div className="flex-1 rounded-[22px] bg-white p-4 shadow-[0_24px_50px_-24px_rgba(10,10,10,0.35)]">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={IMG("1534528741775-53994a69daeb", 120)}
            alt="Creator avatar"
            className="h-11 w-11 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-extrabold leading-tight">Maya Lin</p>
            <p className="text-[11px] text-ink/60">codesign.me/maya</p>
          </div>
        </div>
        <div className="mt-3 space-y-2">
          {["Portfolio 2026", "Book a call", "Shop presets"].map((l) => (
            <div
              key={l}
              className="flex items-center justify-between rounded-full bg-mist px-4 py-2 text-xs font-bold"
            >
              {l}
              <span className="material-symbols-outlined !text-[16px]">arrow_outward</span>
            </div>
          ))}
        </div>
      </div>
      <div className="hidden w-36 overflow-hidden rounded-[22px] shadow-[0_24px_50px_-24px_rgba(10,10,10,0.35)] sm:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={IMG("1517842645767-c639042777db", 400)}
          alt="Shared project cover"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    </div>
  );
}

const PRODUCTS: Product[] = [
  {
    name: "Canvas",
    icon: "brush",
    blurb: "Design posters, social posts and mockups with a shared brand kit.",
    bg: "bg-lime",
    ribbon: "#B6FF94",
    path: "M-60 420C120 300 160 80 300 120C440 160 380 380 520 360C600 348 660 220 700 180",
    span: "lg:col-span-4",
    from: "left",
    mock: <CanvasMock />,
  },
  {
    name: "Docs",
    icon: "description",
    blurb: "Briefs, notes and moodboards that live next to the work.",
    bg: "bg-sun",
    ribbon: "#FFF08F",
    path: "M-40 120C80 40 200 260 320 200C440 140 420 -20 640 60",
    span: "lg:col-span-2",
    from: "right",
    mock: <DocsMock />,
  },
  {
    name: "Board",
    icon: "view_kanban",
    blurb: "Plan projects visually and see who's on what.",
    bg: "bg-lilac",
    ribbon: "#E8E0FF",
    path: "M-40 380C60 260 220 420 300 300C380 180 260 80 640 120",
    span: "lg:col-span-2",
    from: "left",
    mock: <BoardMock />,
  },
  {
    name: "Share",
    icon: "share",
    blurb: "Portfolio, link-in-bio and client hand-off in one page.",
    bg: "bg-peach",
    ribbon: "#FFDCC7",
    path: "M-60 160C100 60 200 300 340 260C480 220 460 40 700 120",
    span: "lg:col-span-4",
    from: "right",
    mock: <ShareMock />,
  },
];

function ProductCard({ p, i }: { p: Product; i: number }) {
  return (
    <Reveal from={p.from} delay={(i % 2) * 0.1} className={p.span}>
      <motion.article
        whileHover={{ y: -8, transition: { duration: 0.25 } }}
        className={`group relative flex h-full min-h-[440px] flex-col overflow-hidden rounded-[36px] p-7 sm:p-9 ${p.bg}`}
      >
        {/* Card ribbon — path-trim on scroll */}
        <DrawSvg viewBox="0 0 600 480">
          <DrawPath d={p.path} stroke={p.ribbon} strokeWidth={90} delay={0.2 + (i % 2) * 0.1} controlled />
        </DrawSvg>

        <div className="relative flex items-start justify-between">
          <span className="material-symbols-outlined flex h-14 w-14 items-center justify-center rounded-2xl bg-white !text-[28px] text-ink">
            {p.icon}
          </span>
          <a
            href="#pricing"
            aria-label={`Try ${p.name}`}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:rotate-45"
          >
            <span className="material-symbols-outlined !text-[24px]">arrow_outward</span>
          </a>
        </div>

        <div className="relative mt-6">
          <p className="font-nunito text-sm font-extrabold uppercase tracking-widest text-ink/60">
            CoDesign
          </p>
          <h3 className="font-oleo text-5xl font-bold leading-none sm:text-6xl">{p.name}</h3>
          <p className="mt-3 max-w-xs font-nunito text-base font-medium text-ink/75">{p.blurb}</p>
        </div>

        <div className="relative mt-auto flex justify-end pt-8">{p.mock}</div>
      </motion.article>
    </Reveal>
  );
}

const LOGOS = ["Lumen", "Orbit&Co", "Pixelfold", "Nova Studio", "Kitebox", "Mossy"];

export default function Products() {
  return (
    <section id="products" className="relative overflow-hidden bg-mist py-24 sm:py-32">
      <Sparkle className="absolute right-[8%] top-24 h-10 w-10" />
      <Sparkle className="absolute left-[6%] top-[38%] h-6 w-6" color="#90F569" delay={0.2} />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Trusted by */}
        <Reveal from="up" className="mb-20 text-center">
          <p className="font-nunito text-sm font-bold uppercase tracking-widest text-ink/50">
            Trusted by 10,000+ creators at
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {LOGOS.map((l) => (
              <span
                key={l}
                className="font-nunito text-2xl font-extrabold tracking-tight text-ink/35 transition-colors hover:text-ink"
              >
                {l}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mb-14 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal from="down">
              <Tag>The Ecosystem</Tag>
            </Reveal>
            <Reveal from="up" delay={0.1}>
              <Display className="mt-5 max-w-3xl text-ink">
                Four products.
                <br />
                One creative flow.
              </Display>
            </Reveal>
          </div>
          <Reveal from="right" delay={0.2}>
            <p className="max-w-sm font-nunito text-lg font-medium text-ink/70">
              Each tool is great on its own. Together they share your assets, your brand kit
              and your team — no exports, no copy-paste.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-6">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

