import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { CLAUDE_MODEL } from "@/lib/claude";
import type { SkillsBoostRequest } from "@/types/skills-boost";

const SYSTEM_PROMPT = `You are a senior career strategist and learning architect. Build personalized, realistic upskilling plans aligned to the user's target role. Recommend real platforms (Coursera, edX, freeCodeCamp, AWS Skill Builder, Google Cloud Skills Boost, LinkedIn Learning, Udemy, official vendor docs) — do NOT invent fake URLs. Be specific and actionable. Return ONLY valid JSON, no markdown fences.

JSON shape:
{
  "readinessScore": number (0-100, how ready they are for the target role today),
  "readinessLabel": string (e.g. "Strong foundation, 2 gaps to close"),
  "summary": string (2-3 sentences),
  "categoryScores": { "technical": number, "soft": number, "domain": number, "tools": number },
  "existingStrengths": string[] (3-6 items they already have),
  "skillGaps": [{
    "skill": string,
    "category": "technical"|"soft"|"domain"|"tools",
    "currentLevel": number (0-5),
    "targetLevel": number (1-5),
    "priority": "critical"|"important"|"nice",
    "gapReason": string
  }],
  "quickWins": [{ "action": string, "impact": string, "timeframe": string (e.g. "This week") }],
  "roadmap": [{
    "phase": string (e.g. "Days 1–30"),
    "title": string,
    "focus": string,
    "milestones": string[],
    "skills": string[]
  }],
  "resources": [{
    "title": string,
    "type": "course"|"certification"|"project"|"book"|"practice",
    "platform": string,
    "effort": "low"|"medium"|"high",
    "why": string
  }],
  "certifications": [{ "name": string, "relevance": string, "priority": "critical"|"important"|"nice" }],
  "marketInsight": string (1-2 sentences on trending skills in this role/industry)
}

Provide 5-8 skillGaps, 3-4 quickWins, exactly 3 roadmap phases (30/60/90 day style), 5-7 resources. Match effort to hoursPerWeek and budget.`;

function parseJsonResponse(text: string): unknown {
  const cleaned = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  return JSON.parse(cleaned);
}

function clampScore(n: number): number {
  return Math.min(100, Math.max(0, Math.round(n)));
}

function clampLevel(n: number, max = 5): number {
  return Math.min(max, Math.max(0, Math.round(n)));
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

    const body = (await req.json()) as SkillsBoostRequest;
    const {
      targetRole,
      targetIndustry,
      experienceLevel,
      currentSkills,
      background,
      jobDescription,
      hoursPerWeek,
      budget,
    } = body;

    if (!targetRole?.trim()) {
      return NextResponse.json(
        { error: "Target role is required" },
        { status: 400 }
      );
    }

    const hasSkills = currentSkills?.length >= 2;
    const hasBackground = background?.trim().length >= 60;
    if (!hasSkills && !hasBackground) {
      return NextResponse.json(
        {
          error:
            "Add at least 2 current skills or a background summary (60+ characters)",
        },
        { status: 400 }
      );
    }

    const client = new Anthropic({ apiKey });

    const message = await client.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Target role: ${targetRole}
Industry: ${targetIndustry || "Not specified"}
Experience level: ${experienceLevel}
Learning time: ${hoursPerWeek ?? 5} hours/week
Budget preference: ${budget ?? "mixed"}
Current skills: ${currentSkills?.length ? currentSkills.join(", ") : "Not listed"}
${background ? `Background / resume summary:\n${background.slice(0, 6000)}\n` : ""}
${jobDescription ? `Target job description:\n${jobDescription.slice(0, 4000)}\n` : ""}

Build a prioritized upskilling plan. Rank gaps by hiring impact. Roadmap must fit their weekly hours.`,
        },
      ],
    });

    const block = message.content.find((b) => b.type === "text");
    if (!block || block.type !== "text") {
      return NextResponse.json({ error: "Empty AI response" }, { status: 500 });
    }

    const parsed = parseJsonResponse(block.text) as {
      readinessScore: number;
      readinessLabel: string;
      summary: string;
      categoryScores: {
        technical: number;
        soft: number;
        domain: number;
        tools: number;
      };
      existingStrengths: string[];
      skillGaps: {
        skill: string;
        category: "technical" | "soft" | "domain" | "tools";
        currentLevel: number;
        targetLevel: number;
        priority: "critical" | "important" | "nice";
        gapReason: string;
      }[];
      quickWins: { action: string; impact: string; timeframe: string }[];
      roadmap: {
        phase: string;
        title: string;
        focus: string;
        milestones: string[];
        skills: string[];
      }[];
      resources: {
        title: string;
        type: "course" | "certification" | "project" | "book" | "practice";
        platform: string;
        effort: "low" | "medium" | "high";
        why: string;
      }[];
      certifications: {
        name: string;
        relevance: string;
        priority: "critical" | "important" | "nice";
      }[];
      marketInsight: string;
    };

    parsed.readinessScore = clampScore(parsed.readinessScore);
    parsed.categoryScores = {
      technical: clampScore(parsed.categoryScores.technical),
      soft: clampScore(parsed.categoryScores.soft),
      domain: clampScore(parsed.categoryScores.domain),
      tools: clampScore(parsed.categoryScores.tools),
    };
    parsed.skillGaps = parsed.skillGaps.map((g) => ({
      ...g,
      currentLevel: clampLevel(g.currentLevel),
      targetLevel: clampLevel(g.targetLevel, 5),
    }));

    return NextResponse.json(parsed);
  } catch (err) {
    console.error("skills-boost error:", err);
    return NextResponse.json(
      { error: "Couldn't reach AI right now, please try again" },
      { status: 500 }
    );
  }
}
