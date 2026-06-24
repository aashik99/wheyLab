import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { LogoLockup } from "@/components/shared/Logo";
import { Instagram, Twitter, Youtube } from "lucide-react";

const COLS = [
  {
    title: "Shop",
    links: [
      { label: "Build Your Shake", href: "/build" },
      { label: "Signature Menu", href: "/menu" },
      { label: "Recovery Series", href: "/menu" },
      { label: "Lean Series", href: "/menu" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Locations", href: "/locations" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  {
    title: "Science",
    links: [
      { label: "Ingredient Sourcing", href: "#" },
      { label: "Macro Methodology", href: "#" },
      { label: "Lab Notes", href: "#" },
      { label: "FAQ", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border bg-surface/30">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <LogoLockup tagline />
            <p className="mt-6 max-w-xs text-sm text-muted leading-relaxed">
              Custom protein nutrition engineered for performance. Built in
              minutes, dialed to your macros.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-white/60 transition-colors hover:border-white/30 hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <div className="text-[11px] uppercase tracking-[0.25em] text-muted">
                {col.title}
              </div>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[15px] text-white/80 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col-reverse gap-4 border-t border-border pt-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} WheyLab Inc. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
