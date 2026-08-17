import type { ResumeData } from "@/types/resume";

export function resumeDataToText(data: ResumeData): string {
  const lines: string[] = [];
  const p = data.personalInfo;

  if (p.fullName) lines.push(p.fullName);
  if (p.jobTitle) lines.push(p.jobTitle);
  const contact = [p.email, p.phone, p.location, p.linkedin, p.website]
    .filter(Boolean)
    .join(" · ");
  if (contact) lines.push(contact);

  if (data.summary) {
    lines.push("\nSUMMARY\n" + data.summary);
  }

  if (data.skills.length) {
    lines.push("\nSKILLS\n" + data.skills.join(", "));
  }

  data.experience
    .filter((e) => e.company || e.role)
    .forEach((e) => {
      lines.push(
        `\nEXPERIENCE\n${e.role} at ${e.company}${e.location ? ` · ${e.location}` : ""}\n${e.startDate} – ${e.current ? "Present" : e.endDate}`
      );
      e.bullets.filter(Boolean).forEach((b) => lines.push(`• ${b}`));
    });

  data.education
    .filter((e) => e.institution || e.degree)
    .forEach((e) => {
      lines.push(
        `\nEDUCATION\n${e.degree}${e.field ? ` in ${e.field}` : ""} — ${e.institution} (${e.startYear}–${e.endYear})`
      );
    });

  data.projects
    .filter((p) => p.title)
    .forEach((p) => {
      lines.push(`\nPROJECT\n${p.title}\n${p.description}`);
    });

  return lines.join("\n").trim();
}
