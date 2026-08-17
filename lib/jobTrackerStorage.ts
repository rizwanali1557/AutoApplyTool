"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import type { JobApplication } from "@/types/job-tracker";
import { JOB_TRACKER_STORAGE_KEY } from "@/types/job-tracker";

export function useJobTrackerAutosave(jobs: JobApplication[], delay = 600) {
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstMount = useRef(true);

  const save = useCallback((value: JobApplication[]) => {
    try {
      localStorage.setItem(JOB_TRACKER_STORAGE_KEY, JSON.stringify(value));
      setLastSaved(new Date());
    } catch {
      /* quota */
    }
  }, []);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => save(jobs), delay);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [jobs, delay, save]);

  return { lastSaved };
}

export function loadJobApplications(): JobApplication[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(JOB_TRACKER_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as JobApplication[]) : [];
  } catch {
    return [];
  }
}

export function computeStats(jobs: JobApplication[]) {
  const count = (s: JobApplication["status"]) =>
    jobs.filter((j) => j.status === s).length;
  return {
    total: jobs.length,
    saved: count("saved"),
    applied: count("applied"),
    interview: count("interview"),
    offer: count("offer"),
    rejected: count("rejected"),
    active: jobs.filter((j) =>
      ["saved", "applied", "interview", "offer"].includes(j.status)
    ).length,
  };
}
