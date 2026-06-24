"use client";

import { Beaker, FlaskConical, Zap } from "lucide-react";
import { Container, SectionEyebrow } from "@/components/shared/Container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/Reveal";

const STEPS = [
  {
    n: "01",
    icon: Beaker,
    title: "Choose your protein",
    body: "Whey isolate, concentrate, casein or our vegan blend. All third-party tested for purity.",
  },
  {
    n: "02",
    icon: FlaskConical,
    title: "Customize ingredients",
    body: "Base liquid, flavor, fruits, nut butters — assembled to your macros, not a one-size recipe.",
  },
  {
    n: "03",
    icon: Zap,
    title: "Fuel performance",
    body: "Add creatine, electrolytes, BCAA or a coffee shot. Built in ninety seconds. Ready to go.",
  },
];

export function HowItWorks() {
  return (
    <section className="relative py-28 sm:py-36">
      <Container>
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <SectionEyebrow>How it works</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 max-w-2xl font-display text-display-lg text-white">
                Three steps. Engineered for your training.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-muted">
              We replaced the supplement aisle with a system: clean inputs,
              transparent macros, no guesswork.
            </p>
          </Reveal>
        </div>

        <StaggerGroup className="grid gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <StaggerItem key={s.n}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-surface/60 p-7 transition-all duration-300 hover:border-white/15 hover:bg-surface">
                {/* glow */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent/0 blur-3xl transition-all duration-500 group-hover:bg-accent/15" />
                <div className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-muted">
                      {s.n}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg/40 text-white/85 transition-colors group-hover:border-accent/50 group-hover:text-accent">
                      <s.icon size={18} />
                    </div>
                  </div>
                  <h3 className="mt-12 font-display text-2xl text-white">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.body}</p>
                  <div className="mt-10 h-px w-full bg-border" />
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
