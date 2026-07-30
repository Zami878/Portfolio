import FadeIn from "./FadeIn";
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
        <FadeIn direction="left">
          <p className="mb-4 font-mono text-xs tracking-widest text-accent uppercase">
            Contact
          </p>
        </FadeIn>

        <FadeIn delay={0.06}>
          <h2
            className="font-sans font-extrabold leading-tight tracking-tight text-foreground"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Let&apos;s talk.
          </h2>
        </FadeIn>

        <FadeIn delay={0.12}>
          <p className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
            Open to internships, collaborations, and interesting problems in
            backend engineering and systems design.
          </p>
        </FadeIn>

        <div className="mt-14 space-y-4">
          {contacts.map((c, i) => {
            const Icon = c.icon;
            return (
              <FadeIn key={c.label} delay={0.06 * i}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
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
                </a>
              </FadeIn>
            );
          })}
        </div>

        {/* Footer */}
        <FadeIn delay={0.3}>
          <div className="mt-20 flex items-center gap-3 text-xs font-mono text-muted-foreground/40">
            <span>&copy; 2025 Kak. All rights reserved.</span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
