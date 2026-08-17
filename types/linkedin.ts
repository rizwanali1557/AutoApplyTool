export interface LinkedInExperienceEntry {
  id: string;
  company: string;
  role: string;
  bullets: string[];
}

export interface LinkedInProfileData {
  targetRole: string;
  headline: string;
  about: string;
  skills: string[];
  experience: LinkedInExperienceEntry[];
}

export interface OptimizeLinkedInRequest {
  targetRole: string;
  headline: string;
  about: string;
  skills: string[];
  experience: { company: string; role: string; bullets: string[] }[];
}

export interface OptimizeLinkedInResponse {
  optimizedHeadline: string;
  optimizedAbout: string;
  suggestedSkills: string[];
  optimizedExperience: { company: string; role: string; bullets: string[] }[];
}

export const LINKEDIN_HEADLINE_MAX = 220;
export const LINKEDIN_ABOUT_MAX = 2600;

export const LINKEDIN_DRAFT_KEY = "careershield-linkedin-draft";
export const LINKEDIN_RESULT_KEY = "careershield-linkedin-result";

export function createLinkedInExperience(): LinkedInExperienceEntry {
  return {
    id: crypto.randomUUID(),
    company: "",
    role: "",
    bullets: [],
  };
}

export const EMPTY_LINKEDIN_PROFILE: LinkedInProfileData = {
  targetRole: "",
  headline: "",
  about: "",
  skills: [],
  experience: [createLinkedInExperience()],
};
