"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Briefcase,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
} from "lucide-react";
import ShieldLoader from "./ShieldLoader";

const STEPS = [
  { id: 1, title: "Your identity", subtitle: "Tell us who you are" },
  { id: 2, title: "Secure access", subtitle: "Create your credentials" },
  { id: 3, title: "Career target", subtitle: "Where are you headed?" },
];

const ROLES = [
  "Software Engineer",
  "Product Manager",
  "Data Scientist",
  "Designer",
  "Marketing",
  "Other",
];

export default function SignupForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phaseIndex, setPhaseIndex] = useState(0);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
  });

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const canProceed = () => {
    if (step === 1) return form.name.trim() && form.email.includes("@");
    if (step === 2)
      return form.password.length >= 6 && form.password === form.confirmPassword;
    if (step === 3) return form.role.length > 0;
    return false;
  };

  const runBootSequence = useCallback(() => {
    setLoading(true);
    setProgress(0);
    setPhaseIndex(0);

    const duration = 4200;
    const interval = 40;
    const steps = duration / interval;
    let current = 0;

    const timer = setInterval(() => {
      current++;
      const pct = Math.min((current / steps) * 100, 100);
      setProgress(pct);
      setPhaseIndex(Math.floor((pct / 100) * 5));

      if (current >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setLoading(false);
          setSuccess(true);
        }, 400);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((s) => s + 1);
      return;
    }
    runBootSequence();
  };

  const inputVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.4 },
    }),
  };

  return (
    <>
      <AnimatePresence>
        {loading && (
          <ShieldLoader progress={progress} phaseIndex={phaseIndex} />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
              className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-accent-teal/30 bg-accent-teal/10"
            >
              <Check className="h-10 w-10 text-accent-teal" />
            </motion.div>
            <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
              Shield Activated
            </h2>
            <p className="mt-3 text-sm text-white/50 md:text-base">
              Welcome aboard, {form.name.split(" ")[0]}. Your career command
              center is ready.
            </p>
            <Link
              href="/"
              className="cta-glow mt-8 inline-flex items-center gap-2 rounded-xl px-8 py-3.5 font-display text-sm font-semibold text-white transition-transform hover:scale-105"
            >
              Enter Command Center
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md"
          >
            {/* Header */}
            <div className="mb-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
                className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-accent-violet shadow-[0_0_30px_rgba(167,139,250,0.4)]"
              >
                <Sparkles className="h-7 w-7 text-white" />
              </motion.div>
              <h1 className="font-display text-2xl font-bold text-white md:text-3xl">
                Create your shield
              </h1>
              <p className="mt-2 text-sm text-white/50">
                Join thousands building layoff-proof careers
              </p>
            </div>

            {/* Step indicator */}
            <div className="mb-8 flex items-center justify-center gap-2">
              {STEPS.map((s, i) => (
                <div key={s.id} className="flex items-center gap-2">
                  <motion.div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      step > s.id
                        ? "bg-accent-teal/20 text-accent-teal"
                        : step === s.id
                          ? "bg-accent-violet/30 text-white ring-2 ring-accent-violet/50"
                          : "bg-white/5 text-white/30"
                    }`}
                    animate={step === s.id ? { scale: [1, 1.08, 1] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    {step > s.id ? <Check className="h-4 w-4" /> : s.id}
                  </motion.div>
                  {i < STEPS.length - 1 && (
                    <div
                      className={`h-px w-8 transition-colors md:w-12 ${
                        step > s.id ? "bg-accent-violet/50" : "bg-white/10"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Glass form card */}
            <motion.div
              layout
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <div className="mb-6">
                    <h2 className="font-display text-lg font-semibold text-white">
                      {STEPS[step - 1].title}
                    </h2>
                    <p className="text-xs text-white/40">
                      {STEPS[step - 1].subtitle}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {step === 1 && (
                      <>
                        <motion.div custom={0} variants={inputVariants} initial="hidden" animate="visible">
                          <label className="mb-1.5 block text-xs font-medium text-white/50">
                            Full name
                          </label>
                          <div className="group relative">
                            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30 transition-colors group-focus-within:text-accent-violet" />
                            <input
                              type="text"
                              value={form.name}
                              onChange={(e) => update("name", e.target.value)}
                              placeholder="Alex Johnson"
                              className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/25 outline-none transition-all focus:border-accent-violet/50 focus:shadow-[0_0_20px_rgba(167,139,250,0.15)] focus:ring-1 focus:ring-accent-violet/30"
                              required
                            />
                          </div>
                        </motion.div>
                        <motion.div custom={1} variants={inputVariants} initial="hidden" animate="visible">
                          <label className="mb-1.5 block text-xs font-medium text-white/50">
                            Email address
                          </label>
                          <div className="group relative">
                            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30 transition-colors group-focus-within:text-accent-violet" />
                            <input
                              type="email"
                              value={form.email}
                              onChange={(e) => update("email", e.target.value)}
                              placeholder="you@company.com"
                              className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/25 outline-none transition-all focus:border-accent-violet/50 focus:shadow-[0_0_20px_rgba(167,139,250,0.15)] focus:ring-1 focus:ring-accent-violet/30"
                              required
                            />
                          </div>
                        </motion.div>
                      </>
                    )}

                    {step === 2 && (
                      <>
                        <motion.div custom={0} variants={inputVariants} initial="hidden" animate="visible">
                          <label className="mb-1.5 block text-xs font-medium text-white/50">
                            Password
                          </label>
                          <div className="group relative">
                            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30 transition-colors group-focus-within:text-accent-violet" />
                            <input
                              type="password"
                              value={form.password}
                              onChange={(e) => update("password", e.target.value)}
                              placeholder="Min. 6 characters"
                              className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/25 outline-none transition-all focus:border-accent-violet/50 focus:shadow-[0_0_20px_rgba(167,139,250,0.15)] focus:ring-1 focus:ring-accent-violet/30"
                              required
                              minLength={6}
                            />
                          </div>
                        </motion.div>
                        <motion.div custom={1} variants={inputVariants} initial="hidden" animate="visible">
                          <label className="mb-1.5 block text-xs font-medium text-white/50">
                            Confirm password
                          </label>
                          <div className="group relative">
                            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30 transition-colors group-focus-within:text-accent-violet" />
                            <input
                              type="password"
                              value={form.confirmPassword}
                              onChange={(e) => update("confirmPassword", e.target.value)}
                              placeholder="Repeat password"
                              className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/25 outline-none transition-all focus:border-accent-violet/50 focus:shadow-[0_0_20px_rgba(167,139,250,0.15)] focus:ring-1 focus:ring-accent-violet/30"
                              required
                            />
                          </div>
                          {form.confirmPassword &&
                            form.password !== form.confirmPassword && (
                              <p className="mt-1.5 text-xs text-accent-rose">
                                Passwords do not match
                              </p>
                            )}
                        </motion.div>
                      </>
                    )}

                    {step === 3 && (
                      <motion.div custom={0} variants={inputVariants} initial="hidden" animate="visible">
                        <label className="mb-1.5 block text-xs font-medium text-white/50">
                          Target role
                        </label>
                        <div className="group relative">
                          <Briefcase className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30 transition-colors group-focus-within:text-accent-violet" />
                          <select
                            value={form.role}
                            onChange={(e) => update("role", e.target.value)}
                            className="w-full appearance-none rounded-xl border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-sm text-white outline-none transition-all focus:border-accent-violet/50 focus:shadow-[0_0_20px_rgba(167,139,250,0.15)] focus:ring-1 focus:ring-accent-violet/30"
                            required
                          >
                            <option value="" className="bg-deck">
                              Select your target role
                            </option>
                            {ROLES.map((role) => (
                              <option key={role} value={role} className="bg-deck">
                                {role}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-2">
                          {ROLES.slice(0, 4).map((role) => (
                            <button
                              key={role}
                              type="button"
                              onClick={() => update("role", role)}
                              className={`rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                                form.role === role
                                  ? "border-accent-violet/50 bg-accent-violet/10 text-white"
                                  : "border-white/10 bg-white/5 text-white/50 hover:border-white/20"
                              }`}
                            >
                              {role}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-3 pt-2">
                      {step > 1 && (
                        <button
                          type="button"
                          onClick={() => setStep((s) => s - 1)}
                          className="flex items-center gap-1.5 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-white/60 transition-all hover:border-white/20 hover:text-white"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          Back
                        </button>
                      )}
                      <motion.button
                        type="submit"
                        disabled={!canProceed()}
                        whileHover={canProceed() ? { scale: 1.02 } : {}}
                        whileTap={canProceed() ? { scale: 0.98 } : {}}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 font-display text-sm font-semibold transition-all ${
                          canProceed()
                            ? "cta-glow text-white"
                            : "cursor-not-allowed bg-white/5 text-white/30"
                        }`}
                      >
                        {step === 3 ? "Activate Shield" : "Continue"}
                        <ArrowRight className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Login link */}
            <p className="mt-6 text-center text-sm text-white/40">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-accent-violet transition-colors hover:text-accent-violet/80"
              >
                Log in
              </Link>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
