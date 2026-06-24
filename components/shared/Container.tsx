import { cn } from "@/lib/utils";
import * as React from "react";

export function Container({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12", className)}
      {...props}
    />
  );
}

export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-muted">
      <span className="h-px w-6 bg-accent" />
      {children}
    </div>
  );
}
