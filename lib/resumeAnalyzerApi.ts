import type {
  AnalyzeResumeRequest,
  AnalyzeResumeResponse,
} from "@/types/resume-analyzer";

export async function analyzeResume(
  data: AnalyzeResumeRequest
): Promise<AnalyzeResumeResponse> {
  const res = await fetch("/api/analyze-resume", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error ?? "Analysis failed");
  }
  return json as AnalyzeResumeResponse;
}

export function formatAnalysisReport(result: AnalyzeResumeResponse): string {
  const lines = [
    `ATS Score: ${result.atsScore}/100`,
    `Overall Score: ${result.overallScore}/100`,
    "",
    result.summary,
    "",
    "STRENGTHS",
    ...result.strengths.map((s) => `• ${s}`),
    "",
    "IMPROVEMENTS",
    ...result.improvements.map(
      (i) => `[${i.priority.toUpperCase()}] ${i.issue}\n  → ${i.fix}`
    ),
  ];

  if (result.keywordGaps.length) {
    lines.push("", "MISSING KEYWORDS", ...result.keywordGaps.map((k) => `• ${k}`));
  }

  return lines.join("\n");
}
