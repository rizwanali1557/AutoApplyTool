export type InterviewType = "behavioral" | "technical" | "mixed";

export interface InterviewSetup {
  targetRole: string;
  company: string;
  interviewType: InterviewType;
  questionCount: number;
  voiceEnabled: boolean;
}

export interface InterviewFeedback {
  score: number;
  strengths: string[];
  improvements: string[];
  starTip: string;
}

export interface InterviewTurn {
  id: string;
  question: string;
  answer: string;
  feedback?: InterviewFeedback;
}

export interface InterviewSession {
  setup: InterviewSetup;
  turns: InterviewTurn[];
  status: "idle" | "active" | "complete";
  summary?: string;
  summaryTips?: string[];
  overallScore?: number;
}

export type InterviewPrepRequest =
  | {
      mode: "start";
      setup: InterviewSetup;
    }
  | {
      mode: "feedback";
      setup: InterviewSetup;
      turns: InterviewTurn[];
      currentAnswer: string;
    }
  | {
      mode: "summary";
      setup: InterviewSetup;
      turns: InterviewTurn[];
    };

export type InterviewPrepResponse =
  | {
      mode: "start";
      question: string;
      questionNumber: number;
      totalQuestions: number;
    }
  | {
      mode: "feedback";
      feedback: InterviewFeedback;
      nextQuestion: string | null;
      questionNumber: number;
      totalQuestions: number;
      isComplete: boolean;
    }
  | {
      mode: "summary";
      summary: string;
      tips: string[];
      overallScore: number;
    };

export const INTERVIEW_SETUP_KEY = "careershield-interview-setup";
export const INTERVIEW_SESSION_KEY = "careershield-interview-session";

export const EMPTY_INTERVIEW_SETUP: InterviewSetup = {
  targetRole: "",
  company: "",
  interviewType: "behavioral",
  questionCount: 5,
  voiceEnabled: true,
};

export const INTERVIEW_TYPE_OPTIONS: {
  id: InterviewType;
  label: string;
  hint: string;
}[] = [
  {
    id: "behavioral",
    label: "Behavioral",
    hint: "STAR method, leadership, teamwork",
  },
  {
    id: "technical",
    label: "Technical",
    hint: "Role-specific skills & problem-solving",
  },
  {
    id: "mixed",
    label: "Mixed",
    hint: "Behavioral + technical blend",
  },
];

export function createTurn(question: string): InterviewTurn {
  return {
    id: crypto.randomUUID(),
    question,
    answer: "",
  };
}

export const EMPTY_SESSION: InterviewSession = {
  setup: EMPTY_INTERVIEW_SETUP,
  turns: [],
  status: "idle",
};
