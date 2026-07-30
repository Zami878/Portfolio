import FadeIn from "./FadeIn";

export default function AboutSection() {
  return (
    <section id="about" className="py-28 px-6 md:px-12">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-[200px_1fr]">
          {/* Label column */}
          <FadeIn direction="left">
            <p className="font-mono text-xs tracking-widest text-accent uppercase pt-1">
              About
            </p>
          </FadeIn>

          {/* Content column */}
          <div>
            <FadeIn delay={0.05}>
              <h2
                className="font-sans font-bold leading-tight tracking-tight text-foreground"
                style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}
              >
                Systems-minded.
                <br />
                <span className="text-muted-foreground">Builder at heart.</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.12}>
              <div className="mt-8 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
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
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
