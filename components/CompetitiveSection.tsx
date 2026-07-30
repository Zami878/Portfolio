import FadeIn from "./FadeIn";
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
        <FadeIn direction="left">
          <p className="mb-4 font-mono text-xs tracking-widest text-accent uppercase">
            Competitive Programming
          </p>
        </FadeIn>
        <FadeIn delay={0.05}>
          <h2
            className="mb-16 font-sans font-bold tracking-tight text-foreground"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
          >
            Algorithm, meet deadline.
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {platforms.map((platform, i) => {
            const Icon = platform.icon;
            return (
              <FadeIn key={platform.name} delay={0.06 * i}>
                <a
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-5 rounded border border-border bg-card p-8 transition-all duration-300 hover:border-accent hover:-translate-y-1"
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
                </a>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
