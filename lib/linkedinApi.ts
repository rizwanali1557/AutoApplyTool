import type {
  OptimizeLinkedInRequest,
  OptimizeLinkedInResponse,
} from "@/types/linkedin";

export async function optimizeLinkedInProfile(
  data: OptimizeLinkedInRequest
): Promise<OptimizeLinkedInResponse> {
  const res = await fetch("/api/optimize-linkedin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error ?? "Optimization failed");
  }
  return json as OptimizeLinkedInResponse;
}

export function formatFullOptimizedText(
  result: OptimizeLinkedInResponse
): string {
  const sections: string[] = [
    `HEADLINE\n${result.optimizedHeadline}`,
    `\nABOUT\n${result.optimizedAbout}`,
    `\nSUGGESTED SKILLS\n${result.suggestedSkills.join(", ")}`,
  ];

  result.optimizedExperience.forEach((exp, i) => {
    sections.push(
      `\nEXPERIENCE ${i + 1}: ${exp.role} at ${exp.company}\n${exp.bullets.map((b) => `• ${b}`).join("\n")}`
    );
  });

  return sections.join("\n");
}
