"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* 8 Unsplash images matching the CODESIGN theme — bright / light-themed
   so the dark headline stays readable behind the trail */
const IMAGES = [
  "https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&w=640&q=80",
  "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=640&q=80",
  "https://images.unsplash.com/photo-1488998427799-e3362cec87c3?auto=format&fit=crop&w=640&q=80",
  "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=640&q=80",
  "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=640&q=80",
  "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=640&q=80",
  "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=640&q=80",
  "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=640&q=80",
];

const WIDTH = 220; // px — image width
const HEIGHT = (WIDTH * 9) / 16; // 16:9 ratio
const DISTANCE = 110; // px the cursor must travel before the next image spawns
const LIFETIME = 900; // ms each trail image stays alive

type TrailItem = { id: number; x: number; y: number; src: string };

export default function ImageTrail() {
  const [items, setItems] = useState<TrailItem[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const last = useRef({ x: 0, y: 0, set: false });
  const imgIndex = useRef(0);
  const idCounter = useRef(0);

  useEffect(() => {
    // Scoped to the parent section (the hero) so the trail never covers later sections
    const host = root.current?.parentElement;
    if (!host) return;

    function handleMove(e: MouseEvent) {
      const rect = host!.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (!last.current.set) {
        last.current = { x, y, set: true };
        return;
      }

      const dist = Math.hypot(x - last.current.x, y - last.current.y);
      if (dist < DISTANCE) return;
      last.current = { x, y, set: true };

      const src = IMAGES[imgIndex.current % IMAGES.length];
      imgIndex.current += 1;
      const id = idCounter.current++;

      setItems((prev) => [...prev, { id, x, y, src }]);
      window.setTimeout(() => {
        setItems((prev) => prev.filter((it) => it.id !== id));
      }, LIFETIME);
    }

    function handleLeave() {
      last.current.set = false;
    }

    host.addEventListener("mousemove", handleMove);
    host.addEventListener("mouseleave", handleLeave);
    return () => {
      host.removeEventListener("mousemove", handleMove);
      host.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
    >
      <AnimatePresence>
        {items.map((it) => (
          <motion.img
            key={it.id}
            src={it.src}
            alt=""
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute rounded-[14px] object-cover shadow-xl"
            style={{
              width: WIDTH,
              height: HEIGHT,
              left: it.x - WIDTH / 2,
              top: it.y - HEIGHT / 2,
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
