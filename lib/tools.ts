import {
  FileText,
  Linkedin,
  Mail,
  Bot,
  Users,
  Briefcase,
  BarChart3,
  Award,
  type LucideIcon,
} from "lucide-react";

export type AccentColor =
  | "indigo"
  | "blue"
  | "rose"
  | "violet"
  | "teal"
  | "amber"
  | "pink"
  | "orange";

export interface Tool {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accentColor: AccentColor;
  /** Bento grid sizing — larger cards for flagship features */
  colSpan?: 1 | 2;
  rowSpan?: 1 | 2;
  featured?: boolean;
}

export const tools: Tool[] = [
  {
    slug: "resume-builder",
    title: "AI Resume Builder",
    description:
      "Create ATS-friendly resumes tailored to each job in minutes.",
    icon: FileText,
    accentColor: "indigo",
    colSpan: 2,
    rowSpan: 2,
    featured: true,
  },
  {
    slug: "auto-apply",
    title: "AI Auto Apply",
    description:
      "Apply to matching roles automatically while you focus on prep.",
    icon: Bot,
    accentColor: "violet",
    colSpan: 2,
    rowSpan: 1,
    featured: true,
  },
  {
    slug: "linkedin-optimizer",
    title: "LinkedIn Optimizer",
    description:
      "Boost profile visibility with AI-powered headline and summary tips.",
    icon: Linkedin,
    accentColor: "blue",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    slug: "cover-letter",
    title: "AI Cover Letter",
    description:
      "Generate personalized cover letters for every application.",
    icon: Mail,
    accentColor: "rose",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    slug: "interview-prep",
    title: "Interview Preparation",
    description:
      "Practice with AI mock interviews and instant feedback.",
    icon: Users,
    accentColor: "teal",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    slug: "job-tracker",
    title: "Job Tracker",
    description:
      "Track applications, interviews, and offers in one place.",
    icon: Briefcase,
    accentColor: "amber",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    slug: "resume-analyzer",
    title: "Resume Analyzer",
    description:
      "Get instant ATS scores and actionable improvement tips.",
    icon: BarChart3,
    accentColor: "pink",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    slug: "skills-boost",
    title: "Skills Boost",
    description:
      "Personalized upskilling recommendations aligned to your target role.",
    icon: Award,
    accentColor: "orange",
    colSpan: 1,
    rowSpan: 1,
  },
];

/** Lookup a tool by slug — used on dynamic tool pages */
export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

/** Tailwind classes for each accent color (icon glow + hover halo) */
export const accentStyles: Record<
  AccentColor,
  { icon: string; glow: string; ring: string; text: string }
> = {
  indigo: {
    icon: "bg-accent-indigo/20 text-accent-indigo",
    glow: "group-hover:shadow-[0_0_40px_rgba(129,140,248,0.25)]",
    ring: "group-hover:ring-accent-indigo/30",
    text: "text-accent-indigo",
  },
  blue: {
    icon: "bg-accent-blue/20 text-accent-blue",
    glow: "group-hover:shadow-[0_0_40px_rgba(96,165,250,0.25)]",
    ring: "group-hover:ring-accent-blue/30",
    text: "text-accent-blue",
  },
  rose: {
    icon: "bg-accent-rose/20 text-accent-rose",
    glow: "group-hover:shadow-[0_0_40px_rgba(251,113,133,0.25)]",
    ring: "group-hover:ring-accent-rose/30",
    text: "text-accent-rose",
  },
  violet: {
    icon: "bg-accent-violet/20 text-accent-violet",
    glow: "group-hover:shadow-[0_0_40px_rgba(167,139,250,0.3)]",
    ring: "group-hover:ring-accent-violet/30",
    text: "text-accent-violet",
  },
  teal: {
    icon: "bg-accent-teal/20 text-accent-teal",
    glow: "group-hover:shadow-[0_0_40px_rgba(45,212,191,0.25)]",
    ring: "group-hover:ring-accent-teal/30",
    text: "text-accent-teal",
  },
  amber: {
    icon: "bg-accent-amber/20 text-accent-amber",
    glow: "group-hover:shadow-[0_0_40px_rgba(251,191,36,0.25)]",
    ring: "group-hover:ring-accent-amber/30",
    text: "text-accent-amber",
  },
  pink: {
    icon: "bg-accent-pink/20 text-accent-pink",
    glow: "group-hover:shadow-[0_0_40px_rgba(244,114,182,0.25)]",
    ring: "group-hover:ring-accent-pink/30",
    text: "text-accent-pink",
  },
  orange: {
    icon: "bg-accent-orange/20 text-accent-orange",
    glow: "group-hover:shadow-[0_0_40px_rgba(251,146,60,0.25)]",
    ring: "group-hover:ring-accent-orange/30",
    text: "text-accent-orange",
  },
};
