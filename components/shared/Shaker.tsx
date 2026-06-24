"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Stylized shaker bottle rendered as SVG so we ship zero image weight
 * and can animate the liquid + highlights smoothly.
 */
export function Shaker({ className, animate = true }: { className?: string; animate?: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 320 480"
      className={cn("h-full w-full", className)}
      initial={animate ? { opacity: 0, y: 30 } : false}
      animate={animate ? { opacity: 1, y: 0 } : false}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden
    >
      <defs>
        <linearGradient id="bottle" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#1A1A1A" />
          <stop offset="40%" stopColor="#0F0F0F" />
          <stop offset="100%" stopColor="#000" />
        </linearGradient>
        <linearGradient id="bottleEdge" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.02)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.12)" />
        </linearGradient>
        <linearGradient id="liquid" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#FF4D4D" />
          <stop offset="100%" stopColor="#B81818" />
        </linearGradient>
        <radialGradient id="shineL" cx="0.3" cy="0.3" r="0.5">
          <stop offset="0%" stopColor="rgba(255,255,255,0.32)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <radialGradient id="shineR" cx="0.85" cy="0.4" r="0.45">
          <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <clipPath id="bottleClip">
          <path d="M70 100 Q70 80 90 80 L230 80 Q250 80 250 100 L250 430 Q250 460 220 460 L100 460 Q70 460 70 430 Z" />
        </clipPath>
      </defs>

      {/* Lid */}
      <rect x="92" y="40" width="136" height="46" rx="14" fill="#141414" stroke="rgba(255,255,255,0.08)" />
      <rect x="100" y="28" width="120" height="20" rx="8" fill="#FF2D2D" />
      <rect x="120" y="22" width="80" height="10" rx="5" fill="#1A0606" />

      {/* Bottle body */}
      <path
        d="M70 100 Q70 80 90 80 L230 80 Q250 80 250 100 L250 430 Q250 460 220 460 L100 460 Q70 460 70 430 Z"
        fill="url(#bottle)"
        stroke="url(#bottleEdge)"
        strokeWidth="1"
      />

      {/* Liquid */}
      <g clipPath="url(#bottleClip)">
        <motion.path
          d="M40 240 Q160 220 280 240 L280 480 L40 480 Z"
          fill="url(#liquid)"
          animate={
            animate
              ? { d: ["M40 240 Q160 220 280 240 L280 480 L40 480 Z", "M40 244 Q160 232 280 240 L280 480 L40 480 Z", "M40 240 Q160 220 280 240 L280 480 L40 480 Z"] }
              : undefined
          }
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </g>

      {/* Highlights */}
      <ellipse cx="110" cy="220" rx="40" ry="160" fill="url(#shineL)" />
      <ellipse cx="240" cy="260" rx="22" ry="120" fill="url(#shineR)" />

      {/* WheyLab mark on bottle */}
      <g transform="translate(122 230)" opacity="0.95">
        <path d="M0 0 L18 0 L28 48 L38 0 L56 0 L46 68 L28 68 L18 24 L8 68 L-10 68 Z" fill="#FFFFFF" />
        <path d="M52 0 L76 0 L58 48 L88 48 L82 68 L40 68 Z" fill="#FF2D2D" />
      </g>

      {/* Label hairline */}
      <line x1="92" y1="320" x2="228" y2="320" stroke="rgba(255,255,255,0.08)" />
      <text x="160" y="338" textAnchor="middle" fill="#8A8A8A" fontSize="10" fontFamily="ui-monospace, monospace" letterSpacing="3">
        BUILD YOUR SHAKE
      </text>
    </motion.svg>
  );
}
