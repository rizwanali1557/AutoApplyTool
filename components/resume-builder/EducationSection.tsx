"use client";

import { Plus, Trash2 } from "lucide-react";
import type { EducationEntry } from "@/types/resume";
import SectionCard, { inputClass, labelClass } from "./SectionCard";

interface Props {
  education: EducationEntry[];
  onChange: (education: EducationEntry[]) => void;
  onAdd: () => void;
  embedded?: boolean;
  open?: boolean;
  onToggle?: () => void;
}

function EducationFields({ education, onChange, onAdd }: Props) {
  const update = (id: string, patch: Partial<EducationEntry>) =>
    onChange(education.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  return (
    <div className="space-y-4">
      {education.map((edu, idx) => (
        <div
          key={edu.id}
          className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
        >
          <div className="mb-3 flex justify-between">
            <span className="text-xs text-white/40">School {idx + 1}</span>
            <button
              type="button"
              onClick={() => onChange(education.filter((e) => e.id !== edu.id))}
              className="text-white/40 hover:text-accent-rose"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelClass}>Institution</label>
              <input
                className={inputClass}
                value={edu.institution}
                onChange={(e) =>
                  update(edu.id, { institution: e.target.value })
                }
                placeholder="Stanford University"
              />
            </div>
            <div>
              <label className={labelClass}>Degree</label>
              <input
                className={inputClass}
                value={edu.degree}
                onChange={(e) => update(edu.id, { degree: e.target.value })}
                placeholder="B.S. Computer Science"
              />
            </div>
            <div>
              <label className={labelClass}>Field of study</label>
              <input
                className={inputClass}
                value={edu.field}
                onChange={(e) => update(edu.id, { field: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass}>Start year</label>
              <input
                className={inputClass}
                value={edu.startYear}
                onChange={(e) => update(edu.id, { startYear: e.target.value })}
                placeholder="2016"
              />
            </div>
            <div>
              <label className={labelClass}>End year</label>
              <input
                className={inputClass}
                value={edu.endYear}
                onChange={(e) => update(edu.id, { endYear: e.target.value })}
                placeholder="2020"
              />
            </div>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={onAdd}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 py-3 text-sm text-white/50 hover:border-accent-violet/40"
      >
        <Plus className="h-4 w-4" />
        Add Education
      </button>
    </div>
  );
}

export default function EducationSection(props: Props) {
  if (props.embedded) {
    return (
      <div>
        <h3 className="mb-4 font-display text-lg font-semibold text-white">
          Education
        </h3>
        <EducationFields {...props} />
      </div>
    );
  }
  return (
    <SectionCard title="Education" open={props.open!} onToggle={props.onToggle!}>
      <EducationFields {...props} />
    </SectionCard>
  );
}
