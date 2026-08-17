import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { CLAUDE_MODEL } from "@/lib/claude";
import type { AnalyzeResumeRequest } from "@/types/resume-analyzer";

const SYSTEM_PROMPT = `You are an expert ATS (Applicant Tracking System) resume analyst and career coach. Analyze the resume text for ATS compatibility, clarity, impact, and keyword optimization. Be honest but constructive. Do not fabricate experience the resume doesn't contain. Return ONLY valid JSON, no markdown fences.

JSON shape:
{
  "overallScore": number (0-100),
  "atsScore": number (0-100, ATS parseability & keyword fit),
  "summary": string (2-3 sentence overview),
  "strengths": string[],
  "improvements": [{ "issue": string, "fix": string, "priority": "high"|"medium"|"low" }],
  "keywordGaps": string[] (missing keywords for target role, if job context given),
  "formattingTips": string[],
  "sections": [{ "name": string, "score": number, "feedback": string }]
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

    const body = (await req.json()) as AnalyzeResumeRequest;
    const { resumeText, targetRole, jobDescription } = body;

    if (!resumeText?.trim() || resumeText.trim().length < 80) {
      return NextResponse.json(
        { error: "Paste or import a resume with enough content to analyze" },
        { status: 400 }
      );
    }

    const client = new Anthropic({ apiKey });

    const message = await client.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 2048,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Target role: ${targetRole || "General professional role"}
${jobDescription ? `Job description:\n${jobDescription}\n` : ""}
Resume text:
${resumeText.slice(0, 12000)}

Score ATS compatibility, section quality, action verbs, metrics, and keyword alignment. Provide 4-8 improvements ranked by priority.`,
        },
      ],
    });

    const block = message.content.find((b) => b.type === "text");
    if (!block || block.type !== "text") {
      return NextResponse.json({ error: "Empty AI response" }, { status: 500 });
    }

    const parsed = parseJsonResponse(block.text) as {
      overallScore: number;
      atsScore: number;
      summary: string;
      strengths: string[];
      improvements: {
        issue: string;
        fix: string;
        priority: "high" | "medium" | "low";
      }[];
      keywordGaps: string[];
      formattingTips: string[];
      sections: { name: string; score: number; feedback: string }[];
    };

    parsed.overallScore = Math.min(100, Math.max(0, Math.round(parsed.overallScore)));
    parsed.atsScore = Math.min(100, Math.max(0, Math.round(parsed.atsScore)));

    return NextResponse.json(parsed);
  } catch (err) {
    console.error("analyze-resume error:", err);
    return NextResponse.json(
      { error: "Couldn't reach AI right now, please try again" },
      { status: 500 }
    );
  }
}
