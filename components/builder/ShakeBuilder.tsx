"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus, RotateCcw, ShoppingBag } from "lucide-react";
import {
  PROTEINS,
  BASES,
  FLAVORS,
  BOOSTERS,
  type Ingredient,
} from "@/lib/data";
import { Container, SectionEyebrow } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

type State = {
  protein: string;
  base: string;
  flavor: string;
  boosters: string[];
};

const STEPS = [
  { id: "protein", title: "Choose protein", subtitle: "Source", items: PROTEINS, mode: "single" as const },
  { id: "base",    title: "Choose base",    subtitle: "Liquid", items: BASES,    mode: "single" as const },
  { id: "flavor",  title: "Choose flavor",  subtitle: "Profile", items: FLAVORS, mode: "single" as const },
  { id: "boost",   title: "Add boosters",   subtitle: "Optional", items: BOOSTERS, mode: "multi" as const },
] as const;

function findItem(items: readonly Ingredient[], id?: string) {
  return items.find((i) => i.id === id);
}

export function ShakeBuilder() {
  const [step, setStep] = React.useState(0);
  const [state, setState] = React.useState<State>({
    protein: PROTEINS[0].id,
    base: BASES[1].id,
    flavor: FLAVORS[0].id,
    boosters: [],
  });

  const p = findItem(PROTEINS, state.protein);
  const b = findItem(BASES, state.base);
  const f = findItem(FLAVORS, state.flavor);
  const boostItems = state.boosters
    .map((id) => findItem(BOOSTERS, id))
    .filter(Boolean) as Ingredient[];

  const totals = React.useMemo(() => {
    const protein = (p?.protein ?? 0) + boostItems.reduce((s, i) => s + (i.protein ?? 0), 0);
    const calories = (p?.calories ?? 0) + (b?.calories ?? 0) + boostItems.reduce((s, i) => s + (i.calories ?? 0), 0);
    const price = 8.5 + (p?.price ?? 0) + (b?.price ?? 0) + (f?.price ?? 0) + boostItems.reduce((s, i) => s + (i.price ?? 0), 0);
    return { protein, calories, price };
  }, [p, b, f, boostItems]);

  const toggle = (stepId: string, id: string, multi: boolean) => {
    setState((s) => {
      if (!multi) return { ...s, [stepId]: id };
      const arr = s.boosters.includes(id)
        ? s.boosters.filter((x) => x !== id)
        : [...s.boosters, id];
      return { ...s, boosters: arr };
    });
  };

  const reset = () =>
    setState({
      protein: PROTEINS[0].id,
      base: BASES[1].id,
      flavor: FLAVORS[0].id,
      boosters: [],
    });

  const current = STEPS[step];

  return (
    <section className="relative pb-32 pt-10 sm:pt-16">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-20 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px]" />
        <div className="absolute inset-0 bg-grid-faint bg-grid-faint opacity-30 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      </div>

      <Container>
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionEyebrow>Shake builder</SectionEyebrow>
            <h1 className="mt-4 font-display text-display-xl text-white">
              Build your shake.
            </h1>
            <p className="mt-4 max-w-xl text-muted">
              Four steps. Real-time macros and price. No proprietary blends, no surprises.
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={reset}>
            <RotateCcw size={14} /> Reset
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
          {/* Builder */}
          <div className="overflow-hidden rounded-3xl border border-border bg-surface/40">
            {/* Step pills */}
            <div className="flex items-center gap-2 overflow-x-auto border-b border-border p-4">
              {STEPS.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setStep(i)}
                  className={cn(
                    "group flex items-center gap-2.5 rounded-full px-4 py-2 text-sm transition-all whitespace-nowrap",
                    i === step
                      ? "bg-white text-bg"
                      : "text-white/60 hover:bg-white/[0.04] hover:text-white"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-mono",
                      i === step ? "bg-bg text-white" : "bg-white/[0.06] text-muted"
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.title}
                </button>
              ))}
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-6 flex items-baseline justify-between">
                <h2 className="font-display text-2xl text-white">{current.title}</h2>
                <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                  {current.subtitle}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-3 sm:grid-cols-2"
                >
                  {current.items.map((item) => {
                    const selected =
                      current.mode === "multi"
                        ? state.boosters.includes(item.id)
                        : (state as any)[current.id] === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => toggle(current.id, item.id, current.mode === "multi")}
                        className={cn(
                          "group relative flex items-center justify-between rounded-2xl border bg-bg/40 p-4 text-left transition-all",
                          selected
                            ? "border-accent bg-accent/[0.06] shadow-glow-sm"
                            : "border-border hover:border-white/15 hover:bg-bg"
                        )}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-display text-base text-white">{item.name}</span>
                          </div>
                          {item.note && (
                            <div className="mt-1 text-[12px] text-muted">{item.note}</div>
                          )}
                          <div className="mt-3 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-muted">
                            {item.protein != null && (
                              <span className="num">{item.protein}g protein</span>
                            )}
                            {item.calories != null && (
                              <span className="num">{item.calories} cal</span>
                            )}
                            {item.price != null && item.price > 0 && (
                              <span className="num text-white/80">+{formatPrice(item.price)}</span>
                            )}
                          </div>
                        </div>
                        <span
                          className={cn(
                            "ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all",
                            selected
                              ? "border-accent bg-accent text-white"
                              : "border-white/15 text-white/40 group-hover:border-white/30"
                          )}
                        >
                          {selected ? <Check size={14} /> : <Plus size={14} />}
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>

              {/* Step nav */}
              <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
                <Button
                  variant="ghost"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                >
                  Back
                </Button>
                {step < STEPS.length - 1 ? (
                  <Button variant="primary" onClick={() => setStep((s) => s + 1)}>
                    Next step
                  </Button>
                ) : (
                  <Button variant="primary">
                    <ShoppingBag size={16} /> Add to bag — {formatPrice(totals.price)}
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Nutrition panel */}
          <NutritionPanel
            totals={totals}
            protein={p}
            base={b}
            flavor={f}
            boosters={boostItems}
          />
        </div>
      </Container>
    </section>
  );
}

function NutritionPanel({
  totals,
  protein,
  base,
  flavor,
  boosters,
}: {
  totals: { protein: number; calories: number; price: number };
  protein?: Ingredient;
  base?: Ingredient;
  flavor?: Ingredient;
  boosters: Ingredient[];
}) {
  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <div className="overflow-hidden rounded-3xl border border-border bg-surface/40">
        {/* Visual */}
        <div className="relative aspect-[5/4] bg-gradient-to-br from-accent/30 via-accent-deep/15 to-transparent">
          <div className="absolute inset-0 bg-grid-faint bg-grid-faint opacity-30" />
          <div className="absolute inset-0 flex items-end justify-center pb-6">
            <div className="relative h-44 w-24">
              <div className="absolute inset-x-2 top-0 h-3 rounded-t-md bg-accent" />
              <div className="absolute inset-x-1 top-3 h-4 rounded-md bg-[#141414] border border-white/10" />
              <div className="absolute inset-x-0 top-7 bottom-0 rounded-2xl border border-white/10 bg-gradient-to-b from-[#1a1a1a] to-black overflow-hidden">
                <motion.div
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-b from-accent-soft to-accent-deep"
                  initial={{ height: "40%" }}
                  animate={{ height: `${Math.min(85, 30 + boosters.length * 8)}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 18 }}
                />
                <div className="absolute left-2 top-4 h-24 w-3 rounded-full bg-white/20 blur-md" />
              </div>
            </div>
          </div>
          <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-bg/60 backdrop-blur px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-white/80 border border-white/10">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Live
          </div>
        </div>

        <div className="p-6">
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted">Your shake</div>
          <div className="mt-1 font-display text-2xl text-white">
            {flavor?.name} {protein?.name?.split(" ")[0]}
          </div>

          {/* Macros */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            <Metric label="Protein" value={`${totals.protein}g`} accent />
            <Metric label="Calories" value={`${totals.calories}`} />
            <Metric label="Price" value={formatPrice(totals.price)} />
          </div>

          {/* Composition */}
          <div className="mt-7 space-y-1">
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted">Composition</div>
            <ul className="divide-y divide-border text-sm">
              {[
                protein && { ...protein, kind: "Protein" },
                base && { ...base, kind: "Base" },
                flavor && { ...flavor, kind: "Flavor" },
                ...boosters.map((b) => ({ ...b, kind: "Booster" })),
              ]
                .filter(Boolean)
                .map((i: any) => (
                  <li key={`${i.kind}-${i.id}`} className="flex items-center justify-between py-2.5">
                    <span className="flex items-center gap-2.5 text-white/90">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {i.name}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.18em] text-muted">{i.kind}</span>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border bg-bg/50 p-6">
          <Button variant="primary" size="lg" className="w-full">
            Add to bag — {formatPrice(totals.price)}
          </Button>
          <p className="mt-3 text-center text-[11px] text-muted">
            Pickup ready in 90 seconds at your nearest WheyLab.
          </p>
        </div>
      </div>
    </aside>
  );
}

function Metric({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={cn("rounded-xl border border-border bg-bg/40 p-3.5", accent && "border-accent/30 bg-accent/[0.06]")}>
      <div className="text-[10px] uppercase tracking-[0.22em] text-muted">{label}</div>
      <div className={cn("mt-1.5 font-display text-xl num", accent ? "text-accent" : "text-white")}>
        {value}
      </div>
    </div>
  );
}
