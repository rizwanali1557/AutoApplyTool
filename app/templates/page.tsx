"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Sparkles } from "lucide-react";
import BackgroundOrbs from "@/components/BackgroundOrbs";
import {
  templates,
  templateCategories,
  type TemplateItem,
} from "@/lib/templates";

function TemplatePreview({ type }: { type: TemplateItem["preview"] }) {
  if (type === "sidebar") {
    return (
      <div className="flex h-full overflow-hidden rounded-lg bg-white shadow-inner">
        <div className="w-1/3 bg-slate-800" />
        <div className="flex flex-1 flex-col gap-1.5 p-2">
          <div className="h-2 w-[75%] rounded bg-gray-200" />
          <div className="h-1.5 w-full rounded bg-gray-100" />
          <div className="h-1.5 w-[83%] rounded bg-gray-100" />
        </div>
      </div>
    );
  }
  return (
    <div className="h-full overflow-hidden rounded-lg bg-white p-2 shadow-inner">
      <div
        className={`mb-2 h-3 rounded-sm ${
          type === "minimal"
            ? "bg-indigo-500"
            : type === "classic"
              ? "bg-gray-700"
              : "bg-black"
        }`}
      />
      <div className="space-y-1">
        <div className="h-1 w-full rounded bg-gray-200" />
        <div className="h-1 w-[80%] rounded bg-gray-100" />
        <div className="h-1 w-full rounded bg-gray-100" />
        <div className="h-1 w-[60%] rounded bg-gray-100" />
      </div>
    </div>
  );
}

export default function TemplatesPage() {
  const [filter, setFilter] = useState<string>("all");

  const filtered =
    filter === "all"
      ? templates
      : templates.filter((t) => t.category === filter);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <BackgroundOrbs />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center md:mb-16"
        >
          <span className="mb-4 inline-block rounded-full border border-accent-violet/20 bg-accent-violet/10 px-4 py-1.5 text-xs font-semibold text-accent-violet">
            Template Library
          </span>
          <h1 className="font-display text-3xl font-bold text-white md:text-5xl">
            Professional Templates
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/50 md:text-base">
            ATS-optimized resumes, cover letters, and LinkedIn formats — pick a
            template and let AI personalize it for your target role.
          </p>
        </motion.div>

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {templateCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                filter === cat.id
                  ? "bg-accent-violet/20 text-white ring-1 ring-accent-violet/40"
                  : "border border-white/10 bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link
                href={t.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
              >
                <div
                  className={`h-36 bg-gradient-to-br p-4 ${t.accent}`}
                >
                  <div className="h-full">
                    <TemplatePreview type={t.preview} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <FileText className="h-4 w-4 text-accent-violet" />
                    <h3 className="font-display text-sm font-semibold text-white">
                      {t.title}
                    </h3>
                    {t.badge && (
                      <span className="rounded-full bg-accent-teal/10 px-2 py-0.5 text-[10px] font-medium text-accent-teal">
                        {t.badge}
                      </span>
                    )}
                  </div>
                  <p className="flex-1 text-xs leading-relaxed text-white/45">
                    {t.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-accent-violet group-hover:gap-2 transition-all">
                    Use template
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 rounded-2xl border border-accent-violet/20 bg-accent-violet/5 p-8 text-center backdrop-blur-xl md:p-12"
        >
          <Sparkles className="mx-auto mb-4 h-8 w-8 text-accent-violet" />
          <h2 className="font-display text-xl font-bold text-white md:text-2xl">
            Build your resume in minutes
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/45">
            Pick any template, fill your details, and polish with AI — all in
            one workspace.
          </p>
          <Link
            href="/tools/resume-builder"
            className="cta-glow mt-6 inline-flex items-center gap-2 rounded-xl px-8 py-3.5 font-display text-sm font-semibold text-white"
          >
            Open Resume Builder
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
