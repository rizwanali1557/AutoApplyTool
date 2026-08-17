/** Browser Web Speech API helpers for mock interview voice mode */

export type VoicePhase = "idle" | "speaking" | "listening" | "processing";

export function isSpeechSupported(): {
  tts: boolean;
  stt: boolean;
} {
  if (typeof window === "undefined") return { tts: false, stt: false };
  const stt =
    "SpeechRecognition" in window ||
    "webkitSpeechRecognition" in window;
  return { tts: "speechSynthesis" in window, stt: !!stt };
}

export function stopSpeaking(): void {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  options?: { onStart?: () => void; onEnd?: () => void; onError?: () => void }
): void {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    options?.onError?.();
    return;
  }

  stopSpeaking();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.92;
  utterance.pitch = 1;
  utterance.volume = 1;

  const voices = window.speechSynthesis.getVoices();
  const en =
    voices.find((v) => v.lang.startsWith("en") && v.name.includes("Google")) ??
    voices.find((v) => v.lang.startsWith("en")) ??
    voices[0];
  if (en) utterance.voice = en;

  utterance.onstart = () => options?.onStart?.();
  utterance.onend = () => options?.onEnd?.();
  utterance.onerror = () => options?.onError?.();

  window.speechSynthesis.speak(utterance);
}

export function formatFeedbackForSpeech(feedback: {
  score: number;
  strengths: string[];
  improvements: string[];
  starTip: string;
}): string {
  const parts = [
    `You scored ${feedback.score} out of 10.`,
    feedback.strengths[0] ? `Strength: ${feedback.strengths[0]}.` : "",
    feedback.improvements[0]
      ? `Try to improve: ${feedback.improvements[0]}.`
      : "",
    feedback.starTip ? feedback.starTip : "",
  ].filter(Boolean);
  return parts.join(" ");
}

type RecognitionInstance = {
  start: () => void;
  stop: () => void;
  abort: () => void;
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
};

export function createRecognizer(handlers: {
  onTranscript: (text: string, isFinal: boolean) => void;
  onError?: (message: string) => void;
  onEnd?: () => void;
}): RecognitionInstance | null {
  if (typeof window === "undefined") return null;

  const SR =
    (window as unknown as { SpeechRecognition?: new () => RecognitionInstance })
      .SpeechRecognition ??
    (window as unknown as { webkitSpeechRecognition?: new () => RecognitionInstance })
      .webkitSpeechRecognition;

  if (!SR) return null;

  const recognition = new SR();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = "en-US";

  recognition.onresult = (event: SpeechRecognitionEvent) => {
    let interim = "";
    let final = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const t = event.results[i][0].transcript;
      if (event.results[i].isFinal) final += t;
      else interim += t;
    }
    if (final) handlers.onTranscript(final.trim(), true);
    else if (interim) handlers.onTranscript(interim.trim(), false);
  };

  recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
    if (event.error !== "aborted") {
      handlers.onError?.(event.error);
    }
  };

  recognition.onend = () => handlers.onEnd?.();

  return recognition;
}

// Ensure voices load (Chrome loads async)
if (typeof window !== "undefined" && window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}
