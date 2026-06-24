"use client";

import { motion } from "framer-motion";
import { Apple, Smartphone, Heart, Repeat, BarChart3 } from "lucide-react";
import { Container, SectionEyebrow } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";

export function AppDownload() {
  return (
    <section className="relative py-28 sm:py-36">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-surface/40">
          <div className="absolute inset-0 bg-grid-faint bg-grid-faint opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
          <div className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-accent/20 blur-[120px]" />

          <div className="relative grid items-center gap-10 p-8 sm:p-14 lg:grid-cols-2 lg:p-20">
            {/* Copy */}
            <div>
              <Reveal><SectionEyebrow>Soon on iOS & Android</SectionEyebrow></Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-4 font-display text-display-lg text-white">
                  Your shake. In your pocket.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
                  Track macros across the week, save favorite builds, and pre-order
                  from the nearest WheyLab. Pickup ready in 90 seconds.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <ul className="mt-8 space-y-3">
                  {[
                    { icon: BarChart3, t: "Track macros across the week" },
                    { icon: Heart, t: "Save favorite shakes for one-tap reorder" },
                    { icon: Repeat, t: "Order instantly. Pickup in 90 seconds." },
                  ].map((f) => (
                    <li key={f.t} className="flex items-center gap-3 text-[15px] text-white/80">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.04] text-accent">
                        <f.icon size={15} />
                      </span>
                      {f.t}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Button variant="secondary" size="lg">
                    <Apple size={18} /> App Store
                  </Button>
                  <Button variant="outline" size="lg">
                    <Smartphone size={18} /> Google Play
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Phone mockup */}
            <Reveal delay={0.1} y={32}>
              <div className="relative mx-auto h-[560px] w-[280px] sm:w-[300px]">
                <motion.div
                  initial={{ rotate: -4 }}
                  animate={{ rotate: [-4, -2, -4] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-[3rem] border-[10px] border-[#1a1a1a] bg-bg shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]"
                >
                  {/* notch */}
                  <div className="absolute left-1/2 top-2 h-6 w-28 -translate-x-1/2 rounded-full bg-black" />
                  <div className="relative h-full w-full overflow-hidden rounded-[2.4rem] p-5 pt-12">
                    <div className="text-[10px] uppercase tracking-[0.25em] text-muted">Today</div>
                    <div className="mt-2 font-display text-2xl text-white">Your macros</div>

                    {/* Ring */}
                    <div className="mt-6 flex items-center gap-5">
                      <div className="relative h-24 w-24">
                        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                          <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" />
                          <motion.circle
                            cx="50" cy="50" r="42"
                            stroke="#FF2D2D"
                            strokeWidth="8"
                            strokeLinecap="round"
                            fill="none"
                            strokeDasharray="264"
                            initial={{ strokeDashoffset: 264 }}
                            whileInView={{ strokeDashoffset: 70 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="font-display text-xl num text-white">186g</span>
                          <span className="text-[9px] uppercase tracking-[0.18em] text-muted">/ 220</span>
                        </div>
                      </div>
                      <div className="space-y-1 text-xs">
                        <div className="text-muted">Protein goal</div>
                        <div className="font-display text-base text-white">84%</div>
                        <div className="text-accent text-[11px]">+45g The Beast</div>
                      </div>
                    </div>

                    {/* Recent items */}
                    <div className="mt-6 space-y-2">
                      <div className="text-[10px] uppercase tracking-[0.22em] text-muted">Saved</div>
                      {[
                        { n: "The Beast", p: "45g" },
                        { n: "Lean Machine", p: "35g" },
                        { n: "Cold Brew Cut", p: "32g" },
                      ].map((r) => (
                        <div key={r.n} className="flex items-center justify-between rounded-xl border border-border bg-surface/60 p-3">
                          <div className="flex items-center gap-3">
                            <div className="h-9 w-7 rounded-md bg-gradient-to-b from-accent-soft to-accent-deep" />
                            <div className="text-sm text-white">{r.n}</div>
                          </div>
                          <div className="font-display text-sm num text-white/85">{r.p}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
