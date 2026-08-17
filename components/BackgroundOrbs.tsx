"use client";

import { motion } from "framer-motion";

/**
 * Floating ambient orbs + subtle HUD grid behind all pages.
 * Low opacity, CSS-driven drift via Framer Motion for smooth infinite loops.
 */
export default function BackgroundOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      {/* HUD grid texture */}
      <div className="hud-grid absolute inset-0 animate-grid-pulse" />

      {/* Violet orb — top left */}
      <motion.div
        className="absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-accent-violet/20 blur-[120px] md:h-[600px] md:w-[600px]"
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Cyan orb — top right */}
      <motion.div
        className="absolute -right-24 top-1/4 h-[400px] w-[400px] rounded-full bg-cyan-400/15 blur-[100px] md:h-[500px] md:w-[500px]"
        animate={{
          x: [0, -50, 20, 0],
          y: [0, 50, -30, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Amber orb — bottom center */}
      <motion.div
        className="absolute -bottom-32 left-1/3 h-[450px] w-[450px] rounded-full bg-accent-amber/10 blur-[110px] md:h-[550px] md:w-[550px]"
        animate={{
          x: [0, 40, -60, 0],
          y: [0, 60, -20, 0],
          scale: [1, 1.05, 0.9, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-deck/20 via-transparent to-deck/60" />
    </div>
  );
}
