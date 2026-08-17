"use client";

import { Copy, Check, Plus } from "lucide-react";
import { useState } from "react";
import type { OptimizeLinkedInResponse } from "@/types/linkedin";
import { LINKEDIN_ABOUT_MAX, LINKEDIN_HEADLINE_MAX } from "@/types/linkedin";
import BeforeAfterCard from "./BeforeAfterCard";

interface Props {
  result: OptimizeLinkedInResponse;
  original: {
    headline: string;
    about: string;
    experience: { company: string; role: string; bullets: string[] }[];
  };
}

export default function OptimizationResults({ result, original }: Props) {
  const [acceptedSkills, setAcceptedSkills] = useState<Set<string>>(
    () => new Set(result.suggestedSkills)
  );
  const [copiedSkills, setCopiedSkills] = useState(false);

  const toggleSkill = (skill: string) => {
    setAcceptedSkills((prev) => {
      const next = new Set(prev);
      if (next.has(skill)) next.delete(skill);
      else next.add(skill);
      return next;
    });
  };

  const copyAcceptedSkills = async () => {
    const text = Array.from(acceptedSkills).join(", ");
    await navigator.clipboard.writeText(text);
    setCopiedSkills(true);
    setTimeout(() => setCopiedSkills(false), 2000);
  };

  return (
    <div className="space-y-6">
      <BeforeAfterCard
        title="Headline"
        before={original.headline}
        after={result.optimizedHeadline}
        maxChars={LINKEDIN_HEADLINE_MAX}
      />

      <BeforeAfterCard
        title="About / Summary"
        before={original.about}
        after={result.optimizedAbout}
        maxChars={LINKEDIN_ABOUT_MAX}
      />

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
          <h3 className="font-display text-sm font-semibold text-white">
            Suggested Skills to Add
          </h3>
          <button
            type="button"
            onClick={copyAcceptedSkills}
            disabled={acceptedSkills.size === 0}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/60 hover:text-white disabled:opacity-40"
          >
            {copiedSkills ? (
              <>
                <Check className="h-3.5 w-3.5 text-accent-teal" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Copy accepted
              </>
            )}
          </button>
        </div>
        <div className="flex flex-wrap gap-2 p-5">
          {result.suggestedSkills.map((skill) => {
            const accepted = acceptedSkills.has(skill);
            return (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-all ${
                  accepted
                    ? "border-accent-teal/50 bg-accent-teal/15 text-accent-teal"
                    : "border-white/15 bg-white/5 text-white/50"
                }`}
              >
                <Plus
                  className={`h-3 w-3 ${accepted ? "rotate-45" : ""}`}
                />
                {skill}
              </button>
            );
          })}
        </div>
      </div>

      {result.optimizedExperience.map((exp, i) => {
        const orig = original.experience[i];
        const beforeBullets =
          orig?.bullets.filter(Boolean).join("\n") || "—";
        const afterBullets = exp.bullets.map((b) => `• ${b}`).join("\n");

        return (
          <BeforeAfterCard
            key={`${exp.company}-${exp.role}-${i}`}
            title={`Experience: ${exp.role} at ${exp.company}`}
            before={beforeBullets}
            after={afterBullets}
          />
        );
      })}
    </div>
  );
}
