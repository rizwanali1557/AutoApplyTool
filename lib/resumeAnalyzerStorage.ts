"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import type {
  ResumeAnalyzerInput,
  AnalyzeResumeResponse,
} from "@/types/resume-analyzer";
import {
  ANALYZER_INPUT_KEY,
  ANALYZER_RESULT_KEY,
} from "@/types/resume-analyzer";

export function useAnalyzerAutosave(data: ResumeAnalyzerInput, delay = 800) {
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstMount = useRef(true);

  const save = useCallback((value: ResumeAnalyzerInput) => {
    try {
      localStorage.setItem(ANALYZER_INPUT_KEY, JSON.stringify(value));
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
    timerRef.current = setTimeout(() => save(data), delay);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [data, delay, save]);

  return { lastSaved };
}

export function loadAnalyzerInput(): ResumeAnalyzerInput | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(ANALYZER_INPUT_KEY);
    return raw ? (JSON.parse(raw) as ResumeAnalyzerInput) : null;
  } catch {
    return null;
  }
}

export function saveAnalyzerResult(result: AnalyzeResumeResponse): void {
  try {
    localStorage.setItem(ANALYZER_RESULT_KEY, JSON.stringify(result));
  } catch {
    /* silent */
  }
}

export function loadAnalyzerResult(): AnalyzeResumeResponse | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(ANALYZER_RESULT_KEY);
    return raw ? (JSON.parse(raw) as AnalyzeResumeResponse) : null;
  } catch {
    return null;
  }
}
