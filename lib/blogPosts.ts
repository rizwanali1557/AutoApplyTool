export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "ats-resume-checklist-2026",
    title: "The 2026 ATS Resume Checklist Every Job Seeker Needs",
    excerpt:
      "Eight formatting rules and keyword strategies that help your resume pass automated screens before a human ever sees it.",
    category: "Resume",
    readTime: "6 min read",
    date: "May 12, 2026",
    author: "CareerShield Team",
    content: [
      "Applicant tracking systems reject more resumes than hiring managers ever will. The good news: most failures come from fixable formatting and keyword gaps, not lack of experience.",
      "Start with a single-column layout, standard section headings (Experience, Education, Skills), and no tables or text boxes. ATS parsers struggle with multi-column designs and graphics-heavy templates.",
      "Mirror language from the job description naturally — don't keyword-stuff. If the posting asks for \"cross-functional stakeholder management,\" use that phrase if it's accurate, not a block of unrelated buzzwords.",
      "Quantify impact wherever possible. Numbers parse cleanly and signal seniority: revenue influenced, users served, latency reduced, team size led.",
      "Run your draft through an analyzer before you apply. Tools like CareerShield's Resume Analyzer flag section gaps, weak verbs, and missing keywords in minutes — not after fifty silent rejections.",
    ],
  },
  {
    slug: "mock-interview-framework",
    title: "A Mock Interview Framework That Actually Builds Confidence",
    excerpt:
      "How to structure practice sessions so you improve answers, not just memorize scripts.",
    category: "Interview",
    readTime: "5 min read",
    date: "April 28, 2026",
    author: "CareerShield Team",
    content: [
      "Most candidates rehearse answers in their head and call it preparation. Real confidence comes from spoken practice with feedback on structure, clarity, and relevance.",
      "Use the STAR method as a scaffold, not a script: Situation, Task, Action, Result. Keep situations concise; spend most of your time on actions you personally took and measurable results.",
      "Batch your prep by question type: behavioral, role-specific technical, and culture fit. Two focused 20-minute sessions beat one hour of unfocused reading.",
      "Record yourself or use AI mock interviews that score clarity and flag filler words. CareerShield Interview Prep generates role-specific questions and gives instant feedback you can iterate on same day.",
      "End each session with one thing to keep and one thing to fix. Small, repeatable improvements compound faster than cramming the night before.",
    ],
  },
  {
    slug: "linkedin-profile-hiring-signals",
    title: "LinkedIn Profile Signals Recruiters Search For in 2026",
    excerpt:
      "Headline, About, and skills optimizations that increase inbound recruiter messages.",
    category: "LinkedIn",
    readTime: "7 min read",
    date: "April 3, 2026",
    author: "CareerShield Team",
    content: [
      "Recruiters don't read profiles like essays — they scan for role clarity, seniority, and keyword matches in the first screen.",
      "Your headline should state role + niche + outcome, not just your job title. \"Senior PM · B2B SaaS · 0→1 product launches\" beats \"Product Manager at Company X.\"",
      "The About section's first two lines appear in search previews. Lead with who you help, what you build, and proof — then expand with achievements and keywords.",
      "Skills matter for LinkedIn search ranking. Pin your top 5 skills to match target roles; remove outdated ones that dilute your profile.",
      "Refresh quarterly. Profiles with recent activity and updated summaries appear more often in recruiter searches — even small edits count as signals.",
    ],
  },
  {
    slug: "upskilling-when-switching-careers",
    title: "Upskilling When You're Switching Careers Mid-Career",
    excerpt:
      "A practical 90-day plan for closing skill gaps without quitting your day job.",
    category: "Career Growth",
    readTime: "8 min read",
    date: "March 15, 2026",
    author: "CareerShield Team",
    content: [
      "Career switches fail when learning is random. You need a gap map tied to a specific target role, not a pile of unrelated certificates.",
      "Audit your transferable skills first: communication, project delivery, domain knowledge. Many career changers undersell what already transfers.",
      "Build a 90-day roadmap in three phases: foundations (30 days), applied projects (30 days), portfolio proof (30 days). Each phase should produce something visible — a repo, case study, or certification.",
      "Budget time realistically. Five focused hours per week beats vague \"I'll learn on weekends\" plans that never survive month two.",
      "Use Skills Boost to align gaps with hiring signals for your target role, then track applications in Job Tracker so you learn from real market feedback, not assumptions.",
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
