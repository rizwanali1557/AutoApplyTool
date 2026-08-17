export type CoverLetterTone = "professional" | "enthusiastic" | "concise";

export interface CoverLetterFormData {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  companyName: string;
  jobTitle: string;
  hiringManager: string;
  jobDescription: string;
  background: string;
  tone: CoverLetterTone;
}

export interface GenerateCoverLetterRequest {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  companyName: string;
  jobTitle: string;
  hiringManager: string;
  jobDescription: string;
  background: string;
  tone: CoverLetterTone;
}

export interface GenerateCoverLetterResponse {
  coverLetter: string;
  subjectLine: string;
}

export const COVER_LETTER_DRAFT_KEY = "careershield-cover-letter-draft";
export const COVER_LETTER_RESULT_KEY = "careershield-cover-letter-result";

export const EMPTY_COVER_LETTER: CoverLetterFormData = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  companyName: "",
  jobTitle: "",
  hiringManager: "",
  jobDescription: "",
  background: "",
  tone: "professional",
};

export const TONE_OPTIONS: { id: CoverLetterTone; label: string; hint: string }[] =
  [
    {
      id: "professional",
      label: "Professional",
      hint: "Formal, confident, recruiter-ready",
    },
    {
      id: "enthusiastic",
      label: "Enthusiastic",
      hint: "Warm, motivated, culture-forward",
    },
    {
      id: "concise",
      label: "Concise",
      hint: "Short, punchy, under 300 words",
    },
  ];
