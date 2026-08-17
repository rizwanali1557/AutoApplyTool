"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const STORAGE_KEY = "careershield-resume-draft";

export function useAutosave<T>(data: T, delay = 800) {
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstMount = useRef(true);

  const save = useCallback((value: T) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
      setLastSaved(new Date());
    } catch {
      /* quota exceeded — silent fail */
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

  return { lastSaved, storageKey: STORAGE_KEY };
}

export function loadResumeDraft<T>(): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
