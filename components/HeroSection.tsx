"use client";

import { motion } from "framer-motion";
import Marquee from "./Marquee";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const stagger = {
  container: {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  },
  item: {
    hidden: { opacity: 0, y: 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: EASE },
    },
  },
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center pt-20"
    >
      {/* Main content — left padded */}
      <div className="px-6 md:px-12">
        <div className="mx-auto w-full max-w-6xl">
          <motion.div
            variants={stagger.container}
            initial="hidden"
            animate="show"
          >
            {/* Eyebrow */}
            <motion.p
              variants={stagger.item}
              className="mb-6 font-mono text-sm tracking-widest text-accent uppercase"
            >
              Backend &amp; Systems Engineering
            </motion.p>

            {/* Name */}
            <motion.h1
              variants={stagger.item}
              className="font-sans font-extrabold leading-[0.9] tracking-tight text-foreground"
              style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
            >
              Kak.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={stagger.item}
              className="mt-6 font-sans font-semibold leading-tight text-muted-foreground"
              style={{ fontSize: "clamp(1.25rem, 3vw, 2.25rem)" }}
            >
              Building systems that scale.
              <br />
              <span className="text-foreground">Writing code that matters.</span>
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={stagger.item}
              className="mt-12 flex flex-wrap gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded bg-accent px-6 py-3 font-sans text-sm font-semibold text-accent-foreground transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-100"
              >
                View Work ↓
              </a>
              <a
                href="https://github.com/Zami878"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-border px-6 py-3 font-sans text-sm font-semibold text-foreground transition-all duration-200 hover:border-accent hover:text-accent hover:-translate-y-0.5 hover:scale-[1.02] active:scale-100"
              >
                GitHub ↗
              </a>
            </motion.div>

            {/* Animated scroll indicator */}
            <motion.div
              variants={stagger.item}
              className="mt-24 flex items-center gap-3 text-xs font-mono text-muted-foreground/40"
            >
              {/* Bouncing line */}
              <motion.div
                className="h-5 w-px bg-current"
                animate={{ scaleY: [1, 1.6, 1], opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <span>scroll</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Marquee strip — full width, just below subtext area */}
      <div className="mt-16">
        <Marquee />
      </div>

      {/* Background accent — large faint letter */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 select-none font-extrabold leading-none text-foreground/[0.02]"
        style={{ fontSize: "clamp(14rem, 30vw, 28rem)" }}
      >
        K
      </div>
    </section>
  );
}
