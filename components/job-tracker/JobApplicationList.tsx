"use client";

import { motion } from "framer-motion";
import {
  Building2,
  MapPin,
  Calendar,
  ExternalLink,
  Pencil,
  Trash2,
  DollarSign,
} from "lucide-react";
import type { JobApplication, JobStatus } from "@/types/job-tracker";
import { STATUS_CONFIG } from "@/types/job-tracker";

interface Props {
  jobs: JobApplication[];
  onEdit: (job: JobApplication) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: JobStatus) => void;
}

function formatDate(d: string) {
  if (!d) return null;
  try {
    return new Date(d + "T12:00:00").toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return d;
  }
}

export default function JobApplicationList({
  jobs,
  onEdit,
  onDelete,
  onStatusChange,
}: Props) {
  if (jobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] py-16 text-center">
        <Building2 className="mb-3 h-10 w-10 text-white/20" />
        <p className="font-display text-lg font-medium text-white/50">
          No applications yet
        </p>
        <p className="mt-1 max-w-xs text-sm text-white/35">
          Add your first job to start tracking applications, interviews, and
          offers in one place.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {jobs.map((job, i) => {
        const st = STATUS_CONFIG[job.status];
        return (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-all hover:border-white/20 hover:bg-white/[0.06]"
          >
            <div
              className={`absolute left-0 top-0 h-full w-1 ${st.bg}`}
              aria-hidden
            />

            <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-semibold text-white">
                    {job.role}
                  </h3>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${st.color} ${st.bg} ${st.border}`}
                  >
                    {st.label}
                  </span>
                  {job.priority === "high" && (
                    <span className="rounded-full bg-accent-amber/15 px-2 py-0.5 text-[10px] font-medium text-accent-amber">
                      High priority
                    </span>
                  )}
                  {job.extensionSourceKey && (
                    <span className="rounded-full bg-accent-teal/15 px-2 py-0.5 text-[10px] font-medium text-accent-teal">
                      Live sync
                    </span>
                  )}
                </div>
                <p className="text-sm text-white/55">{job.company}</p>

                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/40">
                  {job.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {job.location}
                    </span>
                  )}
                  {job.appliedDate && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> Applied{" "}
                      {formatDate(job.appliedDate)}
                    </span>
                  )}
                  {job.interviewDate && (
                    <span className="inline-flex items-center gap-1 text-accent-violet">
                      <Calendar className="h-3 w-3" /> Interview{" "}
                      {formatDate(job.interviewDate)}
                    </span>
                  )}
                  {job.salary && (
                    <span className="inline-flex items-center gap-1">
                      <DollarSign className="h-3 w-3" /> {job.salary}
                    </span>
                  )}
                </div>

                {job.notes && (
                  <p className="mt-2 line-clamp-2 text-xs text-white/35">
                    {job.notes}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <select
                  value={job.status}
                  onChange={(e) =>
                    onStatusChange(job.id, e.target.value as JobStatus)
                  }
                  className="rounded-lg border border-white/10 bg-white/5 px-2 py-1.5 text-xs text-white outline-none"
                  aria-label="Change status"
                >
                  {Object.entries(STATUS_CONFIG).map(([k, v]) => (
                    <option key={k} value={k} className="bg-deck">
                      {v.label}
                    </option>
                  ))}
                </select>
                {job.jobUrl && (
                  <a
                    href={job.jobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/10 p-2 text-white/40 hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => onEdit(job)}
                  className="rounded-lg border border-white/10 p-2 text-white/40 hover:text-white"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(job.id)}
                  className="rounded-lg border border-white/10 p-2 text-white/40 hover:text-accent-rose"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
