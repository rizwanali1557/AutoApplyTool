"use client";

import { Plus, Trash2 } from "lucide-react";
import type { ExperienceEntry } from "@/types/resume";
import SectionCard, { inputClass, labelClass } from "./SectionCard";
import PolishButton from "./PolishButton";

interface Props {
  experience: ExperienceEntry[];
  onChange: (experience: ExperienceEntry[]) => void;
  onAdd: () => void;
  onPolishEntry: (id: string) => void;
  polishingId: string | null;
  embedded?: boolean;
  open?: boolean;
  onToggle?: () => void;
}

function ExperienceFields({
  experience,
  onChange,
  onAdd,
  onPolishEntry,
  polishingId,
}: Props) {
  const update = (id: string, patch: Partial<ExperienceEntry>) =>
    onChange(experience.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  return (
    <div className="space-y-5">
      {experience.map((exp, idx) => (
        <div
          key={exp.id}
          className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-white/40">
              Position {idx + 1}
            </span>
            <div className="flex items-center gap-2">
              <PolishButton
                onClick={() => onPolishEntry(exp.id)}
                loading={polishingId === exp.id}
              />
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
            <div>
              <label className={labelClass}>Location</label>
              <input
                className={inputClass}
                value={exp.location}
                onChange={(e) => update(exp.id, { location: e.target.value })}
                placeholder="Remote"
              />
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className={labelClass}>Start date</label>
                <input
                  className={inputClass}
                  value={exp.startDate}
                  onChange={(e) =>
                    update(exp.id, { startDate: e.target.value })
                  }
                  placeholder="Jan 2021"
                />
              </div>
              <div className="flex-1">
                <label className={labelClass}>End date</label>
                <input
                  className={inputClass}
                  value={exp.endDate}
                  disabled={exp.current}
                  onChange={(e) => update(exp.id, { endDate: e.target.value })}
                  placeholder="Present"
                />
              </div>
            </div>
            <label className="flex items-center gap-2 text-xs text-white/50 sm:col-span-2">
              <input
                type="checkbox"
                checked={exp.current}
                onChange={(e) =>
                  update(exp.id, {
                    current: e.target.checked,
                    endDate: e.target.checked ? "" : exp.endDate,
                  })
                }
                className="rounded border-white/20"
              />
              I currently work here
            </label>
            <div className="sm:col-span-2">
              <label className={labelClass}>
                Achievements & responsibilities (one per line)
              </label>
              <textarea
                className={`${inputClass} min-h-[110px]`}
                value={exp.bullets.join("\n")}
                onChange={(e) =>
                  update(exp.id, { bullets: e.target.value.split("\n") })
                }
                placeholder="Led a team of 5 engineers to deliver...&#10;Increased system performance by 40%..."
              />
            </div>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={onAdd}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 py-3 text-sm text-white/50 hover:border-accent-violet/40 hover:text-white"
      >
        <Plus className="h-4 w-4" />
        Add Another Position
      </button>
    </div>
  );
}

export default function ExperienceSection(props: Props) {
  if (props.embedded) {
    return (
      <div>
        <h3 className="mb-4 font-display text-lg font-semibold text-white">
          Work Experience
        </h3>
        <ExperienceFields {...props} />
      </div>
    );
  }
  return (
    <SectionCard
      title="Work Experience"
      open={props.open!}
      onToggle={props.onToggle!}
    >
      <ExperienceFields {...props} />
    </SectionCard>
  );
}
