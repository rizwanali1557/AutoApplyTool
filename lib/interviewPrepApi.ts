import type {
  InterviewPrepRequest,
  InterviewPrepResponse,
} from "@/types/interview-prep";

export async function callInterviewPrep(
  body: InterviewPrepRequest
): Promise<InterviewPrepResponse> {
  const res = await fetch("/api/interview-prep", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error ?? "Interview prep failed");
  }
  return json as InterviewPrepResponse;
}

export function validateInterviewSetup(data: {
  targetRole: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!data.targetRole.trim()) errors.targetRole = "Target role is required";
  return errors;
}
