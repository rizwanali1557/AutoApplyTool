export type ResourceItem = {
  id: string;
  title: string;
  description: string;
  category: "guides" | "checklists" | "interviews" | "job-search";
  readTime: string;
  badge?: string;
  href?: string;
};

export const resources: ResourceItem[] = [
  {
    id: "ats-guide",
    title: "The Complete ATS Resume Guide",
    description:
      "Learn how applicant tracking systems parse resumes and the 12 rules that get you past the bots.",
    category: "guides",
    readTime: "8 min read",
    href: "/resources/ats-guide",
  },
  {
    id: "layoff-prep",
    title: "Layoff-Proof Your Career in 30 Days",
    description:
      "A week-by-week action plan to build skills, network, and stay market-ready before you need to.",
    category: "guides",
    readTime: "12 min read",
    href: "/resources/layoff-prep",
  },
  {
    id: "interview-star",
    title: "STAR Method Cheat Sheet",
    description:
      "Structure behavioral interview answers that impress hiring managers every time.",
    category: "interviews",
    readTime: "5 min read",
    href: "/resources/interview-star",
  },
  {
    id: "salary-negotiate",
    title: "Salary Negotiation Scripts",
    description:
      "Word-for-word scripts for counter-offers, benefits negotiation, and saying no gracefully.",
    category: "job-search",
    readTime: "6 min read",
    badge: "Popular",
    href: "/resources/salary-negotiate",
  },
  {
    id: "linkedin-keywords",
    title: "LinkedIn Keyword Optimizer",
    description:
      "Find the exact keywords recruiters search for in your industry and where to place them.",
    category: "job-search",
    readTime: "7 min read",
    href: "/resources/linkedin-keywords",
  },
  {
    id: "resume-checklist",
    title: "Pre-Apply Resume Checklist",
    description:
      "20-point checklist to run before every application — catches 90% of common mistakes.",
    category: "checklists",
    readTime: "3 min read",
    href: "/tools/resume-builder",
  },
  {
    id: "mock-interview",
    title: "AI Mock Interview Prep Kit",
    description:
      "50 common questions by role with AI feedback prompts — practice before the real thing.",
    category: "interviews",
    readTime: "10 min read",
    badge: "New",
    href: "/tools/interview-prep",
  },
  {
    id: "auto-apply-guide",
    title: "Smart Auto-Apply Strategy",
    description:
      "How to configure filters, daily limits, and follow-ups so auto-apply works for you, not against you.",
    category: "job-search",
    readTime: "9 min read",
    href: "/tools/auto-apply",
  },
  {
    id: "networking-cold",
    title: "Cold Outreach Templates",
    description:
      "LinkedIn and email templates that get responses from hiring managers and recruiters.",
    category: "guides",
    readTime: "5 min read",
    badge: "Coming soon",
    href: "#",
  },
];

export const resourceCategories = [
  { id: "all", label: "All" },
  { id: "guides", label: "Guides" },
  { id: "checklists", label: "Checklists" },
  { id: "interviews", label: "Interviews" },
  { id: "job-search", label: "Job Search" },
] as const;
