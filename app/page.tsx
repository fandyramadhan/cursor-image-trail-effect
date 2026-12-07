"use client";

import { MotionConfig } from "framer-motion";
import Hero from "./sections/Hero";
import Marquee from "./sections/Marquee";
import Products from "./sections/Products";
import Ecosystem from "./sections/Ecosystem";
import Stats from "./sections/Stats";
import Testimonials from "./sections/Testimonials";
import Pricing from "./sections/Pricing";
import CTA from "./sections/CTA";
import Footer from "./sections/Footer";

export default function Home() {
  return (
    // reducedMotion="user" respects the OS "reduce motion" setting for every framer animation
    <MotionConfig reducedMotion="user">
      <main className="bg-canvas">
        <Hero />
        <Marquee />
        <Products />
        <Ecosystem />
        <Stats />
        <Testimonials />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </MotionConfig>
  );
}
