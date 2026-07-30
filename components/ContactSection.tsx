"use client";

import { motion } from "framer-motion";
import { GitBranch, ExternalLink } from "lucide-react";

const contacts = [
  {
    label: "GitHub",
    handle: "Zami878",
    href: "https://github.com/Zami878",
    icon: GitBranch,
  },
  {
    label: "LeetCode",
    handle: "p7Vnoew1l6",
    href: "https://leetcode.com/u/p7Vnoew1l6",
    icon: ExternalLink,
  },
  {
    label: "Codeforces",
    handle: "Topandascm",
    href: "https://codeforces.com/profile/Topandascm",
    icon: ExternalLink,
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-28 px-6 md:px-12">
      <div className="mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 font-mono text-xs tracking-widest text-accent uppercase"
        >
          Contact
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans font-extrabold leading-tight tracking-tight text-foreground"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
        >
          Let&apos;s talk.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg"
        >
          Open to internships, collaborations, and interesting problems in
          backend engineering and systems design.
        </motion.p>

        <div className="mt-14 space-y-4">
          {contacts.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.4,
                  delay: 0.06 * i,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex items-center gap-5 border-b border-border py-5 text-foreground transition-colors hover:border-accent"
              >
                <Icon
                  size={18}
                  className="shrink-0 text-muted-foreground transition-colors group-hover:text-accent"
                />
                <span className="font-sans font-medium">{c.label}</span>
                <span className="font-mono text-sm text-muted-foreground">
                  /{c.handle}
                </span>
                <span className="ml-auto font-mono text-xs text-muted-foreground transition-colors group-hover:text-accent">
                  ↗
                </span>
              </motion.a>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-20 flex items-center gap-3 text-xs font-mono text-muted-foreground/40"
        >
          <span>&copy; 2025 Kak. All rights reserved.</span>
        </motion.div>
      </div>
    </section>
  );
}
