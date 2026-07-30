"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="py-28 px-6 md:px-12">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-[200px_1fr]">
          {/* Label column */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-xs tracking-widest text-accent uppercase pt-1"
          >
            About
          </motion.p>

          {/* Content column */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans font-bold leading-tight tracking-tight text-foreground"
              style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}
            >
              Systems-minded.
              <br />
              <span className="text-muted-foreground">Builder at heart.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              <p>
                B.Tech IT student with a deep focus on backend engineering and
                systems design — from distributed infrastructure to low-level
                rendering pipelines. I write software that is correct under
                pressure and built to last.
              </p>
              <p>
                Outside lectures, I spend time on competitive programming:
                sharpening algorithmic thinking on Codeforces and LeetCode,
                and building real CRM systems, 3D engines, and SRE tooling
                from scratch to close the gap between theory and practice.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
