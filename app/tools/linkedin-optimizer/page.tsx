"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Linkedin, Sparkles, Copy, Check } from "lucide-react";
import BackgroundOrbs from "@/components/BackgroundOrbs";
import LinkedInExperienceSection from "@/components/linkedin-optimizer/LinkedInExperienceSection";
import LinkedInSkillsInput from "@/components/linkedin-optimizer/LinkedInSkillsInput";
import OptimizationResults from "@/components/linkedin-optimizer/OptimizationResults";
import ProfileStrengthTips from "@/components/linkedin-optimizer/ProfileStrengthTips";
import SendToExtensionButton from "@/components/linkedin-optimizer/SendToExtensionButton";
import { inputClass, labelClass } from "@/components/resume-builder/SectionCard";
import {
  EMPTY_LINKEDIN_PROFILE,
  createLinkedInExperience,
  LINKEDIN_ABOUT_MAX,
  LINKEDIN_HEADLINE_MAX,
  type LinkedInProfileData,
  type OptimizeLinkedInResponse,
} from "@/types/linkedin";
import {
  useLinkedInAutosave,
  loadLinkedInDraft,
  loadLinkedInResult,
  saveLinkedInResult,
} from "@/lib/linkedinStorage";
import {
  formatFullOptimizedText,
  optimizeLinkedInProfile,
} from "@/lib/linkedinApi";

export default function LinkedInOptimizerPage() {
  const [data, setData] = useState<LinkedInProfileData>(EMPTY_LINKEDIN_PROFILE);
  const [result, setResult] = useState<OptimizeLinkedInResponse | null>(null);
  const [optimizing, setOptimizing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [copiedAll, setCopiedAll] = useState(false);

  useLinkedInAutosave(data);

  useEffect(() => {
    const draft = loadLinkedInDraft();
    if (draft) {
      setData({
        ...draft,
        experience:
          draft.experience.length === 0
            ? [createLinkedInExperience()]
            : draft.experience,
      });
    } else {
      setData({
        ...EMPTY_LINKEDIN_PROFILE,
        experience: [createLinkedInExperience()],
      });
    }
    setResult(loadLinkedInResult());
    setHydrated(true);
  }, []);

  const handleError = (msg: string) => {
    setErrorMsg(msg);
    setTimeout(() => setErrorMsg(null), 5000);
  };

  const handleOptimize = async () => {
    if (!data.targetRole.trim()) {
      handleError("Enter a target job title / role first.");
      return;
    }
    setOptimizing(true);
    setErrorMsg(null);
    try {
      const payload = {
        targetRole: data.targetRole,
        headline: data.headline,
        about: data.about,
        skills: data.skills,
        experience: data.experience.map(({ company, role, bullets }) => ({
          company,
          role,
          bullets: bullets.filter(Boolean),
        })),
      };
      const optimized = await optimizeLinkedInProfile(payload);
      setResult(optimized);
      saveLinkedInResult(optimized);
    } catch (e) {
      handleError(e instanceof Error ? e.message : "Optimization failed");
    } finally {
      setOptimizing(false);
    }
  };

  const copyAll = useCallback(async () => {
    if (!result) return;
    await navigator.clipboard.writeText(formatFullOptimizedText(result));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  }, [result]);

  if (!hydrated) {
    return (
      <main className="relative flex min-h-screen items-center justify-center bg-deck">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-blue border-t-transparent" />
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-deck pb-32">
      <BackgroundOrbs />

      <div className="relative z-10 mx-auto max-w-3xl px-4 py-10">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <div className="mb-8 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-blue/20 text-accent-blue">
            <Linkedin className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-white">
              LinkedIn Optimizer
            </h1>
            <p className="mt-1 text-sm text-white/50">
              Rewrite your headline, About, skills, and experience bullets for
              recruiter search then send to the extension to fill LinkedIn.
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-accent-rose/30 bg-accent-rose/10 px-4 py-3 text-sm text-accent-rose">
            {errorMsg}
          </div>
        )}

        <div className="space-y-6 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <div>
            <label className={labelClass}>Target job title / role</label>
            <input
              className={inputClass}
              value={data.targetRole}
              onChange={(e) =>
                setData({ ...data, targetRole: e.target.value })
              }
              placeholder="Senior Product Manager, Full-Stack Engineer..."
            />
            <p className="mt-1 text-[10px] text-white/30">
              Anchors all AI suggestions toward this goal
            </p>
          </div>

          <div>
            <label className={labelClass}>
              Current Headline{" "}
              <span className="text-white/30">
                ({data.headline.length}/{LINKEDIN_HEADLINE_MAX} max)
              </span>
            </label>
            <input
              className={inputClass}
              value={data.headline}
              maxLength={LINKEDIN_HEADLINE_MAX}
              onChange={(e) => setData({ ...data, headline: e.target.value })}
              placeholder="Software Engineer | React & Node.js | Building scalable products"
            />
          </div>

          <div>
            <label className={labelClass}>
              Current About / Summary{" "}
              <span className="text-white/30">
                ({data.about.length}/{LINKEDIN_ABOUT_MAX} max)
              </span>
            </label>
            <textarea
              className={`${inputClass} min-h-[140px]`}
              value={data.about}
              maxLength={LINKEDIN_ABOUT_MAX}
              onChange={(e) => setData({ ...data, about: e.target.value })}
              placeholder="Tell recruiters about your background, strengths, and what you're looking for..."
            />
          </div>

          <div>
            <h3 className="mb-3 font-display text-sm font-semibold text-white">
              Current Skills
            </h3>
            <LinkedInSkillsInput
              skills={data.skills}
              onChange={(skills) => setData({ ...data, skills })}
            />
          </div>

          <LinkedInExperienceSection
            experience={data.experience}
            onChange={(experience) => setData({ ...data, experience })}
            onAdd={() =>
              setData({
                ...data,
                experience: [...data.experience, createLinkedInExperience()],
              })
            }
          />

          <button
            type="button"
            onClick={handleOptimize}
            disabled={optimizing}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue px-6 py-4 text-sm font-semibold text-white shadow-[0_0_30px_rgba(96,165,250,0.25)] transition-all hover:opacity-95 disabled:opacity-50"
          >
            {optimizing ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Optimizing...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Optimize My Profile with AI
              </>
            )}
          </button>
        </div>

        <AnimatePresence>
          {(optimizing || result) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8"
            >
              {optimizing ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-32 animate-pulse rounded-2xl border border-white/10 bg-white/5"
                    />
                  ))}
                </div>
              ) : result ? (
                <OptimizationResults
                  result={result}
                  original={{
                    headline: data.headline,
                    about: data.about,
                    experience: data.experience.map(
                      ({ company, role, bullets }) => ({
                        company,
                        role,
                        bullets,
                      })
                    ),
                  }}
                />
              ) : null}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10">
          <ProfileStrengthTips />
        </div>
      </div>

      {result && (
        <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-deck/95 px-4 py-4 backdrop-blur-xl">
          <div className="mx-auto flex max-w-3xl gap-3">
            <button
              type="button"
              onClick={copyAll}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              {copiedAll ? (
                <>
                  <Check className="h-4 w-4 text-accent-teal" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" /> Copy All
                </>
              )}
            </button>
            <SendToExtensionButton result={result} />
          </div>
        </div>
      )}
    </main>
  );
}
