"use client";

import { Plus, Trash2 } from "lucide-react";
import type { LinkedInExperienceEntry } from "@/types/linkedin";
import { inputClass, labelClass } from "@/components/resume-builder/SectionCard";

interface Props {
  experience: LinkedInExperienceEntry[];
  onChange: (experience: LinkedInExperienceEntry[]) => void;
  onAdd: () => void;
}

export default function LinkedInExperienceSection({
  experience,
  onChange,
  onAdd,
}: Props) {
  const update = (id: string, patch: Partial<LinkedInExperienceEntry>) =>
    onChange(experience.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  return (
    <div className="space-y-4">
      {experience.map((exp, idx) => (
        <div
          key={exp.id}
          className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-white/40">
              Position {idx + 1}
            </span>
            {experience.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  onChange(experience.filter((e) => e.id !== exp.id))
                }
                className="rounded-lg p-1.5 text-white/40 hover:text-accent-rose"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Company</label>
              <input
                className={inputClass}
                value={exp.company}
                onChange={(e) => update(exp.id, { company: e.target.value })}
                placeholder="Google"
              />
            </div>
            <div>
              <label className={labelClass}>Role / Title</label>
              <input
                className={inputClass}
                value={exp.role}
                onChange={(e) => update(exp.id, { role: e.target.value })}
                placeholder="Senior Engineer"
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>
                Bullet points (one per line)
              </label>
              <textarea
                className={`${inputClass} min-h-[100px]`}
                value={exp.bullets.join("\n")}
                onChange={(e) =>
                  update(exp.id, { bullets: e.target.value.split("\n") })
                }
                placeholder="Led cross-functional team to deliver..."
              />
            </div>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={onAdd}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 py-3 text-sm text-white/50 hover:border-accent-blue/40 hover:text-white"
      >
        <Plus className="h-4 w-4" />
        Add Another Position
      </button>
    </div>
  );
}
