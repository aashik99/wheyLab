"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Container, SectionEyebrow } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  const [i, setI] = React.useState(0);
  const next = React.useCallback(() => setI((v) => (v + 1) % TESTIMONIALS.length), []);
  const prev = () => setI((v) => (v - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  React.useEffect(() => {
    const t = setInterval(next, 6500);
    return () => clearInterval(t);
  }, [next]);

  const t = TESTIMONIALS[i];

  return (
    <section className="relative py-28 sm:py-36">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <Reveal><SectionEyebrow>From the bar</SectionEyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-display-lg text-white">
              Built around real training.
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="relative mx-auto mt-16 max-w-3xl">
            <Quote className="absolute -left-4 -top-6 h-10 w-10 text-accent/40" />
            <div className="relative min-h-[260px] rounded-3xl glass p-10 sm:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-display text-2xl leading-snug text-white sm:text-3xl">
                    "{t.quote}"
                  </p>
                  <div className="mt-8 flex items-center gap-3 text-sm">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent font-display">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="text-white">{t.name}</div>
                      <div className="text-muted">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                onClick={prev}
                aria-label="Previous"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-white/70 transition-all hover:border-white/30 hover:text-white"
              >
                <ArrowLeft size={16} />
              </button>
              <div className="flex items-center gap-1.5 px-2">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setI(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-1 rounded-full transition-all ${idx === i ? "w-8 bg-accent" : "w-4 bg-white/15"}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                aria-label="Next"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-white/70 transition-all hover:border-white/30 hover:text-white"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
