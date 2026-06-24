"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container, SectionEyebrow } from "@/components/shared/Container";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuItem } from "@/lib/data";
import { cn, formatPrice } from "@/lib/utils";

export function MenuClient() {
  const [cat, setCat] = React.useState<string>("signature");

  const items = MENU_ITEMS.filter((m) => m.categoryId === cat);

  return (
    <section className="relative pb-32 pt-10 sm:pt-16">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-20 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />
      </div>

      <Container>
        <div className="mb-10">
          <SectionEyebrow>Menu</SectionEyebrow>
          <h1 className="mt-4 font-display text-display-xl text-white">
            The full menu.
          </h1>
          <p className="mt-4 max-w-xl text-muted">
            Engineered formulas across goals, plus the foundation for building your own.
          </p>
        </div>

        {/* Tabs */}
        <div className="sticky top-20 z-10 -mx-5 mb-10 overflow-x-auto px-5 backdrop-blur">
          <div className="inline-flex gap-1 rounded-full glass-strong p-1">
            {MENU_CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm transition-colors whitespace-nowrap",
                  cat === c.id ? "text-bg" : "text-white/70 hover:text-white"
                )}
              >
                {cat === c.id && (
                  <motion.span
                    layoutId="menu-active"
                    className="absolute inset-0 -z-10 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {items.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/15">
      <div className="relative -mx-6 -mt-6 mb-6 aspect-[5/3] overflow-hidden bg-gradient-to-br from-accent/30 via-accent-deep/15 to-transparent">
        <div className="absolute inset-0 bg-grid-faint bg-grid-faint opacity-30" />
        <div className="absolute inset-0 flex items-end justify-center pb-4">
          <div className="relative h-32 w-20">
            <div className="absolute inset-x-2 top-0 h-2.5 rounded-t bg-accent" />
            <div className="absolute inset-x-1 top-2.5 h-3 rounded bg-[#141414] border border-white/10" />
            <div className="absolute inset-x-0 top-5 bottom-0 rounded-xl border border-white/10 bg-gradient-to-b from-[#1a1a1a] to-black overflow-hidden">
              <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-b from-accent-soft to-accent-deep opacity-90" />
              <div className="absolute left-1.5 top-3 h-16 w-2 rounded-full bg-white/20 blur-md" />
            </div>
          </div>
        </div>
        <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-bg/60 backdrop-blur px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-white/80 border border-white/10">
          {item.tag}
        </div>
      </div>

      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg text-white">{item.name}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted line-clamp-2">{item.description}</p>
        </div>
        <span className="font-display text-lg num text-white">{formatPrice(item.price)}</span>
      </div>

      <div className="mt-5 grid grid-cols-4 gap-2 border-t border-border pt-4 text-[11px] uppercase tracking-[0.18em] text-muted">
        <Cell label="Protein" value={`${item.protein}g`} />
        <Cell label="Cal" value={`${item.calories}`} />
        <Cell label="Carbs" value={`${item.carbs}g`} />
        <Cell label="Fat" value={`${item.fat}g`} />
      </div>

      <span className="mt-5 inline-flex items-center gap-1.5 self-end text-sm text-white/70 transition-colors group-hover:text-accent">
        Add <ArrowUpRight size={14} />
      </span>
    </article>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div>{label}</div>
      <div className="mt-1 font-display text-sm num text-white normal-case tracking-normal">{value}</div>
    </div>
  );
}
