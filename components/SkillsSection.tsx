import { Badge } from "@/components/ui/badge";
import FadeIn from "./FadeIn";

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

export default function SkillsSection() {
  return (
    <section id="skills" className="py-28 px-6 md:px-12">
      <div className="mx-auto w-full max-w-6xl">
        {/* Section header */}
        <FadeIn direction="left">
          <p className="mb-4 font-mono text-xs tracking-widest text-accent uppercase">
            Skills
          </p>
        </FadeIn>
        <FadeIn delay={0.05}>
          <h2
            className="mb-16 font-sans font-bold tracking-tight text-foreground"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
          >
            Tools of the trade.
          </h2>
        </FadeIn>

        <div className="space-y-10">
          {skillGroups.map((group, gi) => (
            <FadeIn key={group.label} delay={0.06 * gi}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-[160px_1fr]">
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider pt-1">
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="rounded border-border px-3 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
