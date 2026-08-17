"use client";

import { useState, KeyboardEvent } from "react";
import { X } from "lucide-react";
import SectionCard, { inputClass, labelClass } from "./SectionCard";
import PolishButton from "./PolishButton";

interface Props {
  skills: string[];
  onChange: (skills: string[]) => void;
  onSuggest: () => void;
  suggesting: boolean;
  embedded?: boolean;
  open?: boolean;
  onToggle?: () => void;
}

function SkillsFields({ skills, onChange, onSuggest, suggesting }: Props) {
  const [input, setInput] = useState("");

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const t = input.trim();
      if (t && !skills.includes(t)) onChange([...skills, t]);
      setInput("");
    }
  };

  return (
    <>
      <div className="mb-3 flex items-center justify-between">
        <label className={labelClass}>Press Enter to add each skill</label>
        <PolishButton
          onClick={onSuggest}
          loading={suggesting}
          label="Suggest skills with AI"
        />
      </div>
      <input
        className={inputClass}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder="React, TypeScript, Leadership..."
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-1 rounded-full border border-accent-violet/30 bg-accent-violet/10 px-3 py-1 text-xs text-white"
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

export default function SkillsSection(props: Props) {
  if (props.embedded) {
    return (
      <div>
        <h3 className="mb-4 font-display text-lg font-semibold text-white">
          Skills
        </h3>
        <SkillsFields {...props} />
      </div>
    );
  }
  return (
    <SectionCard
      title="Skills"
      open={props.open!}
      onToggle={props.onToggle!}
      action={
        <span onClick={(e) => e.stopPropagation()}>
          <PolishButton
            onClick={props.onSuggest}
            loading={props.suggesting}
            label="Suggest skills with AI"
          />
        </span>
      }
    >
      <SkillsFields {...props} />
    </SectionCard>
  );
}
