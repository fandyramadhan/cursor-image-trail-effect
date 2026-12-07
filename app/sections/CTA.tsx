"use client";

import { motion } from "framer-motion";
import { Broadcast, EASE, Ribbon, RotatingButton, Sparkle } from "../components/ui";

export default function CTA() {
  return (
    <section id="get-started" className="relative overflow-hidden bg-canvas py-28 sm:py-40">
      {/* Same ribbon as the hero, mirrored — bookends the page */}
      <Ribbon
        strokeWidth={261.36}
        d="M1654 778.191C1654 778.191 1213.16 -42.2744 1044.5 112.415C875.838 267.105 1178.29 713.321 969.706 778.191C761.124 843.061 641.364 157.435 379.89 138.473C118.415 119.511 546.704 644.724 298 669.5C152.394 684.006 -179.5 367 -179.5 367"
      />
      <Broadcast className="absolute right-[12%] top-12 h-28 w-28 sm:h-40 sm:w-40" rotate={30} delay={0.6} />
      <Sparkle className="absolute left-[10%] top-[22%] h-10 w-10" delay={0.8} />
      <Sparkle className="absolute bottom-[18%] right-[30%] h-6 w-6" delay={1} />

      <div className="relative mx-auto flex max-w-[1400px] flex-col items-center px-5 text-center sm:px-8">
        <motion.h2
          initial={{ y: 90, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
          className="font-oleo font-bold leading-[0.95] text-ink text-[clamp(3rem,10vw,8rem)]"
        >
          Ready to build
          <br />
          your system?
        </motion.h2>

        <motion.p
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6, ease: EASE }}
          className="mt-6 max-w-lg font-nunito text-lg font-semibold text-ink/75"
        >
          Free for 14 days. All four products. No credit card needed.
        </motion.p>

        <motion.div
          initial={{ x: 160, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.6, ease: EASE }}
          className="mt-12"
        >
          <RotatingButton id="ctaCirclePath" label="Start Free Trial" href="#pricing" />
        </motion.div>
      </div>
    </section>
  );
}
