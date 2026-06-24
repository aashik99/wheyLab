import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={cn("h-8 w-8", className)} aria-hidden>
      <path d="M16 36 L52 36 L72 132 L92 36 L128 36 L108 168 L72 168 L52 80 L32 168 L4 168 Z" fill="#FFFFFF" />
      <path d="M120 36 L168 36 L132 132 L196 132 L184 168 L96 168 Z" fill="#FF2D2D" />
    </svg>
  );
}

export function LogoLockup({
  className,
  tagline = false,
}: {
  className?: string;
  tagline?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="h-7 w-7" />
      <div className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-[0.04em]">
          <span className="text-white">WHEY</span>
          <span className="text-accent">LAB</span>
        </span>
        {tagline && (
          <span className="mt-1 text-[9px] uppercase tracking-[0.25em] text-muted">
            Build Your Shake.
          </span>
        )}
      </div>
    </div>
  );
}
