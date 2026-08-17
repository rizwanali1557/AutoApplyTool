"use client";

import { tools } from "@/lib/tools";
import ToolCard from "./ToolCard";

/**
 * Asymmetric bento grid of career tools — flagship tiles are larger.
 */
export default function ToolsBentoGrid() {
  return (
    <section id="tools" className="relative px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-12 text-center md:mb-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent-violet">
            Command Center
          </p>
          <h2 className="font-display text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            Your Career Toolkit
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/50 md:text-base">
            Eight AI-powered tools in one control deck. Pick a module to
            strengthen every layer of your career defense.
          </p>
        </div>

        {/* Bento grid — 4 columns on desktop, single column on mobile */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[minmax(160px,auto)] md:gap-5">
          {tools.map((tool, index) => (
            <ToolCard key={tool.slug} tool={tool} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
