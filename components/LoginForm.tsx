"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Shield,
  ArrowRight,
  Loader2,
  Eye,
  EyeOff,
} from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/25 outline-none transition-all focus:border-accent-violet/50 focus:shadow-[0_0_20px_rgba(167,139,250,0.12)] focus:ring-1 focus:ring-accent-violet/30";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const canSubmit = email.includes("@") && password.length >= 6;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setLoading(true);

    // UI-only — no real auth yet
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    router.push("/");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md"
    >
      {/* Header */}
      <div className="mb-8 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
          className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-accent-violet shadow-[0_0_30px_rgba(167,139,250,0.35)]"
        >
          <Shield className="h-7 w-7 text-white" />
        </motion.div>
        <h1 className="font-display text-2xl font-bold text-white md:text-3xl">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-white/50">
          Sign in to your career command center
        </p>
      </div>

      {/* Form card */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/50">
              Email address
            </label>
            <div className="group relative">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30 transition-colors group-focus-within:text-accent-violet" />
              <input
                type="email"
                className={inputClass}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-medium text-white/50">
                Password
              </label>
              <button
                type="button"
                className="text-xs text-accent-violet hover:text-accent-violet/80"
              >
                Forgot password?
              </button>
            </div>
            <div className="group relative">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30 transition-colors group-focus-within:text-accent-violet" />
              <input
                type={showPass ? "text" : "password"}
                className={`${inputClass} pr-11`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 6 characters"
                autoComplete="current-password"
                required
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
                aria-label={showPass ? "Hide password" : "Show password"}
              >
                {showPass ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 rounded border-white/20 bg-white/5 accent-accent-violet"
            />
            <span className="text-xs text-white/50">Remember me for 30 days</span>
          </label>

          <motion.button
            type="submit"
            disabled={!canSubmit || loading}
            whileHover={canSubmit && !loading ? { scale: 1.02 } : {}}
            whileTap={canSubmit && !loading ? { scale: 0.98 } : {}}
            className={`flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-display text-sm font-semibold transition-all ${
              canSubmit && !loading
                ? "cta-glow text-white"
                : "cursor-not-allowed bg-white/5 text-white/30"
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                Sign In
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </motion.button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-white/30">or</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <p className="text-center text-sm text-white/40">
          Don&apos;t have an account?{" "}
          <Link
            href="/get-started"
            className="font-medium text-accent-violet transition-colors hover:text-accent-violet/80"
          >
            Create free account
          </Link>
        </p>
      </div>
    </motion.div>
  );
}
