"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, SectionEyebrow } from "@/components/shared/Container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/Reveal";
import { SIGNATURE_SHAKES } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export function SignatureShakes() {
  return (
    <section className="relative py-28 sm:py-36">
      <Container>
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><SectionEyebrow>Signature shakes</SectionEyebrow></Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 max-w-3xl font-display text-display-lg text-white">
                Engineered formulas, dialed to a goal.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link href="/menu" className="group inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
              View full menu
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SIGNATURE_SHAKES.map((s, i) => (
            <StaggerItem key={s.id}>
              <ShakeCard shake={s} index={i} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}

function ShakeCard({ shake, index }: { shake: typeof SIGNATURE_SHAKES[number]; index: number }) {
  const tagColors: Record<string, string> = {
    Power: "from-accent/40 via-accent/10 to-transparent",
    Cut: "from-white/15 via-white/5 to-transparent",
    Bulk: "from-accent/35 via-accent-deep/20 to-transparent",
    Restore: "from-white/20 via-accent/10 to-transparent",
  };
  return (
    <Link
      href="/menu"
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/15"
    >
      {/* Gradient header */}
      <div className={`relative -mx-6 -mt-6 mb-6 aspect-[5/4] overflow-hidden rounded-3xl bg-gradient-to-br ${tagColors[shake.tag]}`}>
        <div className="absolute inset-0 bg-grid-faint bg-grid-faint opacity-30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="font-display text-[140px] leading-none num text-white/[0.04]">
            {String(index + 1).padStart(2, "0")}
          </div>
        </div>
        <div className="absolute inset-0 flex items-end justify-center pb-6">
          {/* Stylized small bottle */}
          <div className="relative h-44 w-24">
            <div className="absolute inset-x-2 top-0 h-3 rounded-t-md bg-accent" />
            <div className="absolute inset-x-1 top-3 h-4 rounded-md bg-[#141414] border border-white/10" />
            <div className="absolute inset-x-0 top-7 bottom-0 rounded-2xl bg-gradient-to-b from-[#1a1a1a] to-black border border-white/10 overflow-hidden">
              <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-b from-accent-soft to-accent-deep opacity-90" />
              <div className="absolute left-2 top-4 h-24 w-3 rounded-full bg-white/20 blur-md" />
            </div>
          </div>
        </div>
        <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-bg/60 backdrop-blur px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-white/80 border border-white/10">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {shake.tag}
        </div>
      </div>

      <h3 className="font-display text-xl text-white">{shake.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-2">{shake.description}</p>

      <div className="mt-6 grid grid-cols-3 gap-2 border-y border-border py-4">
        <Stat label="Protein" value={`${shake.protein}g`} />
        <Stat label="Cal" value={`${shake.calories}`} />
        <Stat label="Price" value={formatPrice(shake.price)} />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-[0.2em] text-muted">{shake.series}</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-white/70 transition-all group-hover:border-accent group-hover:text-accent group-hover:bg-accent/5">
          <ArrowUpRight size={14} />
        </span>
      </div>
    </Link>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.2em] text-muted">{label}</div>
      <div className="mt-1 font-display text-base num text-white">{value}</div>
    </div>
  );
}
