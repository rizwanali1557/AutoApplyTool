"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import type { LinkedInProfileData, OptimizeLinkedInResponse } from "@/types/linkedin";
import {
  LINKEDIN_DRAFT_KEY,
  LINKEDIN_RESULT_KEY,
} from "@/types/linkedin";

export function useLinkedInAutosave(data: LinkedInProfileData, delay = 800) {
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstMount = useRef(true);

  const save = useCallback((value: LinkedInProfileData) => {
    try {
      localStorage.setItem(LINKEDIN_DRAFT_KEY, JSON.stringify(value));
      setLastSaved(new Date());
    } catch {
      /* quota exceeded */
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

export function loadLinkedInDraft(): LinkedInProfileData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LINKEDIN_DRAFT_KEY);
    return raw ? (JSON.parse(raw) as LinkedInProfileData) : null;
  } catch {
    return null;
  }
}

export function saveLinkedInResult(result: OptimizeLinkedInResponse): void {
  try {
    localStorage.setItem(LINKEDIN_RESULT_KEY, JSON.stringify(result));
  } catch {
    /* silent */
  }
}

export function loadLinkedInResult(): OptimizeLinkedInResponse | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LINKEDIN_RESULT_KEY);
    return raw ? (JSON.parse(raw) as OptimizeLinkedInResponse) : null;
  } catch {
    return null;
  }
}
