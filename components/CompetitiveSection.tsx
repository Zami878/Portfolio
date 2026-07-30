"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Trophy, Code2 } from "lucide-react";

const platforms = [
  {
    name: "Codeforces",
    handle: "Topandascm",
    href: "https://codeforces.com/profile/Topandascm",
    description:
      "Competitive programmer on Codeforces — tackling algorithmic problems in graph theory, dynamic programming, and data structures under time pressure.",
    icon: Trophy,
    stat: "Active Competitor",
  },
  {
    name: "LeetCode",
    handle: "p7Vnoew1l6",
    href: "https://leetcode.com/u/p7Vnoew1l6",
    description:
      "Consistent problem-solving on LeetCode across arrays, trees, system design fundamentals, and hard-level algorithmic challenges.",
    icon: Code2,
    stat: "Problem Solver",
  },
];

export default function CompetitiveSection() {
  return (
    <section id="competitive" className="py-28 px-6 md:px-12">
      <div className="mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 font-mono text-xs tracking-widest text-accent uppercase"
        >
          Competitive Programming
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 font-sans font-bold tracking-tight text-foreground"
          style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
        >
          Algorithm, meet deadline.
        </motion.h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {platforms.map((platform, i) => {
            const Icon = platform.icon;
            return (
              <motion.a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                whileHover={{ y: -4 }}
                transition={{
                  default: { duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
                  y: { duration: 0.2 },
                }}
                className="group flex flex-col gap-5 rounded border border-border bg-card p-8 hover:border-accent"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded border border-border bg-muted text-accent transition-colors group-hover:border-accent">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="font-sans font-semibold text-foreground">
                        {platform.name}
                      </p>
                      <p className="font-mono text-xs text-accent">
                        @{platform.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="text-muted-foreground transition-colors group-hover:text-accent"
                    size={18}
                  />
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {platform.description}
                </p>
                <div className="mt-auto pt-2 border-t border-border">
                  <span className="font-mono text-xs text-muted-foreground">
                    {platform.stat}
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
