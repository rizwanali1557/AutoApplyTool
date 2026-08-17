"use client";

import { FileInput, Sparkles, TrendingUp } from "lucide-react";
import { inputClass, labelClass } from "@/components/resume-builder/SectionCard";
import LinkedInSkillsInput from "@/components/linkedin-optimizer/LinkedInSkillsInput";
import { loadResumeDraft } from "@/lib/useAutosave";
import { resumeDataToText } from "@/lib/resumeToText";
import type { ResumeData } from "@/types/resume";
import type { SkillsBoostInput, ExperienceLevel, LearningBudget } from "@/types/skills-boost";
import { EXPERIENCE_LABELS } from "@/types/skills-boost";

interface Props {
  data: SkillsBoostInput;
  onChange: (data: SkillsBoostInput) => void;
  onGenerate: () => void;
  generating: boolean;
}

const selectClass = `${inputClass} cursor-pointer appearance-none`;

export default function SkillsBoostForm({
  data,
  onChange,
  onGenerate,
  generating,
}: Props) {
  const patch = (p: Partial<SkillsBoostInput>) => onChange({ ...data, ...p });

  const importFromBuilder = () => {
    const draft = loadResumeDraft<ResumeData>();
    if (!draft) return;
    patch({
      background: resumeDataToText(draft),
      targetRole: draft.personalInfo.jobTitle || data.targetRole,
      currentSkills: draft.skills.length ? draft.skills : data.currentSkills,
    });
  };

  const canGenerate =
    data.targetRole.trim().length > 0 &&
    (data.currentSkills.length >= 2 || data.background.trim().length >= 60);

  return (
    <div className="custom-scroll flex flex-1 flex-col overflow-y-auto pr-1">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-white">
          Your profile
        </h2>
        <button
          type="button"
          onClick={importFromBuilder}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/50 hover:border-accent-orange/30 hover:text-white"
        >
          <FileInput className="h-3.5 w-3.5" />
          Import from builder
        </button>
      </div>

      <div className="mb-5 rounded-xl border border-accent-orange/20 bg-gradient-to-br from-accent-orange/10 to-transparent p-4">
        <div className="flex items-start gap-3">
          <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-accent-orange" />
          <p className="text-xs leading-relaxed text-white/55">
            We map your skills against real hiring signals for your target role
            and build a phased 90-day plan — prioritized by impact, not generic
            course lists.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Target role *</label>
            <input
              className={inputClass}
              value={data.targetRole}
              onChange={(e) => patch({ targetRole: e.target.value })}
              placeholder="Senior Product Manager, DevOps Engineer..."
            />
          </div>
          <div>
            <label className={labelClass}>Industry (optional)</label>
            <input
              className={inputClass}
              value={data.targetIndustry}
              onChange={(e) => patch({ targetIndustry: e.target.value })}
              placeholder="FinTech, Healthcare, SaaS..."
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Experience level</label>
          <select
            className={selectClass}
            value={data.experienceLevel}
            onChange={(e) =>
              patch({ experienceLevel: e.target.value as ExperienceLevel })
            }
          >
            {(
              Object.entries(EXPERIENCE_LABELS) as [ExperienceLevel, string][]
            ).map(([value, label]) => (
              <option key={value} value={value} className="bg-deck-surface">
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>Current skills *</label>
          <LinkedInSkillsInput
            skills={data.currentSkills}
            onChange={(currentSkills) => patch({ currentSkills })}
          />
        </div>

        <div>
          <label className={labelClass}>
            Background / resume summary (optional)
          </label>
          <textarea
            className={`${inputClass} min-h-[120px] text-xs leading-relaxed`}
            value={data.background}
            onChange={(e) => patch({ background: e.target.value })}
            placeholder="Paste a resume summary or career background for deeper gap analysis..."
          />
        </div>

        <div>
          <label className={labelClass}>
            Target job description (optional — sharpens gaps)
          </label>
          <textarea
            className={`${inputClass} min-h-[90px] text-xs`}
            value={data.jobDescription}
            onChange={(e) => patch({ jobDescription: e.target.value })}
            placeholder="Paste a job posting you're targeting..."
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>
              Study time — {data.hoursPerWeek} hrs/week
            </label>
            <input
              type="range"
              min={2}
              max={20}
              step={1}
              value={data.hoursPerWeek}
              onChange={(e) =>
                patch({ hoursPerWeek: Number(e.target.value) })
              }
              className="mt-2 w-full accent-accent-orange"
            />
            <div className="mt-1 flex justify-between text-[10px] text-white/30">
              <span>2 hrs</span>
              <span>20 hrs</span>
            </div>
          </div>
          <div>
            <label className={labelClass}>Learning budget</label>
            <select
              className={selectClass}
              value={data.budget}
              onChange={(e) =>
                patch({ budget: e.target.value as LearningBudget })
              }
            >
              <option value="free" className="bg-deck-surface">
                Free resources only
              </option>
              <option value="mixed" className="bg-deck-surface">
                Mix of free & paid
              </option>
              <option value="paid" className="bg-deck-surface">
                Paid courses & certs OK
              </option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 shrink-0 border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={onGenerate}
          disabled={generating || !canGenerate}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-orange to-accent-amber px-6 py-4 text-sm font-semibold text-white shadow-[0_0_30px_rgba(251,146,60,0.25)] transition-all hover:opacity-95 disabled:opacity-50"
        >
          {generating ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Building your upskilling plan...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Generate Skills Roadmap
            </>
          )}
        </button>
      </div>
    </div>
  );
}
