"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import type { InterviewSetup, InterviewSession } from "@/types/interview-prep";
import {
  INTERVIEW_SETUP_KEY,
  INTERVIEW_SESSION_KEY,
} from "@/types/interview-prep";

export function useInterviewSetupAutosave(setup: InterviewSetup, delay = 800) {
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstMount = useRef(true);

  const save = useCallback((value: InterviewSetup) => {
    try {
      localStorage.setItem(INTERVIEW_SETUP_KEY, JSON.stringify(value));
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
    timerRef.current = setTimeout(() => save(setup), delay);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [setup, delay, save]);

  return { lastSaved };
}

export function loadInterviewSetup(): InterviewSetup | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(INTERVIEW_SETUP_KEY);
    return raw ? (JSON.parse(raw) as InterviewSetup) : null;
  } catch {
    return null;
  }
}

export function saveInterviewSession(session: InterviewSession): void {
  try {
    localStorage.setItem(INTERVIEW_SESSION_KEY, JSON.stringify(session));
  } catch {
    /* silent */
  }
}

export function loadInterviewSession(): InterviewSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(INTERVIEW_SESSION_KEY);
    return raw ? (JSON.parse(raw) as InterviewSession) : null;
  } catch {
    return null;
  }
}

export function clearInterviewSession(): void {
  localStorage.removeItem(INTERVIEW_SESSION_KEY);
}
