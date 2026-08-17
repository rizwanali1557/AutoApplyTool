import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { CLAUDE_MODEL } from "@/lib/claude";
import type { GenerateCoverLetterRequest } from "@/types/cover-letter";

const SYSTEM_PROMPT = `You are an expert career coach and cover letter writer. Write personalized, compelling cover letters that connect the candidate's background to the specific role and company. Use concrete details from the job description and the candidate's background — never fabricate degrees, employers, or achievements not implied by their input. Match the requested tone. Avoid clichés like "I am writing to express my interest." Return ONLY valid JSON with no markdown fences or extra commentary.

JSON shape:
{
  "coverLetter": string (full letter body with paragraphs separated by \\n\\n, no placeholder brackets),
  "subjectLine": string (email subject line for the application)
}`;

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

    const body = (await req.json()) as GenerateCoverLetterRequest;
    const {
      fullName,
      email,
      phone,
      location,
      companyName,
      jobTitle,
      hiringManager,
      jobDescription,
      background,
      tone,
    } = body;

    if (!fullName?.trim() || !jobTitle?.trim() || !jobDescription?.trim()) {
      return NextResponse.json(
        { error: "Name, job title, and job description are required" },
        { status: 400 }
      );
    }

    const toneGuide = {
      professional: "Formal, confident, third-person avoided — use I statements. 3-4 paragraphs.",
      enthusiastic: "Warm and motivated while staying professional. Show genuine excitement. 3-4 paragraphs.",
      concise: "Direct and punchy. Maximum 250 words. 2-3 short paragraphs.",
    }[tone ?? "professional"];

    const salutation = hiringManager?.trim()
      ? `Dear ${hiringManager.trim()},`
      : "Dear Hiring Manager,";

    const client = new Anthropic({ apiKey });

    const message = await client.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 2048,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Tone: ${tone} — ${toneGuide}
Open with: ${salutation}

Candidate:
- Name: ${fullName}
- Email: ${email}
- Phone: ${phone || "not provided"}
- Location: ${location || "not provided"}

Applying to: ${jobTitle} at ${companyName}

Job description:
${jobDescription}

Candidate background / key points to weave in:
${background || "Use job description only — keep claims conservative"}

Write a tailored cover letter and subject line.`,
        },
      ],
    });

    const block = message.content.find((b) => b.type === "text");
    if (!block || block.type !== "text") {
      return NextResponse.json({ error: "Empty AI response" }, { status: 500 });
    }

    const parsed = parseJsonResponse(block.text) as {
      coverLetter: string;
      subjectLine: string;
    };

    return NextResponse.json(parsed);
  } catch (err) {
    console.error("generate-cover-letter error:", err);
    return NextResponse.json(
      { error: "Couldn't reach AI right now, please try again" },
      { status: 500 }
    );
  }
}
