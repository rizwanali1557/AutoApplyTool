"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BarChart3 } from "lucide-react";
import BackgroundOrbs from "@/components/BackgroundOrbs";
import ResumeAnalyzerForm from "@/components/resume-analyzer/ResumeAnalyzerForm";
import AnalysisResults from "@/components/resume-analyzer/AnalysisResults";
import {
  EMPTY_ANALYZER_INPUT,
  type ResumeAnalyzerInput,
  type AnalyzeResumeResponse,
} from "@/types/resume-analyzer";
import {
  useAnalyzerAutosave,
  loadAnalyzerInput,
  loadAnalyzerResult,
  saveAnalyzerResult,
} from "@/lib/resumeAnalyzerStorage";
import { analyzeResume } from "@/lib/resumeAnalyzerApi";

export default function ResumeAnalyzerPage() {
  const [data, setData] = useState<ResumeAnalyzerInput>(EMPTY_ANALYZER_INPUT);
  const [result, setResult] = useState<AnalyzeResumeResponse | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const { lastSaved } = useAnalyzerAutosave(data);

  useEffect(() => {
    const draft = loadAnalyzerInput();
    if (draft) setData(draft);
    setResult(loadAnalyzerResult());
    setHydrated(true);
  }, []);

  const handleAnalyze = async () => {
    if (data.resumeText.trim().length < 80) {
      setErrorMsg("Add more resume content before analyzing");
      setTimeout(() => setErrorMsg(null), 4000);
      return;
    }
    setAnalyzing(true);
    setErrorMsg(null);
    try {
      const analysis = await analyzeResume(data);
      setResult(analysis);
      saveAnalyzerResult(analysis);
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : "Analysis failed");
      setTimeout(() => setErrorMsg(null), 5000);
    } finally {
      setAnalyzing(false);
    }
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-deck">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-pink border-t-transparent" />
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
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-pink/20 text-accent-pink">
            <BarChart3 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-white md:text-3xl">
              Resume Analyzer
            </h1>
            <p className="text-xs text-white/40">
              {lastSaved
                ? `Saved ${lastSaved.toLocaleTimeString()}`
                : "Instant ATS scores & actionable improvement tips"}
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-accent-rose/30 bg-accent-rose/10 px-4 py-3 text-sm text-accent-rose">
            {errorMsg}
          </div>
        )}

        <div className="flex flex-col gap-6 lg:h-[calc(100vh-10rem)] lg:flex-row">
          <div className="flex min-h-[480px] flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl lg:w-[44%] lg:min-h-0 lg:p-6">
            <ResumeAnalyzerForm
              data={data}
              onChange={setData}
              onAnalyze={handleAnalyze}
              analyzing={analyzing}
            />
          </div>

          <div className="lg:w-[56%] lg:min-h-0">
            <AnalysisResults result={result} loading={analyzing} />
          </div>
        </div>
      </div>
    </main>
  );
}
