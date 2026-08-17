export type TemplateItem = {
  id: string;
  title: string;
  description: string;
  category: "resume" | "cover-letter" | "linkedin";
  badge?: string;
  href: string;
  accent: string;
  preview: "minimal" | "classic" | "sidebar" | "ats";
};

export const templates: TemplateItem[] = [
  {
    id: "modern-minimal",
    title: "Modern Minimal",
    description:
      "Clean sans-serif layout with indigo accents. Perfect for tech and creative roles.",
    category: "resume",
    href: "/tools/resume-builder",
    accent: "from-indigo-500/20 to-violet-500/20",
    preview: "minimal",
  },
  {
    id: "classic-professional",
    title: "Classic Professional",
    description:
      "Traditional serif typography for corporate, finance, and executive positions.",
    category: "resume",
    href: "/tools/resume-builder",
    accent: "from-gray-500/20 to-slate-500/20",
    preview: "classic",
  },
  {
    id: "bold-two-column",
    title: "Bold Two-Column",
    description:
      "Sidebar layout with skills and contact on the left. Stands out visually.",
    category: "resume",
    href: "/tools/resume-builder",
    accent: "from-teal-500/20 to-slate-600/20",
    preview: "sidebar",
  },
  {
    id: "compact-ats",
    title: "Compact ATS-Safe",
    description:
      "Plain, parser-friendly format designed to pass automated screening systems.",
    category: "resume",
    badge: "Best for ATS",
    href: "/tools/resume-builder",
    accent: "from-amber-500/20 to-orange-500/20",
    preview: "ats",
  },
  {
    id: "cover-standard",
    title: "Standard Cover Letter",
    description:
      "Professional three-paragraph cover letter structure with AI personalization.",
    category: "cover-letter",
    badge: "Coming soon",
    href: "/tools/cover-letter",
    accent: "from-rose-500/20 to-pink-500/20",
    preview: "minimal",
  },
  {
    id: "cover-creative",
    title: "Creative Cover Letter",
    description:
      "Bold opening hook for startups and design-forward companies.",
    category: "cover-letter",
    badge: "Coming soon",
    href: "/tools/cover-letter",
    accent: "from-cyan-500/20 to-blue-500/20",
    preview: "classic",
  },
  {
    id: "linkedin-headline",
    title: "LinkedIn Headline Pack",
    description:
      "10 AI-crafted headline formulas tailored to your target role.",
    category: "linkedin",
    badge: "Coming soon",
    href: "/tools/linkedin-optimizer",
    accent: "from-blue-500/20 to-indigo-500/20",
    preview: "sidebar",
  },
  {
    id: "linkedin-about",
    title: "About Section Template",
    description:
      "Story-driven About section that boosts profile views and recruiter reach.",
    category: "linkedin",
    badge: "Coming soon",
    href: "/tools/linkedin-optimizer",
    accent: "from-violet-500/20 to-purple-500/20",
    preview: "ats",
  },
];

export const templateCategories = [
  { id: "all", label: "All Templates" },
  { id: "resume", label: "Resume" },
  { id: "cover-letter", label: "Cover Letter" },
  { id: "linkedin", label: "LinkedIn" },
] as const;
