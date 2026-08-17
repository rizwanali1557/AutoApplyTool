"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import type {
  SkillsBoostInput,
  SkillsBoostResponse,
} from "@/types/skills-boost";
import {
  SKILLS_BOOST_INPUT_KEY,
  SKILLS_BOOST_RESULT_KEY,
} from "@/types/skills-boost";

export function useSkillsBoostAutosave(data: SkillsBoostInput, delay = 800) {
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstMount = useRef(true);

  const save = useCallback((value: SkillsBoostInput) => {
    try {
      localStorage.setItem(SKILLS_BOOST_INPUT_KEY, JSON.stringify(value));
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

export function loadSkillsBoostInput(): SkillsBoostInput | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SKILLS_BOOST_INPUT_KEY);
    return raw ? (JSON.parse(raw) as SkillsBoostInput) : null;
  } catch {
    return null;
  }
}

export function saveSkillsBoostResult(result: SkillsBoostResponse): void {
  try {
    localStorage.setItem(SKILLS_BOOST_RESULT_KEY, JSON.stringify(result));
  } catch {
    /* silent */
  }
}

export function loadSkillsBoostResult(): SkillsBoostResponse | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SKILLS_BOOST_RESULT_KEY);
    return raw ? (JSON.parse(raw) as SkillsBoostResponse) : null;
  } catch {
    return null;
  }
}
