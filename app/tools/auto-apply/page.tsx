"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  Chrome,
  Download,
  ExternalLink,
  Shield,
  Briefcase,
  Linkedin,
} from "lucide-react";
import BackgroundOrbs from "@/components/BackgroundOrbs";
import { isExtensionInstalled } from "@/lib/extensionBridge";
import {
  CHROME_STORE_URL,
  EXTENSION_DOWNLOAD_PATH,
  EXTENSION_NAME,
  EXTENSION_VERSION,
  INSTALL_STEPS,
  SAFETY_FEATURES,
  SUPPORTED_SITES,
} from "@/lib/extensionConfig";

export default function AutoApplyPage() {
  const [installed, setInstalled] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setInstalled(isExtensionInstalled());
    setHydrated(true);
  }, []);

  const primaryHref = CHROME_STORE_URL || EXTENSION_DOWNLOAD_PATH;
  const primaryLabel = CHROME_STORE_URL
    ? "Add to Chrome"
  : "Download Extension";
  const primaryExternal = Boolean(CHROME_STORE_URL);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <BackgroundOrbs />
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-16">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-accent-violet/30 bg-accent-violet/15 shadow-[0_0_60px_rgba(167,139,250,0.25)]">
            <Bot className="h-10 w-10 text-accent-violet" />
          </div>
          <h1 className="font-display text-3xl font-bold text-white md:text-4xl">
            AI Auto Apply
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm text-white/50 md:text-base">
            Chrome extension — score jobs on LinkedIn, Wellfound & Glassdoor,
            auto-fill applications, and submit only when you confirm.
          </p>
          <p className="mt-2 text-xs text-white/30">
            v{EXTENSION_VERSION} · Companion to CareerShield AI
          </p>
        </motion.div>

        {hydrated && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`mx-auto mt-8 max-w-md rounded-2xl border p-4 ${
              installed
                ? "border-accent-teal/30 bg-accent-teal/10"
                : "border-white/10 bg-white/[0.03]"
            }`}
          >
            <div className="flex items-center gap-3">
              {installed ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-accent-teal" />
              ) : (
                <Chrome className="h-5 w-5 shrink-0 text-white/40" />
              )}
              <div className="text-left">
                <p className="text-sm font-semibold text-white">
                  {installed
                    ? "Extension detected"
                    : "Extension not detected yet"}
                </p>
                <p className="text-xs text-white/45">
                  {installed
                    ? "You're connected — open Job Tracker for live sync."
                    : "Install below, then refresh this page."}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href={primaryHref}
            {...(primaryExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : { download: true })}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-violet to-cyan-400 px-8 py-4 text-sm font-semibold text-white shadow-[0_0_30px_rgba(167,139,250,0.3)] transition-opacity hover:opacity-95 sm:w-auto"
          >
            {CHROME_STORE_URL ? (
              <Chrome className="h-4 w-4" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            {primaryLabel}
          </a>
          {!CHROME_STORE_URL && (
            <a
              href="https://www.google.com/chrome/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-medium text-white/70 transition-colors hover:text-white sm:w-auto"
            >
              <ExternalLink className="h-4 w-4" />
              Get Chrome
            </a>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl md:p-8"
        >
          <h2 className="font-display text-lg font-semibold text-white">
            Install in 4 steps
          </h2>
          <ol className="mt-6 space-y-5">
            {INSTALL_STEPS.map((s) => (
              <li key={s.step} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent-violet/40 bg-accent-violet/15 text-sm font-bold text-accent-violet">
                  {s.step}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{s.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/45">
                    {s.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/40">
            <strong className="text-white/60">Chrome shortcut:</strong> paste{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-accent-violet">
              chrome://extensions
            </code>{" "}
            in your address bar → Developer mode ON → Load unpacked.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <h3 className="mb-4 font-display text-sm font-semibold text-white">
              Supported job sites
            </h3>
            <div className="space-y-3">
              {SUPPORTED_SITES.map((site) => (
                <div
                  key={site.name}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3"
                >
                  <span className="text-sm font-medium text-white">
                    {site.name}
                  </span>
                  <span className="text-xs text-white/40">{site.detail}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <h3 className="mb-4 flex items-center gap-2 font-display text-sm font-semibold text-white">
              <Shield className="h-4 w-4 text-accent-teal" />
              Built-in safety
            </h3>
            <ul className="space-y-2">
              {SAFETY_FEATURES.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-xs leading-relaxed text-white/50"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-teal" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          <Link
            href="/tools/job-tracker"
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all hover:border-accent-amber/30 hover:bg-white/[0.06]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-amber/15 text-accent-amber">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Job Tracker</p>
              <p className="text-xs text-white/40">
                Live sync applications from the extension
              </p>
            </div>
          </Link>
          <Link
            href="/tools/linkedin-optimizer"
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all hover:border-accent-blue/30 hover:bg-white/[0.06]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-blue/15 text-accent-blue">
              <Linkedin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                LinkedIn Optimizer
              </p>
              <p className="text-xs text-white/40">
                Send optimized profile to the extension
              </p>
            </div>
          </Link>
        </motion.div>

        <p className="mt-10 text-center text-xs text-white/30">
          {EXTENSION_NAME} runs locally in your browser. Profile and resume data
          stay on your device unless you enable web app sync.
        </p>
      </div>
    </main>
  );
}
