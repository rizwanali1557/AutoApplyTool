import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { CLAUDE_MODEL } from "@/lib/claude";
import type { OptimizeLinkedInRequest } from "@/types/linkedin";

const SYSTEM_PROMPT = `You are a LinkedIn profile optimization expert who understands LinkedIn's search ranking factors and recruiter behavior. Given a user's current profile content and target role, rewrite their headline and About section to be keyword-rich, compelling, and aligned with the target role, while staying within LinkedIn's character limits (headline ≤220 characters, About ≤2600 characters). Suggest 5-8 additional skills relevant to the target role that are not already listed. Rewrite each experience entry's bullet points to be more impactful, quantified, and keyword-optimized for recruiter search, without fabricating false claims — only rephrase and strengthen what's given. Return ONLY valid JSON, no extra commentary, no markdown fences.

Return JSON with this exact shape:
{
  "optimizedHeadline": string,
  "optimizedAbout": string,
  "suggestedSkills": string[],
  "optimizedExperience": [{ "company": string, "role": string, "bullets": string[] }]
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

    const body = (await req.json()) as OptimizeLinkedInRequest;
    const { targetRole, headline, about, skills, experience } = body;

    if (!targetRole?.trim()) {
      return NextResponse.json(
        { error: "Target role is required" },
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
          content: `Target role: ${targetRole}

Current headline: ${headline}
Current about: ${about}
Current skills: ${JSON.stringify(skills)}
Experience: ${JSON.stringify(experience)}

Optimize all sections. Ensure optimizedHeadline is ≤220 chars and optimizedAbout is ≤2600 chars. suggestedSkills must NOT duplicate skills already listed.`,
        },
      ],
    });

    const block = message.content.find((b) => b.type === "text");
    if (!block || block.type !== "text") {
      return NextResponse.json({ error: "Empty AI response" }, { status: 500 });
    }

    const parsed = parseJsonResponse(block.text) as {
      optimizedHeadline: string;
      optimizedAbout: string;
      suggestedSkills: string[];
      optimizedExperience: { company: string; role: string; bullets: string[] }[];
    };

    if (parsed.optimizedHeadline.length > 220) {
      parsed.optimizedHeadline = parsed.optimizedHeadline.slice(0, 220);
    }
    if (parsed.optimizedAbout.length > 2600) {
      parsed.optimizedAbout = parsed.optimizedAbout.slice(0, 2600);
    }

    return NextResponse.json(parsed);
  } catch (err) {
    console.error("optimize-linkedin error:", err);
    return NextResponse.json(
      { error: "Couldn't reach AI right now, please try again" },
      { status: 500 }
    );
  }
}
