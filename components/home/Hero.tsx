"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/Container";
import { Magnetic } from "@/components/shared/MagneticButton";
import { Shaker } from "@/components/shared/Shaker";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 lg:pt-20">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-radial-accent opacity-90" />
        <div className="absolute inset-0 bg-grid-faint bg-grid-faint [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)] opacity-40" />
        <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          {/* Copy */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/85"
            >
              <Sparkles size={12} className="text-accent" />
              The future of protein nutrition
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-display-2xl text-gradient-red"
            >
              BUILD YOUR<br />SHAKE.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl"
            >
              Custom protein nutrition engineered for performance. Pick your
              protein, base, flavor and boosters — dialed to your macros in
              ninety seconds.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <Link href="/build">
                  <Button size="lg" variant="primary">
                    Build my shake <ArrowRight size={18} />
                  </Button>
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href="/menu">
                  <Button size="lg" variant="outline">Explore menu</Button>
                </Link>
              </Magnetic>
            </motion.div>

            {/* Stats strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-14 grid max-w-lg grid-cols-3 gap-6"
            >
              {[
                { v: "55g", l: "Max protein" },
                { v: "90s", l: "Built in" },
                { v: "0", l: "Fillers" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-3xl num text-white">{s.v}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.22em] text-muted">
                    {s.l}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Shaker */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto h-[440px] w-[300px] sm:h-[520px] sm:w-[360px] lg:h-[600px] lg:w-[420px]"
          >
            <div className="absolute inset-0 bg-radial-glow opacity-70 blur-2xl" />
            <motion.div
              className="relative h-full w-full"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <Shaker />
            </motion.div>

            {/* floating macro chips */}
            <FloatingChip label="Protein" value="45g" className="left-0 top-12" delay={0.3} />
            <FloatingChip label="Calories" value="420" className="right-0 top-32" delay={0.5} />
            <FloatingChip label="Creatine" value="5g" className="left-2 bottom-20" delay={0.7} />
          </motion.div>
        </div>

        {/* Bottom credentials strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-20 lg:mt-28 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 border-t border-border pt-8 text-[11px] uppercase tracking-[0.22em] text-muted"
        >
          <span>3rd-party lab tested</span>
          <span className="hidden sm:inline">•</span>
          <span>No artificial sweeteners</span>
          <span className="hidden sm:inline">•</span>
          <span>Sourced grass-fed whey</span>
          <span className="hidden sm:inline">•</span>
          <span>NSF certified facility</span>
        </motion.div>
      </Container>
    </section>
  );
}

function FloatingChip({
  label,
  value,
  className,
  delay = 0,
}: {
  label: string;
  value: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.8 + delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute glass rounded-2xl px-3.5 py-2.5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] ${className ?? ""}`}
    >
      <div className="text-[10px] uppercase tracking-[0.22em] text-muted">
        {label}
      </div>
      <div className="font-display text-lg num text-white">{value}</div>
    </motion.div>
  );
}
