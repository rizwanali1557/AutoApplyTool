"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Briefcase, Plus, Search } from "lucide-react";
import BackgroundOrbs from "@/components/BackgroundOrbs";
import JobTrackerStats from "@/components/job-tracker/JobTrackerStats";
import JobApplicationList from "@/components/job-tracker/JobApplicationList";
import JobApplicationModal from "@/components/job-tracker/JobApplicationModal";
import LiveSyncBar from "@/components/job-tracker/LiveSyncBar";
import {
  createJobApplication,
  STATUS_CONFIG,
  STATUS_ORDER,
  type JobApplication,
  type JobStatus,
} from "@/types/job-tracker";
import {
  useJobTrackerAutosave,
  loadJobApplications,
} from "@/lib/jobTrackerStorage";
import {
  fetchAppliedLogFromExtension,
  isExtensionInstalled,
} from "@/lib/extensionBridge";
import { mergeExtensionLogIntoJobs } from "@/lib/jobTrackerSync";
import { inputClass } from "@/components/resume-builder/SectionCard";

const LIVE_SYNC_KEY = "careershield-job-tracker-live-sync";

type FilterStatus = JobStatus | "all";

export default function JobTrackerPage() {
  const [jobs, setJobs] = useState<JobApplication[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<JobApplication | null>(null);
  const [extensionReady, setExtensionReady] = useState(false);
  const [liveSync, setLiveSync] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  const { lastSaved } = useJobTrackerAutosave(jobs);

  useEffect(() => {
    setJobs(loadJobApplications());
    const savedLive = localStorage.getItem(LIVE_SYNC_KEY);
    if (savedLive !== null) setLiveSync(savedLive === "true");
    setExtensionReady(isExtensionInstalled());
    setHydrated(true);
  }, []);

  const runSync = useCallback(async () => {
    if (!isExtensionInstalled()) {
      setExtensionReady(false);
      return;
    }
    setExtensionReady(true);
    setSyncing(true);
    setSyncMessage(null);
    try {
      const log = await fetchAppliedLogFromExtension();
      setJobs((prev) => {
        const { jobs: merged, imported, updated } = mergeExtensionLogIntoJobs(
          prev,
          log
        );
        if (imported || updated) {
          setSyncMessage(
            imported
              ? `${imported} new · ${updated} updated`
              : `${updated} updated`
          );
        } else if (log.length === 0) {
          setSyncMessage("No extension applications yet");
        } else {
          setSyncMessage("Already up to date");
        }
        return merged;
      });
      setLastSync(new Date());
    } catch (e) {
      setSyncMessage(
        e instanceof Error ? e.message : "Sync failed"
      );
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    if (!hydrated || !liveSync) return;
    runSync();
    const id = window.setInterval(runSync, 30_000);
    return () => window.clearInterval(id);
  }, [hydrated, liveSync, runSync]);

  const toggleLiveSync = () => {
    setLiveSync((v) => {
      const next = !v;
      localStorage.setItem(LIVE_SYNC_KEY, String(next));
      return next;
    });
  };

  const filtered = useMemo(() => {
    let list = [...jobs];
    if (filter !== "all") list = list.filter((j) => j.status === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (j) =>
          j.company.toLowerCase().includes(q) ||
          j.role.toLowerCase().includes(q) ||
          j.notes.toLowerCase().includes(q)
      );
    }
    return list.sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }, [jobs, filter, search]);

  const handleSave = (
    data: Omit<JobApplication, "id" | "updatedAt"> & { id?: string }
  ) => {
    const now = new Date().toISOString();
    if (data.id) {
      setJobs((prev) =>
        prev.map((j) =>
          j.id === data.id ? { ...j, ...data, id: j.id, updatedAt: now } : j
        )
      );
    } else {
      const { id: _id, ...rest } = data;
      setJobs((prev) => [
        createJobApplication({ ...rest, updatedAt: now }),
        ...prev,
      ]);
    }
  };

  const handleDelete = (id: string) => {
    if (!confirm("Remove this application from your tracker?")) return;
    setJobs((prev) => prev.filter((j) => j.id !== id));
  };

  const handleStatusChange = (id: string, status: JobStatus) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === id
          ? { ...j, status, updatedAt: new Date().toISOString() }
          : j
      )
    );
  };

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (job: JobApplication) => {
    setEditing(job);
    setModalOpen(true);
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-deck">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-amber border-t-transparent" />
      </div>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden pb-16">
      <BackgroundOrbs />
      <div className="relative z-10 mx-auto max-w-5xl px-4 py-8 md:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-amber/20 text-accent-amber">
              <Briefcase className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-white md:text-3xl">
                Job Tracker
              </h1>
              <p className="text-xs text-white/40">
                {lastSaved
                  ? `Saved ${lastSaved.toLocaleTimeString()}`
                  : "Track applications, interviews & offers — stored on your device"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-amber to-accent-violet px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(251,191,36,0.2)]"
          >
            <Plus className="h-4 w-4" />
            Add application
          </button>
        </div>

        <div className="mb-8">
          <JobTrackerStats jobs={jobs} />
        </div>

        <LiveSyncBar
          extensionReady={extensionReady}
          liveSync={liveSync}
          onToggleLive={toggleLiveSync}
          onSyncNow={runSync}
          syncing={syncing}
          lastSync={lastSync}
          syncMessage={syncMessage}
        />

        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <FilterPill
              active={filter === "all"}
              onClick={() => setFilter("all")}
              label={`All (${jobs.length})`}
            />
            {STATUS_ORDER.map((s) => {
              const count = jobs.filter((j) => j.status === s).length;
              if (count === 0 && filter !== s) return null;
              return (
                <FilterPill
                  key={s}
                  active={filter === s}
                  onClick={() => setFilter(s)}
                  label={`${STATUS_CONFIG[s].label} (${count})`}
                />
              );
            })}
          </div>
          <div className="relative max-w-xs flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
            <input
              className={`${inputClass} pl-9`}
              placeholder="Search company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <JobApplicationList
          jobs={filtered}
          onEdit={openEdit}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />

        <JobApplicationModal
          open={modalOpen}
          initial={editing}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      </div>
    </main>
  );
}

function FilterPill({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
        active
          ? "border-accent-amber/50 bg-accent-amber/10 text-accent-amber"
          : "border-white/10 bg-white/5 text-white/50 hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}
