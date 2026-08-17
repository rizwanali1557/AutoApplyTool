"use client";

import { FileInput, Sparkles } from "lucide-react";
import { inputClass, labelClass } from "@/components/resume-builder/SectionCard";
import { loadResumeDraft } from "@/lib/useAutosave";
import { resumeDataToText } from "@/lib/resumeToText";
import type { ResumeData } from "@/types/resume";
import type { ResumeAnalyzerInput } from "@/types/resume-analyzer";

interface Props {
  data: ResumeAnalyzerInput;
  onChange: (data: ResumeAnalyzerInput) => void;
  onAnalyze: () => void;
  analyzing: boolean;
}

export default function ResumeAnalyzerForm({
  data,
  onChange,
  onAnalyze,
  analyzing,
}: Props) {
  const patch = (p: Partial<ResumeAnalyzerInput>) =>
    onChange({ ...data, ...p });

  const importFromBuilder = () => {
    const draft = loadResumeDraft<ResumeData>();
    if (!draft) return;
    patch({
      resumeText: resumeDataToText(draft),
      targetRole: draft.personalInfo.jobTitle || data.targetRole,
    });
  };

  return (
    <div className="custom-scroll flex flex-1 flex-col overflow-y-auto pr-1">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-white">
          Resume input
        </h2>
        <button
          type="button"
          onClick={importFromBuilder}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/50 hover:border-accent-pink/30 hover:text-white"
        >
          <FileInput className="h-3.5 w-3.5" />
          Import from builder
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className={labelClass}>Target role (optional)</label>
          <input
            className={inputClass}
            value={data.targetRole}
            onChange={(e) => patch({ targetRole: e.target.value })}
            placeholder="Software Engineer, Product Manager..."
          />
        </div>

        <div>
          <label className={labelClass}>
            Job description (optional — improves keyword analysis)
          </label>
          <textarea
            className={`${inputClass} min-h-[90px]`}
            value={data.jobDescription}
            onChange={(e) => patch({ jobDescription: e.target.value })}
            placeholder="Paste the job posting for keyword gap analysis..."
          />
        </div>

        <div>
          <label className={labelClass}>Resume text</label>
          <textarea
            className={`${inputClass} min-h-[280px] font-mono text-xs leading-relaxed`}
            value={data.resumeText}
            onChange={(e) => patch({ resumeText: e.target.value })}
            placeholder="Paste your full resume here, or import from Resume Builder..."
          />
          <p className="mt-1 text-[10px] text-white/30">
            {data.resumeText.length} characters
          </p>
        </div>
      </div>

      <div className="mt-6 shrink-0 border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={onAnalyze}
          disabled={analyzing || data.resumeText.trim().length < 80}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-pink to-accent-violet px-6 py-4 text-sm font-semibold text-white shadow-[0_0_30px_rgba(244,114,182,0.2)] transition-all hover:opacity-95 disabled:opacity-50"
        >
          {analyzing ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Analyzing ATS compatibility...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Analyze Resume with AI
            </>
          )}
        </button>
      </div>
    </div>
  );
}
