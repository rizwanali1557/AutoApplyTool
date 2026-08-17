"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Clock,
  FileCheck,
  MessageSquare,
  Search,
} from "lucide-react";
import BackgroundOrbs from "@/components/BackgroundOrbs";
import { resources, resourceCategories } from "@/lib/resources";

const categoryIcons = {
  guides: BookOpen,
  checklists: FileCheck,
  interviews: MessageSquare,
  "job-search": Search,
};

export default function ResourcesPage() {
  const [filter, setFilter] = useState<string>("all");

  const filtered =
    filter === "all"
      ? resources
      : resources.filter((r) => r.category === filter);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <BackgroundOrbs />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center md:mb-16"
        >
          <span className="mb-4 inline-block rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-400">
            Career Resources
          </span>
          <h1 className="font-display text-3xl font-bold text-white md:text-5xl">
            Learn & Level Up
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/50 md:text-base">
            Guides, checklists, and playbooks to help you land interviews,
            negotiate offers, and stay layoff-proof.
          </p>
        </motion.div>

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {resourceCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                filter === cat.id
                  ? "bg-cyan-400/15 text-white ring-1 ring-cyan-400/30"
                  : "border border-white/10 bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r, i) => {
            const Icon = categoryIcons[r.category];
            const isClickable =
              r.badge !== "Coming soon" &&
              r.href &&
              r.href !== "#";

            const cardClass = `group flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all ${
              isClickable
                ? "cursor-pointer hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]"
                : "opacity-70"
            }`;

            const cardInner = (
              <>
                <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-violet/15 text-accent-violet">
                      <Icon className="h-5 w-5" />
                    </div>
                    {r.badge && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          r.badge === "Coming soon"
                            ? "bg-white/10 text-white/40"
                            : r.badge === "Popular"
                              ? "bg-accent-amber/15 text-accent-amber"
                              : "bg-accent-teal/15 text-accent-teal"
                        }`}
                      >
                        {r.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-base font-semibold text-white">
                    {r.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/45">
                    {r.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs text-white/30">
                      <Clock className="h-3 w-3" />
                      {r.readTime}
                    </span>
                    {isClickable && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-accent-violet opacity-0 transition-opacity group-hover:opacity-100">
                        {r.href?.startsWith("/tools") ? "Open tool" : "Read"}
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    )}
                  </div>
              </>
            );

            return (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                {isClickable ? (
                  <Link href={r.href!} className={cardClass}>
                    {cardInner}
                  </Link>
                ) : (
                  <div className={cardClass}>{cardInner}</div>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-white/40">
            More resources added weekly.{" "}
            <Link
              href="/get-started"
              className="font-medium text-accent-violet hover:underline"
            >
              Get started free
            </Link>{" "}
            to unlock the full toolkit.
          </p>
        </motion.div>
      </div>
    </main>
  );
}
