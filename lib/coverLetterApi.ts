import type {
  GenerateCoverLetterRequest,
  GenerateCoverLetterResponse,
} from "@/types/cover-letter";

export async function generateCoverLetter(
  data: GenerateCoverLetterRequest
): Promise<GenerateCoverLetterResponse> {
  const res = await fetch("/api/generate-cover-letter", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error ?? "Generation failed");
  }
  return json as GenerateCoverLetterResponse;
}

export function formatCoverLetterExport(
  data: GenerateCoverLetterResponse,
  form: { fullName: string; email: string; phone: string }
): string {
  const lines = [
    data.subjectLine ? `Subject: ${data.subjectLine}` : "",
    "",
    data.coverLetter,
    "",
    form.fullName,
    form.email,
    form.phone ? form.phone : "",
  ].filter(Boolean);
  return lines.join("\n");
}

export function validateCoverLetterForm(data: {
  fullName: string;
  email: string;
  companyName: string;
  jobTitle: string;
  jobDescription: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!data.fullName.trim()) errors.fullName = "Name is required";
  if (!data.email.trim()) errors.email = "Email is required";
  if (!data.companyName.trim()) errors.companyName = "Company is required";
  if (!data.jobTitle.trim()) errors.jobTitle = "Job title is required";
  if (!data.jobDescription.trim())
    errors.jobDescription = "Paste the job description";
  return errors;
}
