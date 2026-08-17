"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { type Tool, accentStyles } from "@/lib/tools";

interface ToolCardProps {
  tool: Tool;
  index: number;
}

/**
 * Single glassmorphic bento tile — lifts on hover with accent-colored halo.
 */
export default function ToolCard({ tool, index }: ToolCardProps) {
  const styles = accentStyles[tool.accentColor];
  const Icon = tool.icon;

  const colSpan = tool.colSpan ?? 1;
  const rowSpan = tool.rowSpan ?? 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`
        group relative
        ${colSpan === 2 ? "md:col-span-2" : "md:col-span-1"}
        ${rowSpan === 2 ? "md:row-span-2" : "md:row-span-1"}
      `}
    >
      <Link href={`/tools/${tool.slug}`} className="block h-full">
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className={`
            relative flex h-full flex-col overflow-hidden rounded-2xl
            border border-white/10 bg-white/5 p-6 backdrop-blur-xl
            ring-1 ring-transparent transition-all duration-300
            ${styles.glow} ${styles.ring}
            ${tool.featured ? "min-h-[200px] md:min-h-[240px]" : "min-h-[160px]"}
          `}
        >
          {/* Hover gradient border glow (pseudo-element via inner div) */}
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `linear-gradient(135deg, transparent 40%, var(--glow-color, rgba(255,255,255,0.05)) 100%)`,
            }}
            aria-hidden
          />

          {/* Accent halo behind card */}
          <div
            className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-60"
            style={{
              background: `radial-gradient(ellipse at 30% 20%, ${getGlowColor(tool.accentColor)} 0%, transparent 70%)`,
            }}
            aria-hidden
          />

          {/* Featured badge */}
          {tool.featured && (
            <span className={`mb-3 inline-flex w-fit items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest ${styles.text}`}>
              Flagship
            </span>
          )}

          {/* Icon */}
          <div
            className={`
              mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl
              transition-all duration-300 group-hover:shadow-lg
              ${styles.icon}
              ${tool.featured ? "h-14 w-14" : "h-11 w-11"}
            `}
          >
            <Icon
              className={`transition-all duration-300 group-hover:drop-shadow-[0_0_8px_currentColor] ${
                tool.featured ? "h-7 w-7" : "h-5 w-5"
              }`}
            />
          </div>

          {/* Title & description */}
          <h3
            className={`font-display font-semibold text-white ${
              tool.featured ? "text-xl md:text-2xl" : "text-base md:text-lg"
            }`}
          >
            {tool.title}
          </h3>
          <p
            className={`mt-2 flex-1 leading-relaxed text-white/50 ${
              tool.featured ? "text-sm md:text-base" : "text-sm"
            }`}
          >
            {tool.description}
          </p>

          {/* Arrow hint */}
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-white/30 transition-colors group-hover:text-white/60">
            Open tool
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </motion.div>
      </Link>
    </motion.div>
  );
}

function getGlowColor(color: Tool["accentColor"]): string {
  const map: Record<Tool["accentColor"], string> = {
    indigo: "rgba(129,140,248,0.3)",
    blue: "rgba(96,165,250,0.3)",
    rose: "rgba(251,113,133,0.3)",
    violet: "rgba(167,139,250,0.35)",
    teal: "rgba(45,212,191,0.3)",
    amber: "rgba(251,191,36,0.3)",
    pink: "rgba(244,114,182,0.3)",
    orange: "rgba(251,146,60,0.3)",
  };
  return map[color];
}
