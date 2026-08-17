"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Users } from "lucide-react";
import BackgroundOrbs from "@/components/BackgroundOrbs";
import InterviewSetupForm from "@/components/interview-prep/InterviewSetupForm";
import InterviewSessionPanel from "@/components/interview-prep/InterviewSessionPanel";
import {
  EMPTY_INTERVIEW_SETUP,
  EMPTY_SESSION,
  createTurn,
  type InterviewSetup,
  type InterviewSession,
} from "@/types/interview-prep";
import {
  useInterviewSetupAutosave,
  loadInterviewSetup,
  saveInterviewSession,
  loadInterviewSession,
  clearInterviewSession,
} from "@/lib/interviewPrepStorage";
import {
  callInterviewPrep,
  validateInterviewSetup,
} from "@/lib/interviewPrepApi";

function normalizeSetup(raw: InterviewSetup | null): InterviewSetup {
  if (!raw) return { ...EMPTY_INTERVIEW_SETUP };
  return { ...EMPTY_INTERVIEW_SETUP, ...raw, voiceEnabled: raw.voiceEnabled ?? true };
}

export default function InterviewPrepPage() {
  const [setup, setSetup] = useState<InterviewSetup>(EMPTY_INTERVIEW_SETUP);
  const [session, setSession] = useState<InterviewSession>(EMPTY_SESSION);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const { lastSaved } = useInterviewSetupAutosave(setup);

  useEffect(() => {
    setSetup(normalizeSetup(loadInterviewSetup()));

    const savedSession = loadInterviewSession();
    if (savedSession?.status === "active") {
      setSession(savedSession);
      const last = savedSession.turns[savedSession.turns.length - 1];
      if (last && !last.feedback) setCurrentAnswer(last.answer || "");
    } else if (savedSession?.status === "complete") {
      setSession(savedSession);
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (session.status !== "idle") {
      saveInterviewSession(session);
    }
  }, [session]);

  const handleSetupChange = (next: InterviewSetup) => {
    setSetup(next);
    if (session.status !== "idle") {
      setSession((s) => ({ ...s, setup: next }));
    }
  };

  const handleError = (msg: string) => {
    setErrorMsg(msg);
    setTimeout(() => setErrorMsg(null), 5000);
  };

  const handleStart = async () => {
    const errs = validateInterviewSetup(setup);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      handleError("Target role required — scroll up and fill it in first");
      return;
    }

    setStarting(true);
    setErrorMsg(null);
    clearInterviewSession();
    setCurrentAnswer("");

    try {
      const res = await callInterviewPrep({ mode: "start", setup });
      if (res.mode !== "start") throw new Error("Unexpected response");

      setSession({
        setup,
        turns: [createTurn(res.question)],
        status: "active",
      });
    } catch (e) {
      handleError(e instanceof Error ? e.message : "Failed to start");
    } finally {
      setStarting(false);
    }
  };

  const handleReset = () => {
    clearInterviewSession();
    setSession(EMPTY_SESSION);
    setCurrentAnswer("");
    setLoadingSummary(false);
  };

  const handleSubmitAnswer = async () => {
    if (!currentAnswer.trim()) return;

    const turns = [...session.turns];
    const idx = turns.length - 1;
    turns[idx] = { ...turns[idx], answer: currentAnswer.trim() };

    setSubmitting(true);
    try {
      const res = await callInterviewPrep({
        mode: "feedback",
        setup: session.setup,
        turns,
        currentAnswer: currentAnswer.trim(),
      });

      if (res.mode !== "feedback") throw new Error("Unexpected response");

      turns[idx] = { ...turns[idx], feedback: res.feedback };

      if (res.isComplete) {
        setSession({ setup: session.setup, turns, status: "complete" });
        setCurrentAnswer("");
        setLoadingSummary(true);

        const summaryRes = await callInterviewPrep({
          mode: "summary",
          setup: session.setup,
          turns,
        });

        if (summaryRes.mode === "summary") {
          setSession({
            setup: session.setup,
            turns,
            status: "complete",
            summary: summaryRes.summary,
            summaryTips: summaryRes.tips,
            overallScore: summaryRes.overallScore,
          });
        }
        setLoadingSummary(false);
      } else if (res.nextQuestion) {
        // Brief pause so feedback is visible/heard before next question
        setSession({ setup: session.setup, turns, status: "active" });
        setTimeout(() => {
          setSession({
            setup: session.setup,
            turns: [...turns, createTurn(res.nextQuestion!)],
            status: "active",
          });
          setCurrentAnswer("");
        }, 2500);
      } else {
        setSession({ setup: session.setup, turns, status: "active" });
      }
    } catch (e) {
      handleError(e instanceof Error ? e.message : "Feedback failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-deck">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-teal border-t-transparent" />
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
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-teal/20 text-accent-teal">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-white md:text-3xl">
              Interview Preparation
            </h1>
            <p className="text-xs text-white/40">
              Voice mock interviews · questions, practice & feedback together
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-accent-rose/30 bg-accent-rose/10 px-4 py-3 text-sm text-accent-rose">
            {errorMsg}
          </div>
        )}

        <div className="flex flex-col gap-6 lg:h-[calc(100vh-10rem)] lg:flex-row">
          <div className="flex min-h-[400px] flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl lg:w-[38%] lg:min-h-0 lg:p-6">
            <InterviewSetupForm
              setup={setup}
              onChange={handleSetupChange}
              errors={errors}
              onStart={handleStart}
              onReset={handleReset}
              starting={starting}
              sessionActive={session.status === "active"}
            />
          </div>

          <div className="lg:w-[62%] lg:min-h-0">
            <InterviewSessionPanel
              session={session}
              currentAnswer={currentAnswer}
              onAnswerChange={setCurrentAnswer}
              onSubmitAnswer={handleSubmitAnswer}
              submitting={submitting}
              loadingSummary={loadingSummary}
              voiceEnabled={setup.voiceEnabled}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
