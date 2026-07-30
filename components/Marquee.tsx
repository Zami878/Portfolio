"use client";

import { motion } from "framer-motion";

const ITEMS = [
  "Backend Engineer",
  "Competitive Programmer",
  "Systems Enthusiast",
  "B.Tech IT",
];

// Duplicate for seamless loop
const MARQUEE = [...ITEMS, ...ITEMS];

export default function Marquee() {
  return (
    <div className="relative w-full overflow-hidden border-y border-border py-4">
      {/* Left/right fade masks using background-color not gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16"
        style={{
          background:
            "linear-gradient(to right, var(--background), transparent)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16"
        style={{
          background:
            "linear-gradient(to left, var(--background), transparent)",
        }}
      />

      <motion.div
        className="flex gap-12 whitespace-nowrap w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 28,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {MARQUEE.map((item, i) => (
          <span
            key={i}
            className="font-mono text-xs tracking-widest text-muted-foreground/60 uppercase"
          >
            {item}
            <span className="mx-6 text-accent/50 select-none">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
