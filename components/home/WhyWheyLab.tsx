"use client";

import {
  Atom,
  Leaf,
  Dumbbell,
  Timer,
  FlaskConical,
  Activity,
} from "lucide-react";
import { Container, SectionEyebrow } from "@/components/shared/Container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/Reveal";

const ITEMS = [
  { icon: Atom,         title: "Custom macros",        body: "Every shake is built around your protein, carb and calorie target. Not ours." },
  { icon: Leaf,         title: "Fresh ingredients",    body: "Real fruit, oats and nut butters — never powders pretending to be food." },
  { icon: Dumbbell,     title: "High protein",         body: "Up to 55g per shake with isolate, casein and our vegan blend." },
  { icon: Timer,        title: "Built in minutes",     body: "Order in the app or in-store. Made fresh and handed over in 90 seconds." },
  { icon: FlaskConical, title: "Science backed",       body: "Formulas reviewed by sports dietitians. Every batch is third-party tested." },
  { icon: Activity,     title: "Performance focused",  body: "Engineered around recovery, lean cuts and mass — not generic 'wellness'." },
];

export function WhyWheyLab() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 -z-10 h-px hairline" />
      <Container>
        <div className="mb-16 max-w-3xl">
          <Reveal><SectionEyebrow>Why WheyLab</SectionEyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-display-lg text-white">
              The supplement aisle, replaced.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              We removed the noise — proprietary blends, mystery fillers,
              endless tubs — and built a transparent system around the only
              thing that matters: what your body uses.
            </p>
          </Reveal>
        </div>

        <StaggerGroup className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((it) => (
            <StaggerItem key={it.title}>
              <div className="group relative h-full bg-bg p-7 transition-colors hover:bg-surface/80">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border text-white/85 transition-all group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-accent">
                  <it.icon size={20} />
                </div>
                <h3 className="mt-6 font-display text-xl text-white">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{it.body}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
