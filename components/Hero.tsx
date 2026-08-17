"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";

const stats = [
  { value: "10,000+", label: "resumes optimized" },
  { value: "3x", label: "more interview callbacks" },
  { value: "50,000+", label: "jobs auto-applied" },
];

export default function Hero() {
  return (
    <section className="relative px-4 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16">
      <div className="mx-auto max-w-5xl text-center">
        {/* Logo badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-xl"
        >
          <Shield className="h-4 w-4 text-accent-violet" />
          <span className="font-display text-sm font-medium tracking-wide text-white/80">
            CareerShield AI
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Become{" "}
          <span className="gradient-text">Layoff-Proof.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg md:text-xl"
        >
          One AI platform to build your resume, ace interviews, optimize
          LinkedIn, write cover letters, and auto-apply to jobs — so you&apos;re
          never caught off guard again.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/get-started"
            className="cta-glow rounded-xl px-8 py-3.5 font-display text-sm font-semibold text-white transition-transform hover:scale-105"
          >
            Get Started Free
          </Link>
          <Link
            href="/#how-it-works"
            className="rounded-xl border border-white/15 bg-white/5 px-8 py-3.5 font-display text-sm font-medium text-white/80 backdrop-blur-xl transition-all hover:border-white/25 hover:bg-white/10 hover:text-white"
          >
            See how it works
          </Link>
        </motion.div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mx-auto mt-14 flex max-w-3xl flex-col items-stretch gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-center sm:gap-0 sm:p-2"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-1 flex-col items-center px-4 py-2 text-center ${
                i < stats.length - 1
                  ? "sm:border-r sm:border-white/10"
                  : ""
              }`}
            >
              <span className="font-display text-lg font-bold text-white sm:text-xl">
                {stat.value}
              </span>
              <span className="text-xs text-white/50 sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
