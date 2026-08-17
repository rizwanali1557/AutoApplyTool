import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { CLAUDE_MODEL } from "@/lib/claude";
import type { PolishMode, ResumeData } from "@/types/resume";

const SYSTEM_PROMPT = `You are an expert professional resume writer and ATS optimization specialist.
Rewrite the provided resume content to be more impactful: use strong action verbs,
quantify achievements with numbers/metrics where plausible, keep it concise and
ATS-friendly, and match the tone expected for the target job title provided. Return
ONLY valid JSON matching the exact schema requested, with no extra commentary, no
markdown code fences.`;

function buildUserPrompt(
  mode: PolishMode,
  jobTitle: string,
  data: unknown
): string {
  switch (mode) {
    case "summary":
      return `Target job title: ${jobTitle}
Rewrite this professional summary. Return JSON: { "summary": "..." }
Current summary: ${JSON.stringify(data)}`;

    case "experience":
      return `Target job title: ${jobTitle}
Rewrite these experience bullet points to be impact-driven with action verbs and metrics where plausible.
Return JSON: { "bullets": ["...", "..."] }
Current bullets: ${JSON.stringify(data)}`;

    case "skills":
      return `Target job title: ${jobTitle}
Suggest 8-12 relevant skills based on the experience and job title. Return JSON: { "suggestedSkills": ["...", "..."] }
Context: ${JSON.stringify(data)}`;

    case "full":
      return `Target job title: ${jobTitle}
Improve the entire resume: rewrite summary, all experience bullets, and suggest skills.
Return the full ResumeData JSON with this exact shape:
{
  "personalInfo": { "fullName", "jobTitle", "email", "phone", "location", "linkedin?", "website?" },
  "summary": string,
  "experience": [{ "id", "company", "role", "location", "startDate", "endDate", "current", "bullets": string[] }],
  "education": [{ "id", "institution", "degree", "field", "startYear", "endYear", "gpa?" }],
  "skills": string[],
  "projects": [{ "id", "title", "description" }]
}
Keep all ids and personalInfo unchanged. Only improve summary, bullets, and merge suggested skills into skills array.
Current resume: ${JSON.stringify(data)}`;
  }
}

function parseJsonResponse(text: string): unknown {
  const cleaned = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  return JSON.parse(cleaned);
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey || apiKey === "your_key_here") {
      return NextResponse.json(
        { error: "API key not configured. Add ANTHROPIC_API_KEY to .env.local" },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { mode, jobTitle, data } = body as {
      mode: PolishMode;
      jobTitle: string;
      data: unknown;
    };

    if (!mode || !jobTitle) {
      return NextResponse.json({ error: "Missing mode or jobTitle" }, { status: 400 });
    }

    const client = new Anthropic({ apiKey });
    const maxTokens = mode === "full" ? 4096 : 1024;

    const message = await client.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: maxTokens,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: buildUserPrompt(mode, jobTitle, data),
        },
      ],
    });

    const block = message.content.find((b) => b.type === "text");
    if (!block || block.type !== "text") {
      return NextResponse.json({ error: "Empty AI response" }, { status: 500 });
    }

    const parsed = parseJsonResponse(block.text);
    return NextResponse.json(parsed);
  } catch (err) {
    console.error("polish-resume error:", err);
    return NextResponse.json(
      { error: "Couldn't reach AI right now, please try again" },
      { status: 500 }
    );
  }
}
