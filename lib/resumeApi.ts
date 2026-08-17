import type { PolishMode, ResumeData } from "@/types/resume";

export async function polishResume(
  mode: PolishMode,
  jobTitle: string,
  data: unknown
): Promise<unknown> {
  const res = await fetch("/api/polish-resume", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mode, jobTitle, data }),
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error ?? "Polish failed");
  }
  return json;
}

export function validateResume(data: ResumeData): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!data.personalInfo.fullName.trim())
    errors.fullName = "Full name is required";
  if (!data.personalInfo.jobTitle.trim())
    errors.jobTitle = "Job title is required";
  if (!data.personalInfo.email.trim()) errors.email = "Email is required";
  else if (!data.personalInfo.email.includes("@"))
    errors.email = "Enter a valid email";
  return errors;
}

export function sanitizeFilename(name: string): string {
  const cleaned = name.trim().replace(/[^a-zA-Z0-9-_]/g, "-");
  return cleaned || "My-Resume";
}
