export type PersonalInfo = {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  website?: string;
};

export type ExperienceEntry = {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
};

export type EducationEntry = {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
  gpa?: string;
};

export type ProjectEntry = {
  id: string;
  title: string;
  description: string;
};

export type ResumeData = {
  personalInfo: PersonalInfo;
  summary: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: string[];
  projects: ProjectEntry[];
};

export type TemplateId =
  | "modern-minimal"
  | "classic-professional"
  | "bold-two-column"
  | "compact-ats";

export type PolishMode = "summary" | "experience" | "skills" | "full";

export const EMPTY_RESUME: ResumeData = {
  personalInfo: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    website: "",
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  projects: [],
};

export function createExperience(): ExperienceEntry {
  return {
    id: crypto.randomUUID(),
    company: "",
    role: "",
    location: "",
    startDate: "",
    endDate: "",
    current: false,
    bullets: [""],
  };
}

export function createEducation(): EducationEntry {
  return {
    id: crypto.randomUUID(),
    institution: "",
    degree: "",
    field: "",
    startYear: "",
    endYear: "",
    gpa: "",
  };
}

export function createProject(): ProjectEntry {
  return {
    id: crypto.randomUUID(),
    title: "",
    description: "",
  };
}
