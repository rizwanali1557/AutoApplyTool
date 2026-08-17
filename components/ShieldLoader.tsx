"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";

const PHASES = [
  "Initializing shield matrix",
  "Mapping career vectors",
  "Encrypting your profile",
  "Activating AI toolkit",
  "Calibrating defenses",
];

interface ShieldLoaderProps {
  /** 0–100 progress */
  progress: number;
  phaseIndex: number;
}

/**
 * CareerShield signature loader — orbital rings, scan sweep, and phase text.
 * Designed to feel like a command-deck system boot sequence.
 */
export default function ShieldLoader({ progress, phaseIndex }: ShieldLoaderProps) {
  const phase = PHASES[phaseIndex % PHASES.length];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-deck/90 backdrop-blur-2xl"
    >
      {/* Ambient pulse */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-violet/10 blur-[100px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative flex flex-col items-center">
        {/* Orbital loader core */}
        <div className="relative flex h-48 w-48 items-center justify-center md:h-56 md:w-56">
          {/* Outer dashed ring */}
          <motion.div
            className="absolute inset-0 rounded-full border border-dashed border-white/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />

          {/* Middle gradient ring */}
          <motion.div
            className="absolute inset-4 rounded-full border-2 border-transparent"
            style={{
              background:
                "linear-gradient(#08090D, #08090D) padding-box, conic-gradient(from 0deg, transparent, #a78bfa, #22d3ee, #a78bfa, transparent) border-box",
            }}
            animate={{ rotate: -360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />

          {/* Progress arc SVG */}
          <svg
            className="absolute inset-2 -rotate-90"
            viewBox="0 0 100 100"
            aria-hidden
          >
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1.5"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="url(#loaderGradient)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={`${progress * 2.89} 289`}
              initial={{ strokeDasharray: "0 289" }}
              animate={{ strokeDasharray: `${progress * 2.89} 289` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="loaderGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#a78bfa" />
                <stop offset="50%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
          </svg>

          {/* Orbiting particles */}
          {[0, 120, 240].map((deg, i) => (
            <motion.div
              key={deg}
              className="absolute h-full w-full"
              animate={{ rotate: 360 }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ rotate: deg }}
            >
              <div
                className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full shadow-[0_0_12px_currentColor]"
                style={{
                  color: i === 0 ? "#a78bfa" : i === 1 ? "#22d3ee" : "#fbbf24",
                  background: "currentColor",
                }}
              />
            </motion.div>
          ))}

          {/* Scan sweep line */}
          <motion.div
            className="absolute inset-8 overflow-hidden rounded-full"
            aria-hidden
          >
            <motion.div
              className="h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent"
              animate={{ y: [0, 160, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Center shield */}
          <motion.div
            className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xl md:h-24 md:w-24"
            animate={{
              boxShadow: [
                "0 0 20px rgba(167,139,250,0.2)",
                "0 0 40px rgba(34,211,238,0.35)",
                "0 0 20px rgba(167,139,250,0.2)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Shield className="h-10 w-10 text-accent-violet md:h-12 md:w-12" />
          </motion.div>

          {/* Corner HUD ticks */}
          {[0, 90, 180, 270].map((deg) => (
            <div
              key={deg}
              className="absolute h-full w-full"
              style={{ transform: `rotate(${deg}deg)` }}
            >
              <div className="absolute left-1/2 top-1 h-3 w-px -translate-x-1/2 bg-white/20" />
            </div>
          ))}
        </div>

        {/* Phase text */}
        <motion.p
          key={phase}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="mt-10 font-display text-sm font-medium tracking-wide text-white/70 md:text-base"
        >
          {phase}
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            ...
          </motion.span>
        </motion.p>

        {/* Progress percentage */}
        <div className="mt-4 flex items-center gap-3">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/20" />
          <motion.span
            className="font-display text-2xl font-bold tabular-nums gradient-text"
            key={progress}
          >
            {Math.round(progress)}%
          </motion.span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/20" />
        </div>

        {/* HUD status pills */}
        <div className="mt-6 flex gap-2">
          {["SYS", "AI", "NET"].map((label, i) => (
            <motion.div
              key={label}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold tracking-widest text-white/40"
              animate={{
                borderColor:
                  progress > (i + 1) * 30
                    ? "rgba(167,139,250,0.4)"
                    : "rgba(255,255,255,0.1)",
                color:
                  progress > (i + 1) * 30
                    ? "rgba(255,255,255,0.8)"
                    : "rgba(255,255,255,0.4)",
              }}
            >
              {label}
              <motion.span
                className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-accent-teal"
                animate={{ opacity: progress > (i + 1) * 30 ? [1, 0.3, 1] : 0.3 }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
