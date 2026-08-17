"use client";

import { useState, KeyboardEvent } from "react";
import { X } from "lucide-react";
import { inputClass, labelClass } from "@/components/resume-builder/SectionCard";

interface Props {
  skills: string[];
  onChange: (skills: string[]) => void;
}

export default function LinkedInSkillsInput({ skills, onChange }: Props) {
  const [input, setInput] = useState("");

  const addSkill = (raw: string) => {
    const t = raw.trim().replace(/,$/, "");
    if (t && !skills.includes(t)) onChange([...skills, t]);
    setInput("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addSkill(input);
    }
  };

  return (
    <>
      <label className={labelClass}>Press Enter or comma to add each skill</label>
      <input
        className={inputClass}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder="React, Product Strategy, Leadership..."
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-1 rounded-full border border-accent-blue/30 bg-accent-blue/10 px-3 py-1 text-xs text-white"
          >
            {skill}
            <button
              type="button"
              onClick={() => onChange(skills.filter((s) => s !== skill))}
              className="text-white/50 hover:text-white"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>
    </>
  );
}
