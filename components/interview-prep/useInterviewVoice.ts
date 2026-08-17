"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  createRecognizer,
  formatFeedbackForSpeech,
  isSpeechSupported,
  speakText,
  stopSpeaking,
  type VoicePhase,
} from "@/lib/interviewVoice";
import type { InterviewFeedback } from "@/types/interview-prep";

export function useInterviewVoice(voiceEnabled: boolean) {
  const [phase, setPhase] = useState<VoicePhase>("idle");
  const [supported, setSupported] = useState({ tts: false, stt: false });
  const recognitionRef = useRef<ReturnType<typeof createRecognizer>>(null);
  const speakingRef = useRef(false);

  useEffect(() => {
    setSupported(isSpeechSupported());
    return () => {
      stopSpeaking();
      recognitionRef.current?.abort();
    };
  }, []);

  const speak = useCallback(
    (text: string, onDone?: () => void) => {
      if (!voiceEnabled || !text.trim()) {
        onDone?.();
        return;
      }
      setPhase("speaking");
      speakingRef.current = true;
      speakText(text, {
        onEnd: () => {
          speakingRef.current = false;
          setPhase("idle");
          onDone?.();
        },
        onError: () => {
          speakingRef.current = false;
          setPhase("idle");
          onDone?.();
        },
      });
    },
    [voiceEnabled]
  );

  const speakQuestion = useCallback(
    (question: string, onDone?: () => void) => {
      speak(`Question. ${question}`, onDone);
    },
    [speak]
  );

  const speakFeedback = useCallback(
    (feedback: InterviewFeedback, onDone?: () => void) => {
      speak(formatFeedbackForSpeech(feedback), onDone);
    },
    [speak]
  );

  const startListening = useCallback(
    (onTranscript: (text: string, append: boolean) => void) => {
      if (!voiceEnabled || !supported.stt) return;

      recognitionRef.current?.abort();
      recognitionRef.current = createRecognizer({
        onTranscript: (text, isFinal) => {
          onTranscript(text, isFinal);
        },
        onError: () => setPhase("idle"),
        onEnd: () => setPhase("idle"),
      });

      if (!recognitionRef.current) return;

      setPhase("listening");
      try {
        recognitionRef.current.start();
      } catch {
        setPhase("idle");
      }
    },
    [voiceEnabled, supported.stt]
  );

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setPhase("idle");
  }, []);

  const setProcessing = useCallback(() => setPhase("processing"), []);

  return {
    phase,
    supported,
    speakQuestion,
    speakFeedback,
    speak,
    startListening,
    stopListening,
    stopSpeaking: () => {
      stopSpeaking();
      setPhase("idle");
    },
    setProcessing,
  };
}
