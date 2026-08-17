import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { CLAUDE_MODEL } from "@/lib/claude";
import type {
  InterviewPrepRequest,
  InterviewTurn,
  InterviewSetup,
} from "@/types/interview-prep";

function parseJsonResponse(text: string): unknown {
  const cleaned = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  return JSON.parse(cleaned);
}

function buildContext(setup: InterviewSetup, turns: InterviewTurn[]): string {
  const company = setup.company?.trim()
    ? ` at ${setup.company}`
    : "";
  let ctx = `Role: ${setup.targetRole}${company}\nInterview type: ${setup.interviewType}\nTotal questions: ${setup.questionCount}\n`;
  if (turns.length > 0) {
    ctx += "\nPrevious Q&A:\n";
    turns.forEach((t, i) => {
      ctx += `Q${i + 1}: ${t.question}\nA: ${t.answer}\n`;
      if (t.feedback) {
        ctx += `Score: ${t.feedback.score}/10\n`;
      }
    });
  }
  return ctx;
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

    const body = (await req.json()) as InterviewPrepRequest;
    const client = new Anthropic({ apiKey });

    if (body.mode === "start") {
      const { setup } = body;
      if (!setup.targetRole?.trim()) {
        return NextResponse.json(
          { error: "Target role is required" },
          { status: 400 }
        );
      }

      const message = await client.messages.create({
        model: CLAUDE_MODEL,
        max_tokens: 512,
        system: `You are an expert interview coach conducting realistic mock interviews. Ask one clear interview question at a time appropriate to the role and interview type. Return ONLY valid JSON, no markdown fences.`,
        messages: [
          {
            role: "user",
            content: `${buildContext(setup, [])}
Generate question 1 of ${setup.questionCount}. Return JSON: { "question": "..." }`,
          },
        ],
      });

      const block = message.content.find((b) => b.type === "text");
      if (!block || block.type !== "text") {
        return NextResponse.json({ error: "Empty AI response" }, { status: 500 });
      }

      const parsed = parseJsonResponse(block.text) as { question: string };
      return NextResponse.json({
        mode: "start",
        question: parsed.question,
        questionNumber: 1,
        totalQuestions: setup.questionCount,
      });
    }

    if (body.mode === "feedback") {
      const { setup, turns, currentAnswer } = body;
      const currentTurn = turns[turns.length - 1];
      if (!currentTurn || !currentAnswer?.trim()) {
        return NextResponse.json(
          { error: "Answer is required" },
          { status: 400 }
        );
      }

      const questionNumber = turns.length;
      const isLast = questionNumber >= setup.questionCount;

      const message = await client.messages.create({
        model: CLAUDE_MODEL,
        max_tokens: 1024,
        system: `You are an expert interview coach. Evaluate the candidate's answer using the STAR method where relevant. Be constructive and specific. Score 1-10. Return ONLY valid JSON, no markdown fences.`,
        messages: [
          {
            role: "user",
            content: `${buildContext(setup, turns.slice(0, -1))}
Current question (${questionNumber}/${setup.questionCount}): ${currentTurn.question}
Candidate answer: ${currentAnswer}

Return JSON with keys: feedback (object with score, strengths[], improvements[], starTip), nextQuestion (string or null), isComplete (boolean).
${isLast ? "This was the final question — set nextQuestion to null and isComplete to true." : "Provide the next interview question in nextQuestion and set isComplete to false."}`,
          },
        ],
      });

      const block = message.content.find((b) => b.type === "text");
      if (!block || block.type !== "text") {
        return NextResponse.json({ error: "Empty AI response" }, { status: 500 });
      }

      const parsed = parseJsonResponse(block.text) as {
        feedback: {
          score: number;
          strengths: string[];
          improvements: string[];
          starTip: string;
        };
        nextQuestion: string | null;
        isComplete: boolean;
      };

      return NextResponse.json({
        mode: "feedback",
        feedback: parsed.feedback,
        nextQuestion: parsed.nextQuestion,
        questionNumber,
        totalQuestions: setup.questionCount,
        isComplete: parsed.isComplete ?? isLast,
      });
    }

    if (body.mode === "summary") {
      const { setup, turns } = body;

      const message = await client.messages.create({
        model: CLAUDE_MODEL,
        max_tokens: 1024,
        system: `You are an expert interview coach. Summarize the mock interview session with actionable next steps. Return ONLY valid JSON, no markdown fences.`,
        messages: [
          {
            role: "user",
            content: `${buildContext(setup, turns)}

Provide a session summary. Return JSON:
{
  "summary": string (2-3 paragraphs),
  "tips": string[] (3-5 bullet tips for next practice),
  "overallScore": number (1-10 average impression)
}`,
          },
        ],
      });

      const block = message.content.find((b) => b.type === "text");
      if (!block || block.type !== "text") {
        return NextResponse.json({ error: "Empty AI response" }, { status: 500 });
      }

      const parsed = parseJsonResponse(block.text) as {
        summary: string;
        tips: string[];
        overallScore: number;
      };

      return NextResponse.json({
        mode: "summary",
        summary: parsed.summary,
        tips: parsed.tips,
        overallScore: parsed.overallScore,
      });
    }

    return NextResponse.json({ error: "Invalid mode" }, { status: 400 });
  } catch (err) {
    console.error("interview-prep error:", err);
    return NextResponse.json(
      { error: "Couldn't reach AI right now, please try again" },
      { status: 500 }
    );
  }
}
