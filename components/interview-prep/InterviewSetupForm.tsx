"use client";

import { RotateCcw, Play } from "lucide-react";
import type { InterviewSetup, InterviewType } from "@/types/interview-prep";
import { INTERVIEW_TYPE_OPTIONS } from "@/types/interview-prep";
import { inputClass, labelClass } from "@/components/resume-builder/SectionCard";

interface Props {
  setup: InterviewSetup;
  onChange: (setup: InterviewSetup) => void;
  errors: Record<string, string>;
  onStart: () => void;
  onReset: () => void;
  starting: boolean;
  sessionActive: boolean;
}

export default function InterviewSetupForm({
  setup,
  onChange,
  errors,
  onStart,
  onReset,
  starting,
  sessionActive,
}: Props) {
  const patch = (p: Partial<InterviewSetup>) =>
    onChange({ ...setup, ...p });

  return (
    <div className="custom-scroll flex flex-1 flex-col overflow-y-auto pr-1">
      <h2 className="mb-5 font-display text-lg font-semibold text-white">
        Mock interview setup
      </h2>

      <div className="space-y-5">
        <div>
          <label className={labelClass}>Target role</label>
          <input
            className={inputClass}
            value={setup.targetRole}
            onChange={(e) => patch({ targetRole: e.target.value })}
            placeholder="Any role — e.g. Software Engineer, Nurse, Marketing Manager..."
          />
          {errors.targetRole && (
            <p className="mt-1 text-xs text-accent-rose">{errors.targetRole}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>Company (optional)</label>
          <input
            className={inputClass}
            value={setup.company}
            onChange={(e) => patch({ company: e.target.value })}
            placeholder="Any company — Google, local startup, freelance..."
          />
        </div>

        {sessionActive && (
          <p className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] text-white/45">
            Role & company stay editable. To practice with new settings, click{" "}
            <strong className="text-white/70">End & start new session</strong> below.
          </p>
        )}

        <div>
          <label className={labelClass}>Interview type</label>
          <div className="grid gap-2">
            {INTERVIEW_TYPE_OPTIONS.map((t) => (
              <button
                key={t.id}
                type="button"
                disabled={sessionActive}
                onClick={() => patch({ interviewType: t.id as InterviewType })}
                className={`rounded-xl border px-3 py-3 text-left transition-all disabled:opacity-50 ${
                  setup.interviewType === t.id
                    ? "border-accent-teal/50 bg-accent-teal/10 ring-1 ring-accent-teal/30"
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

        <div>
          <label className={labelClass}>
            Number of questions: {setup.questionCount}
          </label>
          <input
            type="range"
            min={3}
            max={8}
            value={setup.questionCount}
            disabled={sessionActive}
            onChange={(e) =>
              patch({ questionCount: Number(e.target.value) })
            }
            className="w-full accent-accent-teal"
          />
          <p className="mt-1 text-[10px] text-white/30">3–8 questions per session</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">Voice interview mode</p>
              <p className="text-[10px] text-white/40">
                AI reads questions aloud · answer by speaking or typing
              </p>
            </div>
            <button
              type="button"
              disabled={sessionActive}
              onClick={() => patch({ voiceEnabled: !setup.voiceEnabled })}
              className={`relative h-7 w-12 rounded-full transition-colors ${
                setup.voiceEnabled ? "bg-accent-teal" : "bg-white/20"
              }`}
            >
              <span
                className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
                  setup.voiceEnabled ? "left-[22px]" : "left-0.5"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 shrink-0 space-y-2 border-t border-white/10 pt-5">
        {!sessionActive ? (
          <button
            type="button"
            onClick={onStart}
            disabled={starting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-teal to-accent-violet px-6 py-4 text-sm font-semibold text-white shadow-[0_0_30px_rgba(45,212,191,0.2)] transition-all hover:opacity-95 disabled:opacity-50"
          >
            {starting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Starting...
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Start Mock Interview
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={onReset}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white/70 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
            End & start new session
          </button>
        )}
      </div>
    </div>
  );
}
