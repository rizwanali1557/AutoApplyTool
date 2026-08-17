"use client";

import { Plus, Trash2 } from "lucide-react";
import type { ProjectEntry } from "@/types/resume";
import SectionCard, { inputClass, labelClass } from "./SectionCard";

interface Props {
  projects: ProjectEntry[];
  onChange: (projects: ProjectEntry[]) => void;
  onAdd: () => void;
  embedded?: boolean;
  open?: boolean;
  onToggle?: () => void;
}

function ProjectsFields({ projects, onChange, onAdd }: Props) {
  const update = (id: string, patch: Partial<ProjectEntry>) =>
    onChange(projects.map((p) => (p.id === id ? { ...p, ...patch } : p)));

  return (
    <div className="space-y-4">
      {projects.map((proj, idx) => (
        <div
          key={proj.id}
          className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
        >
          <div className="mb-3 flex justify-between">
            <span className="text-xs text-white/40">Project {idx + 1}</span>
            <button
              type="button"
              onClick={() =>
                onChange(projects.filter((p) => p.id !== proj.id))
              }
              className="text-white/40 hover:text-accent-rose"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <label className={labelClass}>Title</label>
              <input
                className={inputClass}
                value={proj.title}
                onChange={(e) => update(proj.id, { title: e.target.value })}
                placeholder="Open Source CLI Tool"
              />
            </div>
            <div>
              <label className={labelClass}>Description</label>
              <textarea
                className={`${inputClass} min-h-[80px]`}
                value={proj.description}
                onChange={(e) =>
                  update(proj.id, { description: e.target.value })
                }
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
        Add Project
      </button>
    </div>
  );
}

export default function ProjectsSection(props: Props) {
  if (props.embedded) {
    return (
      <div>
        <h3 className="mb-4 font-display text-lg font-semibold text-white">
          Projects & Certifications
        </h3>
        <ProjectsFields {...props} />
      </div>
    );
  }
  return (
    <SectionCard
      title="Certifications / Projects"
      open={props.open!}
      onToggle={props.onToggle!}
    >
      <ProjectsFields {...props} />
    </SectionCard>
  );
}
