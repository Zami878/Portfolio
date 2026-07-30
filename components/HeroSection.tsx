import Link from "next/link";
import FadeIn from "./FadeIn";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center px-6 pt-20 md:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Eyebrow */}
        <FadeIn delay={0}>
          <p className="mb-6 font-mono text-sm tracking-widest text-accent uppercase">
            Backend &amp; Systems Engineering
          </p>
        </FadeIn>

        {/* Name — clamp(3rem, 8vw, 6rem) */}
        <FadeIn delay={0.08}>
          <h1
            className="font-sans font-extrabold leading-[0.9] tracking-tight text-foreground"
            style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
          >
            Kak.
          </h1>
        </FadeIn>

        {/* Subtitle */}
        <FadeIn delay={0.16}>
          <p
            className="mt-6 font-sans font-semibold leading-tight text-muted-foreground"
            style={{ fontSize: "clamp(1.25rem, 3vw, 2.25rem)" }}
          >
            Building systems that scale.
            <br />
            <span className="text-foreground">Writing code that matters.</span>
          </p>
        </FadeIn>

        {/* CTAs */}
        <FadeIn delay={0.24}>
          <div className="mt-12 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded bg-accent px-6 py-3 font-sans text-sm font-semibold text-accent-foreground transition-all hover:brightness-110 hover:-translate-y-0.5"
            >
              View Work ↓
            </a>
            <a
              href="https://github.com/Zami878"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-border px-6 py-3 font-sans text-sm font-semibold text-foreground transition-all hover:border-accent hover:text-accent hover:-translate-y-0.5"
            >
              GitHub ↗
            </a>
          </div>
        </FadeIn>

        {/* Subtle scroll indicator */}
        <FadeIn delay={0.5}>
          <div className="mt-24 flex items-center gap-3 text-xs font-mono text-muted-foreground/50">
            <div className="h-px w-8 bg-current" />
            <span>scroll</span>
          </div>
        </FadeIn>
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
