"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  Send,
  Star,
  TrendingUp,
  AlertCircle,
  Trophy,
  Mic,
  MicOff,
  Volume2,
  Loader2,
  Radio,
} from "lucide-react";
import { useEffect, useRef } from "react";
import type { InterviewSession, InterviewTurn } from "@/types/interview-prep";
import { useInterviewVoice } from "./useInterviewVoice";
import type { VoicePhase } from "@/lib/interviewVoice";
import SessionScoreReport from "./SessionScoreReport";

interface Props {
  session: InterviewSession;
  currentAnswer: string;
  onAnswerChange: (v: string) => void;
  onSubmitAnswer: () => void;
  submitting: boolean;
  loadingSummary: boolean;
  voiceEnabled: boolean;
}

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 8
      ? "text-accent-teal border-accent-teal/40 bg-accent-teal/10"
      : score >= 6
        ? "text-accent-amber border-accent-amber/40 bg-accent-amber/10"
        : "text-accent-rose border-accent-rose/40 bg-accent-rose/10";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${color}`}
    >
      <Star className="h-3 w-3" />
      {score}/10
    </span>
  );
}

function PhaseBanner({ phase }: { phase: VoicePhase }) {
  const map: Record<VoicePhase, { label: string; color: string }> = {
    idle: { label: "Your turn — answer the question", color: "text-white/50" },
    speaking: {
      label: "Interviewer is speaking…",
      color: "text-accent-violet",
    },
    listening: {
      label: "Listening — speak your answer",
      color: "text-accent-teal",
    },
    processing: {
      label: "Evaluating your answer…",
      color: "text-accent-amber",
    },
  };
  const { label, color } = map[phase];
  return (
    <div
      className={`flex items-center justify-center gap-2 text-xs font-medium ${color}`}
    >
      {(phase === "speaking" || phase === "listening" || phase === "processing") && (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-40" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
        </span>
      )}
      {phase === "listening" && <Mic className="h-3.5 w-3.5" />}
      {phase === "speaking" && <Volume2 className="h-3.5 w-3.5" />}
      {phase === "processing" && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
      {label}
    </div>
  );
}

function FeedbackCard({ feedback }: { feedback: InterviewTurn["feedback"] }) {
  if (!feedback) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-accent-teal/20 bg-accent-teal/5 p-4"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-accent-teal">
          Instant feedback
        </span>
        <ScoreBadge score={feedback.score} />
      </div>
      {feedback.strengths.length > 0 && (
        <div className="mb-3">
          <p className="mb-1 flex items-center gap-1 text-[10px] uppercase text-white/40">
            <TrendingUp className="h-3 w-3" /> Strengths
          </p>
          <ul className="space-y-1">
            {feedback.strengths.map((s) => (
              <li key={s} className="text-xs text-white/70">
                • {s}
              </li>
            ))}
          </ul>
        </div>
      )}
      {feedback.improvements.length > 0 && (
        <div className="mb-3">
          <p className="mb-1 flex items-center gap-1 text-[10px] uppercase text-white/40">
            <AlertCircle className="h-3 w-3" /> Improve
          </p>
          <ul className="space-y-1">
            {feedback.improvements.map((s) => (
              <li key={s} className="text-xs text-white/70">
                • {s}
              </li>
            ))}
          </ul>
        </div>
      )}
      {feedback.starTip && (
        <p className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/60">
          💡 {feedback.starTip}
        </p>
      )}
    </motion.div>
  );
}

export default function InterviewSessionPanel({
  session,
  currentAnswer,
  onAnswerChange,
  onSubmitAnswer,
  submitting,
  loadingSummary,
  voiceEnabled,
}: Props) {
  const voice = useInterviewVoice(voiceEnabled);
  const lastSpokenQuestionRef = useRef<string>("");
  const lastFeedbackIdRef = useRef<string>("");
  const answerRef = useRef(currentAnswer);
  answerRef.current = currentAnswer;

  const activeTurn = session.turns[session.turns.length - 1];
  const completedTurns = session.turns.filter((t) => t.feedback);
  const latestFeedback = completedTurns[completedTurns.length - 1];
  const progress =
    session.setup.questionCount > 0
      ? Math.round(
          (completedTurns.length / session.setup.questionCount) * 100
        )
      : 0;

  const waitingForAnswer = activeTurn && !activeTurn.feedback;
  const showLatestFeedback =
    latestFeedback?.feedback &&
    activeTurn?.feedback &&
    latestFeedback.id === activeTurn.id;

  // Speak new question aloud, then open mic
  useEffect(() => {
    if (session.status !== "active" || !waitingForAnswer || !activeTurn) return;
    if (lastSpokenQuestionRef.current === activeTurn.id) return;

    lastSpokenQuestionRef.current = activeTurn.id;
    voice.speakQuestion(activeTurn.question, () => {
      if (voiceEnabled && voice.supported.stt) {
        voice.startListening((text, isFinal) => {
          if (isFinal) {
            onAnswerChange(
              answerRef.current
                ? `${answerRef.current} ${text}`.trim()
                : text
            );
          } else {
            onAnswerChange(text);
          }
        });
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTurn?.id, session.status, waitingForAnswer]);

  // Speak feedback aloud when it arrives
  useEffect(() => {
    if (!showLatestFeedback || !latestFeedback?.feedback) return;
    if (lastFeedbackIdRef.current === latestFeedback.id) return;
    lastFeedbackIdRef.current = latestFeedback.id;
    voice.stopListening();
    voice.speakFeedback(latestFeedback.feedback);
  }, [showLatestFeedback, latestFeedback, voice]);

  useEffect(() => {
    if (submitting) voice.setProcessing();
  }, [submitting, voice]);

  const toggleMic = () => {
    if (voice.phase === "listening") {
      voice.stopListening();
    } else {
      voice.stopSpeaking();
      voice.startListening((text, isFinal) => {
        if (isFinal) {
          onAnswerChange(
            answerRef.current
              ? `${answerRef.current} ${text}`.trim()
              : text
          );
        } else {
          onAnswerChange(text);
        }
      });
    }
  };

  if (session.status === "idle") {
    return (
      <div className="flex h-full min-h-[480px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur-xl lg:min-h-0">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-teal/10 text-accent-teal">
          <MessageCircle className="h-8 w-8" />
        </div>
        <p className="font-display text-lg font-semibold text-white/70">
          Live mock interview room
        </p>
        <p className="mt-2 max-w-sm text-sm text-white/40">
          Enter your <strong className="text-white">target role</strong> on the
          left, enable voice mode, then click Start. The AI reads each question
          aloud you answer by speaking or typing and get instant feedback.
        </p>
        {!voice.supported.tts && (
          <p className="mt-4 text-xs text-accent-amber">
            Voice not supported in this browser — use Chrome for best results.
          </p>
        )}
      </div>
    );
  }

  if (session.status === "complete") {
    return (
      <div className="custom-scroll flex h-full min-h-[480px] flex-col overflow-y-auto rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl lg:min-h-0">
        <div className="border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-accent-teal" />
            <span className="font-display font-semibold text-white">
              Session complete
            </span>
          </div>
        </div>
        <div className="p-5">
          <SessionScoreReport
            turns={session.turns}
            overallScore={session.overallScore}
          />
          {loadingSummary ? (
            <div className="flex flex-col items-center gap-3 py-6">
              <Loader2 className="h-8 w-8 animate-spin text-accent-teal" />
              <p className="text-sm text-white/50">Building your session report…</p>
            </div>
          ) : (
            <>
              {session.summary && (
                <p className="mb-6 text-sm leading-relaxed text-white/70">
                  {session.summary}
                </p>
              )}
              {session.summaryTips && session.summaryTips.length > 0 && (
                <div className="rounded-xl border border-accent-teal/20 bg-accent-teal/5 p-4">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent-teal">
                    Next practice focus
                  </p>
                  <ul className="space-y-2">
                    {session.summaryTips.map((tip) => (
                      <li key={tip} className="text-sm text-white/70">
                        • {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-[480px] flex-col rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl lg:min-h-0">
      <div className="border-b border-white/10 px-5 py-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs text-white/40">
            Question {Math.min(completedTurns.length + 1, session.setup.questionCount)}{" "}
            of {session.setup.questionCount}
          </span>
          <span className="text-xs text-accent-teal">{progress}% done</span>
        </div>
        <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent-teal to-accent-violet transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <PhaseBanner phase={submitting ? "processing" : voice.phase} />
      </div>

      <div className="custom-scroll flex flex-1 flex-col overflow-y-auto p-5">
        {/* Live interviewer avatar pulse when speaking */}
        <div className="mb-6 flex flex-col items-center">
          <div
            className={`relative flex h-20 w-20 items-center justify-center rounded-full border-2 ${
              voice.phase === "speaking"
                ? "border-accent-violet/60 bg-accent-violet/10 shadow-[0_0_40px_rgba(167,139,250,0.3)]"
                : voice.phase === "listening"
                  ? "border-accent-teal/60 bg-accent-teal/10 shadow-[0_0_40px_rgba(45,212,191,0.3)]"
                  : "border-white/10 bg-white/5"
            }`}
          >
            {voice.phase === "speaking" ? (
              <Volume2 className="h-8 w-8 text-accent-violet" />
            ) : voice.phase === "listening" ? (
              <Radio className="h-8 w-8 animate-pulse text-accent-teal" />
            ) : (
              <MessageCircle className="h-8 w-8 text-white/40" />
            )}
          </div>
          <p className="mt-2 text-[10px] uppercase tracking-wider text-white/30">
            AI Interviewer
          </p>
        </div>

        <AnimatePresence mode="wait">
          {showLatestFeedback && latestFeedback?.feedback && !waitingForAnswer ? (
            <motion.div
              key={`fb-${latestFeedback.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <FeedbackCard feedback={latestFeedback.feedback} />
              <p className="mt-3 text-center text-xs text-white/40">
                Next question loading…
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {waitingForAnswer && activeTurn && (
          <motion.div
            key={activeTurn.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-4 rounded-xl border border-accent-violet/20 bg-accent-violet/5 p-4">
              <p className="mb-1 text-[10px] uppercase tracking-wider text-accent-violet">
                Current question
              </p>
              <p className="font-display text-lg font-semibold leading-snug text-white">
                {activeTurn.question}
              </p>
              {voiceEnabled && (
                <button
                  type="button"
                  onClick={() => voice.speakQuestion(activeTurn.question)}
                  className="mt-2 inline-flex items-center gap-1 text-xs text-accent-violet hover:underline"
                >
                  <Volume2 className="h-3 w-3" /> Replay question
                </button>
              )}
            </div>

            <div className="mb-3 flex items-center justify-between">
              <label className="text-xs font-medium text-white/50">
                Your answer
              </label>
              {voiceEnabled && voice.supported.stt && (
                <button
                  type="button"
                  onClick={toggleMic}
                  disabled={submitting || voice.phase === "speaking"}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                    voice.phase === "listening"
                      ? "bg-accent-teal text-white shadow-[0_0_20px_rgba(45,212,191,0.4)]"
                      : "border border-white/10 bg-white/5 text-white/60 hover:text-white"
                  }`}
                >
                  {voice.phase === "listening" ? (
                    <>
                      <MicOff className="h-3.5 w-3.5" /> Stop mic
                    </>
                  ) : (
                    <>
                      <Mic className="h-3.5 w-3.5" /> Speak answer
                    </>
                  )}
                </button>
              )}
            </div>

            <textarea
              className={`w-full min-h-[120px] rounded-xl border px-4 py-3 text-sm text-white outline-none transition-all ${
                voice.phase === "listening"
                  ? "border-accent-teal/50 bg-accent-teal/5 ring-1 ring-accent-teal/30"
                  : "border-white/10 bg-white/5 focus:border-accent-teal/50 focus:ring-1 focus:ring-accent-teal/30"
              }`}
              value={currentAnswer}
              onChange={(e) => onAnswerChange(e.target.value)}
              placeholder={
                voiceEnabled
                  ? "Speak into the mic or type your answer here…"
                  : "Type your answer as you would in a real interview…"
              }
              disabled={submitting}
            />

            <button
              type="button"
              onClick={() => {
                voice.stopListening();
                voice.stopSpeaking();
                onSubmitAnswer();
              }}
              disabled={submitting || !currentAnswer.trim()}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-teal to-accent-violet py-3.5 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-40"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Getting feedback…
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Submit & get feedback
                </>
              )}
            </button>
          </motion.div>
        )}

        {completedTurns.length > 1 && (
          <div className="mt-6 border-t border-white/10 pt-4">
            <p className="mb-2 text-[10px] uppercase text-white/30">
              Previous Q&A
            </p>
            {completedTurns.slice(0, -1).map((turn, i) => (
              <div
                key={turn.id}
                className="mb-3 rounded-lg border border-white/5 bg-white/[0.02] p-3"
              >
                <p className="text-xs text-white/50">
                  Q{i + 1}: {turn.question.slice(0, 80)}…
                </p>
                {turn.feedback && (
                  <ScoreBadge score={turn.feedback.score} />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {voiceEnabled && !voice.supported.stt && (
        <div className="border-t border-white/10 px-4 py-2 text-center text-[10px] text-accent-amber">
          Mic unavailable — type your answers. Use Chrome for voice input.
        </div>
      )}
    </div>
  );
}
