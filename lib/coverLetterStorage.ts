"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import type {
  CoverLetterFormData,
  GenerateCoverLetterResponse,
} from "@/types/cover-letter";
import {
  COVER_LETTER_DRAFT_KEY,
  COVER_LETTER_RESULT_KEY,
} from "@/types/cover-letter";

export function useCoverLetterAutosave(data: CoverLetterFormData, delay = 800) {
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstMount = useRef(true);

  const save = useCallback((value: CoverLetterFormData) => {
    try {
      localStorage.setItem(COVER_LETTER_DRAFT_KEY, JSON.stringify(value));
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

export function loadCoverLetterDraft(): CoverLetterFormData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(COVER_LETTER_DRAFT_KEY);
    return raw ? (JSON.parse(raw) as CoverLetterFormData) : null;
  } catch {
    return null;
  }
}

export function saveCoverLetterResult(
  result: GenerateCoverLetterResponse
): void {
  try {
    localStorage.setItem(COVER_LETTER_RESULT_KEY, JSON.stringify(result));
  } catch {
    /* silent */
  }
}

export function loadCoverLetterResult(): GenerateCoverLetterResponse | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(COVER_LETTER_RESULT_KEY);
    return raw ? (JSON.parse(raw) as GenerateCoverLetterResponse) : null;
  } catch {
    return null;
  }
}
