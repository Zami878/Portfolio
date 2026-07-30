"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const skillGroups = [
  {
    label: "Languages",
    skills: ["Go", "Python", "C++", "Rust", "TypeScript", "SQL"],
  },
  {
    label: "Systems & Infrastructure",
    skills: [
      "Linux",
      "Docker",
      "Kubernetes",
      "Prometheus",
      "Grafana",
      "Nginx",
      "gRPC",
    ],
  },
  {
    label: "Databases",
    skills: ["PostgreSQL", "Redis", "MongoDB", "ClickHouse"],
  },
  {
    label: "Backend & Tools",
    skills: [
      "FastAPI",
      "Node.js",
      "Next.js",
      "Git",
      "CI/CD",
      "REST",
      "WebSockets",
    ],
  },
];

const ease = "easeOut" as const;
const vp = { once: true, margin: "-60px" as const };

export default function SkillsSection() {
  return (
    <section id="skills" className="py-28 px-6 md:px-12">
      <div className="mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease }}
          className="mb-4 font-mono text-xs tracking-widest text-accent uppercase"
        >
          Skills
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.05, ease }}
          className="mb-16 font-sans font-bold tracking-tight text-foreground"
          style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
        >
          Tools of the trade.
        </motion.h2>

        <div className="space-y-10">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={vp}
              transition={{ duration: 0.45, delay: gi * 0.07, ease }}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-[160px_1fr]">
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider pt-1">
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, si) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.88 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={vp}
                      transition={{ duration: 0.3, delay: si * 0.04, ease }}
                    >
                      <Badge
                        variant="outline"
                        className="rounded border-border px-3 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-accent hover:text-accent cursor-default"
                      >
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
