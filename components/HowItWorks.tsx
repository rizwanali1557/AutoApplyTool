"use client";

import { motion } from "framer-motion";
import {
  UserCircle,
  Sparkles,
  Bot,
  LayoutDashboard,
  Trophy,
  type LucideIcon,
} from "lucide-react";

interface Step {
  number: number;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  glow: string;
}

const steps: Step[] = [
  {
    number: 1,
    title: "Create Your Profile",
    description:
      "Add your experience, skills, and career goals in one guided flow.",
    icon: UserCircle,
    accent: "text-accent-violet",
    glow: "shadow-[0_0_28px_rgba(167,139,250,0.35)]",
  },
  {
    number: 2,
    title: "Build & Optimize",
    description:
      "Generate resumes and optimize LinkedIn with AI suggestions.",
    icon: Sparkles,
    accent: "text-cyan-400",
    glow: "shadow-[0_0_28px_rgba(34,211,238,0.3)]",
  },
  {
    number: 3,
    title: "Apply Smarter",
    description:
      "Use AI cover letters and auto-apply to roles that match you.",
    icon: Bot,
    accent: "text-accent-indigo",
    glow: "shadow-[0_0_28px_rgba(129,140,248,0.35)]",
  },
  {
    number: 4,
    title: "Track Progress",
    description:
      "Monitor applications and interviews from your dashboard.",
    icon: LayoutDashboard,
    accent: "text-accent-teal",
    glow: "shadow-[0_0_28px_rgba(45,212,191,0.3)]",
  },
  {
    number: 5,
    title: "Land the Role",
    description:
      "Interview with confidence using prep tools and insights.",
    icon: Trophy,
    accent: "text-accent-amber",
    glow: "shadow-[0_0_28px_rgba(251,191,36,0.3)]",
  },
];

/** Shared step icon node — icon + number badge */
function StepIcon({
  step,
  size = "lg",
  animate = false,
  delay = 0,
}: {
  step: Step;
  size?: "sm" | "lg";
  animate?: boolean;
  delay?: number;
}) {
  const Icon = step.icon;
  const isLg = size === "lg";

  const circle = (
    <div
      className={`relative flex items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl ${step.glow} ${
        isLg ? "h-[72px] w-[72px]" : "h-14 w-14"
      }`}
    >
      <Icon
        className={`${step.accent} ${isLg ? "h-7 w-7" : "h-6 w-6"}`}
        strokeWidth={1.75}
      />
      {/* Number badge */}
      <span
        className={`absolute flex items-center justify-center rounded-full bg-gradient-to-br from-accent-violet to-accent-indigo font-display font-bold text-white ring-2 ring-deck ${
          isLg
            ? "-right-1 -top-1 h-6 w-6 text-[11px]"
            : "-right-0.5 -top-0.5 h-5 w-5 text-[10px]"
        }`}
      >
        {step.number}
      </span>
    </div>
  );

  if (!animate) return circle;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, type: "spring", stiffness: 260, damping: 20 }}
      className="relative"
    >
      {circle}
      <motion.div
        className={`absolute inset-0 rounded-full border border-accent-violet/30 ${step.glow}`}
        animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, delay: delay * 2 }}
      />
    </motion.div>
  );
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 text-center md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 inline-block rounded-full border border-accent-violet/20 bg-accent-violet/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-accent-violet"
          >
            Simple Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl font-bold text-white md:text-4xl lg:text-5xl"
          >
            How CareerShield AI Works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-4 max-w-xl text-sm text-white/45 md:text-base"
          >
            Five steps from profile to offer — your complete career defense
            pipeline.
          </motion.p>
        </div>

        {/* Desktop timeline */}
        <div className="relative hidden lg:block">
          <div className="absolute left-[8%] right-[8%] top-9 h-px">
            <div className="h-full bg-white/8" />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-accent-violet/10 via-accent-violet/50 to-accent-amber/20"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: "easeOut" }}
              style={{ originX: 0 }}
            />
          </div>

          <div className="grid grid-cols-5 gap-5">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex flex-col items-center"
              >
                <StepIcon step={step} size="lg" animate delay={i * 0.1} />

                <motion.div
                  whileHover={{ y: -4 }}
                  className="mt-8 w-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center backdrop-blur-xl transition-all duration-300 group-hover:border-white/15 group-hover:bg-white/[0.07] group-hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
                >
                  <h3 className="font-display text-sm font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/45">
                    {step.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tablet grid */}
        <div className="hidden gap-5 sm:grid sm:grid-cols-2 lg:hidden">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group flex gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition-all hover:border-white/15 hover:bg-white/[0.07]"
            >
              <StepIcon step={step} size="sm" />
              <div className="flex-1">
                <h3 className="font-display text-base font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/45">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile vertical timeline */}
        <div className="flex flex-col gap-0 sm:hidden">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative flex gap-4 pb-6 last:pb-0"
            >
              {i < steps.length - 1 && (
                <div className="absolute left-7 top-16 h-[calc(100%-2.5rem)] w-px bg-gradient-to-b from-accent-violet/40 via-white/10 to-transparent" />
              )}

              <StepIcon step={step} size="sm" />
              <div className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl">
                <h3 className="font-display text-sm font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/45">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
