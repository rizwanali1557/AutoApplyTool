export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
}

export const jobOpenings: JobOpening[] = [
  {
    id: "senior-fullstack",
    title: "Senior Full-Stack Engineer",
    department: "Engineering",
    location: "Remote · US & EU",
    type: "Full-time",
    description:
      "Build AI-powered career tools with Next.js, TypeScript, and modern LLM APIs. You'll own features end-to-end from API design to polished UI.",
  },
  {
    id: "product-designer",
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    description:
      "Shape intuitive experiences for job seekers under pressure. Strong systems thinking, dark-mode craft, and portfolio showing complex workflows.",
  },
  {
    id: "content-marketing",
    title: "Content Marketing Lead",
    department: "Marketing",
    location: "Remote · Americas",
    type: "Full-time",
    description:
      "Own SEO content, career guides, and product storytelling. Experience in B2C SaaS and understanding of job-search audience pain points.",
  },
  {
    id: "customer-success",
    title: "Customer Success Manager",
    department: "Operations",
    location: "Remote",
    type: "Full-time",
    description:
      "Help users get value from the full toolkit — onboarding, feedback loops, and community. Empathy for career transitions is essential.",
  },
];

export const companyValues = [
  {
    title: "User-first under pressure",
    text: "Job seekers don't have time for fluff. Every feature must earn its place in a real workflow.",
  },
  {
    title: "Honest AI",
    text: "We build tools that augment people — clear about limits, never fabricating experience or credentials.",
  },
  {
    title: "Ship and learn",
    text: "Small iterations, measurable impact. We prefer live feedback over perfect plans.",
  },
  {
    title: "Remote by default",
    text: "Async-friendly culture, written clarity, and respect for deep work across time zones.",
  },
];

export const benefits = [
  "Competitive salary & equity",
  "Flexible remote work",
  "Learning stipend ($1,500/yr)",
  "Health & wellness support",
  "Generous PTO",
  "Latest hardware setup",
];
