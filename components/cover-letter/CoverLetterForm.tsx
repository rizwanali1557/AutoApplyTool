"use client";

import { Sparkles, FileInput } from "lucide-react";
import type { CoverLetterFormData, CoverLetterTone } from "@/types/cover-letter";
import { TONE_OPTIONS } from "@/types/cover-letter";
import { inputClass, labelClass } from "@/components/resume-builder/SectionCard";
import { loadResumeDraft } from "@/lib/useAutosave";
import type { ResumeData } from "@/types/resume";

interface Props {
  data: CoverLetterFormData;
  onChange: (data: CoverLetterFormData) => void;
  errors: Record<string, string>;
  onGenerate: () => void;
  generating: boolean;
}

export default function CoverLetterForm({
  data,
  onChange,
  errors,
  onGenerate,
  generating,
}: Props) {
  const patch = (p: Partial<CoverLetterFormData>) =>
    onChange({ ...data, ...p });

  const importFromResume = () => {
    const resume = loadResumeDraft<ResumeData>();
    if (!resume) return;

    const expSummary = resume.experience
      .filter((e) => e.company || e.role)
      .slice(0, 2)
      .map(
        (e) =>
          `${e.role} at ${e.company}: ${e.bullets.filter(Boolean).slice(0, 2).join("; ")}`
      )
      .join("\n");

    patch({
      fullName: resume.personalInfo.fullName || data.fullName,
      email: resume.personalInfo.email || data.email,
      phone: resume.personalInfo.phone || data.phone,
      location: resume.personalInfo.location || data.location,
      jobTitle: resume.personalInfo.jobTitle || data.jobTitle,
      background: [resume.summary, expSummary].filter(Boolean).join("\n\n"),
    });
  };

  return (
    <div className="custom-scroll flex flex-1 flex-col overflow-y-auto pr-1">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-white">
          Application details
        </h2>
        <button
          type="button"
          onClick={importFromResume}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/50 hover:border-accent-rose/30 hover:text-white"
        >
          <FileInput className="h-3.5 w-3.5" />
          Import from resume
        </button>
      </div>

      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Your full name</label>
            <input
              className={inputClass}
              value={data.fullName}
              onChange={(e) => patch({ fullName: e.target.value })}
              placeholder="Jane Smith"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-accent-rose">{errors.fullName}</p>
            )}
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input
              className={inputClass}
              type="email"
              value={data.email}
              onChange={(e) => patch({ email: e.target.value })}
              placeholder="jane@email.com"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-accent-rose">{errors.email}</p>
            )}
          </div>
          <div>
            <label className={labelClass}>Phone (optional)</label>
            <input
              className={inputClass}
              value={data.phone}
              onChange={(e) => patch({ phone: e.target.value })}
              placeholder="+1 555 000 0000"
            />
          </div>
          <div>
            <label className={labelClass}>Location (optional)</label>
            <input
              className={inputClass}
              value={data.location}
              onChange={(e) => patch({ location: e.target.value })}
              placeholder="San Francisco, CA"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Company name</label>
            <input
              className={inputClass}
              value={data.companyName}
              onChange={(e) => patch({ companyName: e.target.value })}
              placeholder="Acme Corp"
            />
            {errors.companyName && (
              <p className="mt-1 text-xs text-accent-rose">
                {errors.companyName}
              </p>
            )}
          </div>
          <div>
            <label className={labelClass}>Job title</label>
            <input
              className={inputClass}
              value={data.jobTitle}
              onChange={(e) => patch({ jobTitle: e.target.value })}
              placeholder="Senior Product Manager"
            />
            {errors.jobTitle && (
              <p className="mt-1 text-xs text-accent-rose">{errors.jobTitle}</p>
            )}
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>
              Hiring manager name (optional)
            </label>
            <input
              className={inputClass}
              value={data.hiringManager}
              onChange={(e) => patch({ hiringManager: e.target.value })}
              placeholder="Alex Johnson"
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Job description</label>
          <textarea
            className={`${inputClass} min-h-[140px]`}
            value={data.jobDescription}
            onChange={(e) => patch({ jobDescription: e.target.value })}
            placeholder="Paste the full job posting or key requirements..."
          />
          {errors.jobDescription && (
            <p className="mt-1 text-xs text-accent-rose">
              {errors.jobDescription}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass}>
            Your background & key points (optional)
          </label>
          <textarea
            className={`${inputClass} min-h-[100px]`}
            value={data.background}
            onChange={(e) => patch({ background: e.target.value })}
            placeholder="Relevant achievements, why this company, skills to highlight..."
          />
        </div>

        <div>
          <label className={labelClass}>Tone</label>
          <div className="grid gap-2 sm:grid-cols-3">
            {TONE_OPTIONS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => patch({ tone: t.id as CoverLetterTone })}
                className={`rounded-xl border px-3 py-3 text-left transition-all ${
                  data.tone === t.id
                    ? "border-accent-rose/50 bg-accent-rose/10 ring-1 ring-accent-rose/30"
                    : "border-white/10 bg-white/5 hover:border-white/20"
                }`}
              >
                <span className="block text-sm font-medium text-white">
                  {t.label}
                </span>
                <span className="mt-0.5 block text-[10px] text-white/40">
                  {t.hint}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 shrink-0 border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={onGenerate}
          disabled={generating}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-rose to-accent-violet px-6 py-4 text-sm font-semibold text-white shadow-[0_0_30px_rgba(251,113,133,0.2)] transition-all hover:opacity-95 disabled:opacity-50"
        >
          {generating ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Writing your letter...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Generate Cover Letter with AI
            </>
          )}
        </button>
      </div>
    </div>
  );
}
