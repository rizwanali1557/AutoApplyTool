"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Loader2,
  User,
  FileText,
  Briefcase,
  GraduationCap,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { ResumeData } from "@/types/resume";
import {
  createEducation,
  createExperience,
  createProject,
} from "@/types/resume";
import PersonalInfoSection from "./PersonalInfoSection";
import SummarySection from "./SummarySection";
import ExperienceSection from "./ExperienceSection";
import EducationSection from "./EducationSection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";

const STEPS = [
  { id: 1, label: "Personal", icon: User },
  { id: 2, label: "Summary", icon: FileText },
  { id: 3, label: "Experience", icon: Briefcase },
  { id: 4, label: "Education", icon: GraduationCap },
  { id: 5, label: "Finish", icon: CheckCircle },
];

interface ResumeFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
  errors: Record<string, string>;
  onPolishSummary: () => void;
  onPolishExperience: (id: string) => void;
  onSuggestSkills: () => void;
  onPolishFull: () => void;
  polishingSummary: boolean;
  polishingExperienceId: string | null;
  suggestingSkills: boolean;
  polishingFull: boolean;
}

export default function ResumeForm({
  data,
  onChange,
  errors,
  onPolishSummary,
  onPolishExperience,
  onSuggestSkills,
  onPolishFull,
  polishingSummary,
  polishingExperienceId,
  suggestingSkills,
  polishingFull,
}: ResumeFormProps) {
  const [step, setStep] = useState(1);
  const set = (patch: Partial<ResumeData>) => onChange({ ...data, ...patch });

  return (
    <div className="flex h-full flex-col">
      {/* Step indicator */}
      <div className="relative mb-6">
        <div className="pointer-events-none absolute left-[8%] right-[8%] top-[18px] hidden h-px bg-white/10 sm:block" />
        <div className="relative flex items-start justify-between gap-1">
          {STEPS.map((s) => {
            const Icon = s.icon;
            const active = step === s.id;
            const done = step > s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className="group relative z-10 flex flex-1 flex-col items-center gap-1.5"
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full border bg-deck transition-all ${
                    active
                      ? "border-accent-violet bg-accent-violet/20 text-white shadow-[0_0_16px_rgba(167,139,250,0.3)]"
                      : done
                        ? "border-accent-teal/40 bg-accent-teal/10 text-accent-teal"
                        : "border-white/10 bg-white/5 text-white/30 group-hover:border-white/20"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span
                  className={`hidden text-[10px] font-medium sm:block ${
                    active ? "text-white" : "text-white/40"
                  }`}
                >
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 overflow-y-auto pr-1 custom-scroll">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
          >
            {step === 1 && (
              <PersonalInfoSection
                data={data.personalInfo}
                onChange={(personalInfo) => set({ personalInfo })}
                errors={errors}
                embedded
              />
            )}
            {step === 2 && (
              <SummarySection
                summary={data.summary}
                onChange={(summary) => set({ summary })}
                onPolish={onPolishSummary}
                polishing={polishingSummary}
                embedded
              />
            )}
            {step === 3 && (
              <ExperienceSection
                experience={data.experience}
                onChange={(experience) => set({ experience })}
                onAdd={() =>
                  set({ experience: [...data.experience, createExperience()] })
                }
                onPolishEntry={onPolishExperience}
                polishingId={polishingExperienceId}
                embedded
              />
            )}
            {step === 4 && (
              <div className="space-y-6">
                <EducationSection
                  education={data.education}
                  onChange={(education) => set({ education })}
                  onAdd={() =>
                    set({ education: [...data.education, createEducation()] })
                  }
                  embedded
                />
                <SkillsSection
                  skills={data.skills}
                  onChange={(skills) => set({ skills })}
                  onSuggest={onSuggestSkills}
                  suggesting={suggestingSkills}
                  embedded
                />
              </div>
            )}
            {step === 5 && (
              <div className="space-y-6">
                <ProjectsSection
                  projects={data.projects}
                  onChange={(projects) => set({ projects })}
                  onAdd={() =>
                    set({ projects: [...data.projects, createProject()] })
                  }
                  embedded
                />
                <div className="rounded-2xl border border-accent-violet/20 bg-accent-violet/5 p-6 text-center">
                  <Sparkles className="mx-auto mb-3 h-8 w-8 text-accent-violet" />
                  <h3 className="font-display text-base font-semibold text-white">
                    Ready to polish?
                  </h3>
                  <p className="mt-2 text-xs text-white/45">
                    AI will strengthen your summary, bullets, and suggest skills
                    — all in one click.
                  </p>
                  <button
                    type="button"
                    onClick={onPolishFull}
                    disabled={polishingFull}
                    className="cta-glow mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-4 font-display text-sm font-semibold text-white disabled:opacity-60"
                  >
                    {polishingFull ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Polishing entire resume...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-5 w-5" />
                        Polish Entire Resume with AI
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          disabled={step === 1}
          className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm text-white/50 transition-colors hover:text-white disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
        <span className="text-xs text-white/30">
          Step {step} of {STEPS.length}
        </span>
        <button
          type="button"
          onClick={() => setStep((s) => Math.min(STEPS.length, s + 1))}
          disabled={step === STEPS.length}
          className="flex items-center gap-1 rounded-lg bg-accent-violet/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-violet/30 disabled:opacity-30"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
