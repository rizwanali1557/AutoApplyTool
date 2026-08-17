export interface ResourceSection {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
}

export interface ResourceArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  sections: ResourceSection[];
  relatedTool?: { label: string; href: string };
}

export const resourceArticles: ResourceArticle[] = [
  {
    slug: "ats-guide",
    title: "The Complete ATS Resume Guide",
    category: "Guides",
    readTime: "8 min read",
    relatedTool: { label: "Analyze your resume", href: "/tools/resume-analyzer" },
    sections: [
      {
        paragraphs: [
          "Applicant Tracking Systems (ATS) scan resumes before a human recruiter ever sees them. Understanding how they work is the difference between getting interviews and silent rejections.",
        ],
      },
      {
        heading: "How ATS parses your resume",
        paragraphs: [
          "Most ATS tools extract text from your file and match it against job requirements — skills, titles, years of experience, and keywords from the posting. Fancy designs often break parsing.",
        ],
        list: [
          "Use a single-column layout with standard headings: Experience, Education, Skills.",
          "Avoid tables, text boxes, headers/footers, and graphics for critical info.",
          "Save as .docx or PDF with selectable text (not a scanned image).",
          "Use common job titles recruiters search for, not internal company jargon.",
        ],
      },
      {
        heading: "The 12 rules that get you past the bots",
        paragraphs: ["Follow these before every application:"],
        list: [
          "Mirror keywords from the job description naturally in your summary and bullets.",
          "Lead bullets with strong action verbs: Led, Built, Reduced, Delivered.",
          "Quantify impact: percentages, dollar amounts, team size, timelines.",
          "List hard skills explicitly in a dedicated Skills section.",
          "Include location or \"Remote\" if the posting requires it.",
          "Match years of experience honestly — don't inflate titles.",
          "Use full spellings and common acronyms: \"Search Engine Optimization (SEO)\".",
          "Keep file name professional: FirstName-LastName-Resume.pdf.",
          "Avoid columns, icons, and skill rating bars.",
          "Don't put contact info only in a header image.",
          "Tailor each resume — one generic file underperforms everywhere.",
          "Run an ATS scan before submitting.",
        ],
      },
      {
        heading: "What to do next",
        paragraphs: [
          "Paste your resume into CareerShield's Resume Analyzer with the target job description. You'll get ATS scores, keyword gaps, and section-by-section fixes in minutes.",
        ],
      },
    ],
  },
  {
    slug: "layoff-prep",
    title: "Layoff-Proof Your Career in 30 Days",
    category: "Guides",
    readTime: "12 min read",
    relatedTool: { label: "Build your skills plan", href: "/tools/skills-boost" },
    sections: [
      {
        paragraphs: [
          "You don't need a crisis to get career-ready. A focused 30-day plan builds the assets that matter when the market shifts: proof of skills, network warmth, and application momentum.",
        ],
      },
      {
        heading: "Week 1 — Audit & position",
        list: [
          "Update resume and LinkedIn with your latest role, metrics, and skills.",
          "Run Resume Analyzer on 2–3 target job descriptions.",
          "Define your target role and 10 dream companies.",
          "Export your network list — note warm contacts at target companies.",
        ],
      },
      {
        heading: "Week 2 — Visibility & proof",
        list: [
          "Optimize LinkedIn headline and About for recruiter search.",
          "Publish one post or comment thoughtfully in your industry weekly.",
          "Start one portfolio project or case study you can show in interviews.",
          "Set up Job Tracker and log any past applications for reference.",
        ],
      },
      {
        heading: "Week 3 — Practice & gaps",
        list: [
          "Complete 2 mock interview sessions (behavioral + technical/mixed).",
          "Use Skills Boost to map gaps for your target role.",
          "Block 5 hours for learning your top 2 skill gaps.",
          "Draft 3 cover letter templates you can personalize quickly.",
        ],
      },
      {
        heading: "Week 4 — Activate",
        list: [
          "Apply to 5–10 well-matched roles (quality over volume).",
          "Send 5 networking messages using personalized templates.",
          "Review interview feedback and fix your weakest answer patterns.",
          "Set a weekly rhythm: 2 hrs learning, 2 hrs applying, 1 hr networking.",
        ],
      },
      {
        paragraphs: [
          "The goal isn't panic — it's readiness. Professionals who maintain this rhythm rarely start from zero when they need to move.",
        ],
      },
    ],
  },
  {
    slug: "interview-star",
    title: "STAR Method Cheat Sheet",
    category: "Interviews",
    readTime: "5 min read",
    relatedTool: { label: "Practice with AI mock interviews", href: "/tools/interview-prep" },
    sections: [
      {
        paragraphs: [
          "Behavioral questions (\"Tell me about a time when…\") test how you've handled real situations. STAR gives interviewers a clear, memorable story structure.",
        ],
      },
      {
        heading: "STAR breakdown",
        list: [
          "Situation — Set the scene in 1–2 sentences. When, where, what was at stake?",
          "Task — What was your specific responsibility? Not the team's — yours.",
          "Action — What did you do? Use \"I\" not \"we.\" This should be 60% of your answer.",
          "Result — Quantify the outcome. Revenue, time saved, risk reduced, users impacted.",
        ],
      },
      {
        heading: "Example prompt: \"Tell me about a conflict with a coworker\"",
        paragraphs: [
          "Weak: \"We had a disagreement but we talked it out and it was fine.\"",
          "Strong: \"On a product launch (S), I owned the API timeline while design needed extra iteration (T). I proposed a phased release — core API on schedule, UI polish in v1.1 — and documented tradeoffs in a shared doc (A). We shipped on time with zero P0 bugs and the client signed a renewal (R).\"",
        ],
      },
      {
        heading: "Quick tips",
        list: [
          "Prepare 6–8 stories that flex across leadership, conflict, failure, and impact.",
          "Keep answers to 90–120 seconds unless they ask follow-ups.",
          "End with what you learned if the result wasn't purely positive.",
          "Practice aloud — reading in your head isn't enough.",
        ],
      },
    ],
  },
  {
    slug: "salary-negotiate",
    title: "Salary Negotiation Scripts",
    category: "Job Search",
    readTime: "6 min read",
    sections: [
      {
        paragraphs: [
          "Negotiation isn't adversarial — it's aligning value. These scripts help you respond confidently without burning bridges.",
        ],
      },
      {
        heading: "When they ask your expectations",
        paragraphs: [
          "\"Based on my research for this role and market in [city/remote], I'm targeting [range]. I'm flexible depending on the full package — base, bonus, equity, and benefits. What's the budgeted range for this position?\"",
        ],
      },
      {
        heading: "When the offer is below your target",
        paragraphs: [
          "\"Thank you — I'm excited about the role and team. Based on my experience with [specific skill/achievement], I was expecting something closer to [number]. Is there flexibility on base, or can we discuss sign-on bonus or equity to bridge the gap?\"",
        ],
      },
      {
        heading: "When you have a competing offer",
        paragraphs: [
          "\"I have another offer at [X] but I'd prefer to join you because of [specific reason]. Is there room to improve the package so I can accept this week?\"",
        ],
      },
      {
        heading: "When you need time",
        paragraphs: [
          "\"I'd like 48–72 hours to review the full package with my family. I'll get back to you by [day].\"",
        ],
      },
      {
        heading: "Saying no gracefully",
        paragraphs: [
          "\"I've decided to accept another opportunity that's a closer fit for my goals right now. I appreciated your time and hope we can stay in touch.\"",
        ],
      },
    ],
  },
  {
    slug: "linkedin-keywords",
    title: "LinkedIn Keyword Optimizer",
    category: "Job Search",
    readTime: "7 min read",
    relatedTool: { label: "Optimize your LinkedIn profile", href: "/tools/linkedin-optimizer" },
    sections: [
      {
        paragraphs: [
          "Recruiters search LinkedIn like a database. If your profile doesn't contain the keywords they type, you won't appear — even if you're qualified.",
        ],
      },
      {
        heading: "Where keywords matter most",
        list: [
          "Headline — highest search weight. Role + specialty + outcome.",
          "About — first 2 lines show in previews; pack keywords naturally.",
          "Current title — match industry-standard titles, not internal names.",
          "Skills — pin top 5 that match target roles; remove outdated skills.",
          "Experience bullets — mirror language from job postings you want.",
        ],
      },
      {
        heading: "How to find the right keywords",
        list: [
          "Collect 5–10 job descriptions for your target role.",
          "Highlight repeated skills, tools, and phrases (e.g. \"stakeholder management\", \"Python\", \"B2B SaaS\").",
          "Check profiles of people who have the job you want — note their headline patterns.",
          "Use LinkedIn's job search filters to see which skills appear most.",
        ],
      },
      {
        heading: "Placement example",
        paragraphs: [
          "Instead of \"Passionate professional seeking opportunities,\" try: \"Senior Data Analyst · SQL, Python, Tableau · FinTech & growth metrics · Ex-Stripe.\"",
          "Every word should be something a recruiter might type in search.",
        ],
      },
    ],
  },
];

export function getResourceArticle(slug: string): ResourceArticle | undefined {
  return resourceArticles.find((a) => a.slug === slug);
}

export function getResourceArticleSlugs(): string[] {
  return resourceArticles.map((a) => a.slug);
}
