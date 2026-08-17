"use client";

import { useEffect, useState } from "react";
import { X, Save } from "lucide-react";
import type { JobApplication, JobStatus } from "@/types/job-tracker";
import {
  STATUS_CONFIG,
  STATUS_ORDER,
  emptyJobForm,
} from "@/types/job-tracker";
import { inputClass, labelClass } from "@/components/resume-builder/SectionCard";

interface Props {
  open: boolean;
  initial?: JobApplication | null;
  onClose: () => void;
  onSave: (
    data: Omit<JobApplication, "id" | "updatedAt"> & { id?: string }
  ) => void;
}

export default function JobApplicationModal({
  open,
  initial,
  onClose,
  onSave,
}: Props) {
  const [form, setForm] = useState(emptyJobForm());
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    if (initial) {
      const { id: _id, updatedAt: _u, ...rest } = initial;
      setForm(rest);
    } else {
      setForm(emptyJobForm());
    }
    setError("");
  }, [open, initial]);

  if (!open) return null;

  const patch = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) {
      setError("Company and role are required");
      return;
    }
    onSave({ ...form, id: initial?.id });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center">
      <div className="custom-scroll max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-deck shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="font-display text-lg font-semibold text-white">
            {initial ? "Edit application" : "Add application"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/40 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          {error && (
            <p className="rounded-lg border border-accent-rose/30 bg-accent-rose/10 px-3 py-2 text-xs text-accent-rose">
              {error}
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelClass}>Company</label>
              <input
                className={inputClass}
                value={form.company}
                onChange={(e) => patch({ company: e.target.value })}
                placeholder="Any company"
                autoFocus
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Job title / role</label>
              <input
                className={inputClass}
                value={form.role}
                onChange={(e) => patch({ role: e.target.value })}
                placeholder="Any role"
              />
            </div>
            <div>
              <label className={labelClass}>Status</label>
              <select
                className={inputClass}
                value={form.status}
                onChange={(e) => patch({ status: e.target.value as JobStatus })}
              >
                {STATUS_ORDER.map((s) => (
                  <option key={s} value={s} className="bg-deck">
                    {STATUS_CONFIG[s].label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Priority</label>
              <select
                className={inputClass}
                value={form.priority}
                onChange={(e) =>
                  patch({
                    priority: e.target.value as "low" | "medium" | "high",
                  })
                }
              >
                <option value="low" className="bg-deck">
                  Low
                </option>
                <option value="medium" className="bg-deck">
                  Medium
                </option>
                <option value="high" className="bg-deck">
                  High
                </option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Date applied</label>
              <input
                type="date"
                className={inputClass}
                value={form.appliedDate}
                onChange={(e) => patch({ appliedDate: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass}>Interview date</label>
              <input
                type="date"
                className={inputClass}
                value={form.interviewDate}
                onChange={(e) => patch({ interviewDate: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass}>Location</label>
              <input
                className={inputClass}
                value={form.location}
                onChange={(e) => patch({ location: e.target.value })}
                placeholder="Remote, NYC..."
              />
            </div>
            <div>
              <label className={labelClass}>Salary / range</label>
              <input
                className={inputClass}
                value={form.salary}
                onChange={(e) => patch({ salary: e.target.value })}
                placeholder="$120k – $150k"
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Job posting URL</label>
              <input
                className={inputClass}
                type="url"
                value={form.jobUrl}
                onChange={(e) => patch({ jobUrl: e.target.value })}
                placeholder="https://..."
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Notes</label>
              <textarea
                className={`${inputClass} min-h-[80px]`}
                value={form.notes}
                onChange={(e) => patch({ notes: e.target.value })}
                placeholder="Recruiter, follow-ups, prep notes..."
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-amber to-accent-violet py-3.5 text-sm font-semibold text-white"
          >
            <Save className="h-4 w-4" />
            {initial ? "Save changes" : "Add to tracker"}
          </button>
        </form>
      </div>
    </div>
  );
}
