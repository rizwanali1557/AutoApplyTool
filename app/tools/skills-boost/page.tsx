"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Award } from "lucide-react";
import BackgroundOrbs from "@/components/BackgroundOrbs";
import SkillsBoostForm from "@/components/skills-boost/SkillsBoostForm";
import SkillsBoostResults from "@/components/skills-boost/SkillsBoostResults";
import {
  EMPTY_SKILLS_BOOST_INPUT,
  type SkillsBoostInput,
  type SkillsBoostResponse,
} from "@/types/skills-boost";
import {
  useSkillsBoostAutosave,
  loadSkillsBoostInput,
  loadSkillsBoostResult,
  saveSkillsBoostResult,
} from "@/lib/skillsBoostStorage";
import {
  generateSkillsPlan,
  validateSkillsBoostInput,
} from "@/lib/skillsBoostApi";

export default function SkillsBoostPage() {
  const [data, setData] = useState<SkillsBoostInput>(EMPTY_SKILLS_BOOST_INPUT);
  const [result, setResult] = useState<SkillsBoostResponse | null>(null);
  const [generating, setGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const { lastSaved } = useSkillsBoostAutosave(data);

  useEffect(() => {
    const draft = loadSkillsBoostInput();
    if (draft) setData({ ...EMPTY_SKILLS_BOOST_INPUT, ...draft });
    setResult(loadSkillsBoostResult());
    setHydrated(true);
  }, []);

  const handleGenerate = async () => {
    const validationError = validateSkillsBoostInput(data);
    if (validationError) {
      setErrorMsg(validationError);
      setTimeout(() => setErrorMsg(null), 4000);
      return;
    }

    setGenerating(true);
    setErrorMsg(null);
    try {
      const plan = await generateSkillsPlan(data);
      setResult(plan);
      saveSkillsBoostResult(plan);
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : "Plan generation failed");
      setTimeout(() => setErrorMsg(null), 5000);
    } finally {
      setGenerating(false);
    }
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-deck">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-orange border-t-transparent" />
      </div>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <BackgroundOrbs />
      <div className="relative z-10 mx-auto max-w-[1600px] px-4 py-8 md:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-orange/20 text-accent-orange">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-white md:text-3xl">
              Skills Boost
            </h1>
            <p className="text-xs text-white/40">
              {lastSaved
                ? `Saved ${lastSaved.toLocaleTimeString()}`
                : "Personalized upskilling aligned to your target role"}
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-accent-rose/30 bg-accent-rose/10 px-4 py-3 text-sm text-accent-rose">
            {errorMsg}
          </div>
        )}

        <div className="flex flex-col gap-6 lg:h-[calc(100vh-10rem)] lg:flex-row">
          <div className="flex min-h-[520px] flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl lg:w-[44%] lg:min-h-0 lg:p-6">
            <SkillsBoostForm
              data={data}
              onChange={setData}
              onGenerate={handleGenerate}
              generating={generating}
            />
          </div>

          <div className="lg:w-[56%] lg:min-h-0">
            <SkillsBoostResults result={result} loading={generating} />
          </div>
        </div>
      </div>
    </main>
  );
}
