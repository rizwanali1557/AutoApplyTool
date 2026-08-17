import type { ResumeData, ExperienceEntry, EducationEntry } from "@/types/resume";

export interface TemplateProps {
  data: ResumeData;
}

export function bulletsToLines(bullets: string[]): string[] {
  return bullets.filter((b) => b.trim().length > 0);
}

export function formatDateRange(
  start: string,
  end: string,
  current: boolean
): string | null {
  if (!start && !end && !current) return null;
  const s = start || "";
  const e = current ? "Present" : end || "";
  if (s && e) return `${s} – ${e}`;
  return s || e || null;
}

export function filledExperience(
  entries: ExperienceEntry[]
): ExperienceEntry[] {
  return entries.filter(
    (e) =>
      e.company.trim() ||
      e.role.trim() ||
      bulletsToLines(e.bullets).length > 0
  );
}

export function filledEducation(entries: EducationEntry[]): EducationEntry[] {
  return entries.filter(
    (e) => e.institution.trim() || e.degree.trim() || e.field.trim()
  );
}

export function contactItems(info: ResumeData["personalInfo"]) {
  return [
    info.email,
    info.phone,
    info.location,
    info.linkedin,
    info.website,
  ].filter(Boolean) as string[];
}

/** A4 paper — fixed dimensions for consistent PDF export */
export function ResumePage({
  children,
  className = "",
  padding = "p-10",
}: {
  children: React.ReactNode;
  className?: string;
  padding?: string;
}) {
  return (
    <div
      className={`resume-paper mx-auto w-full bg-white text-gray-900 ${className}`}
      style={{
        width: "100%",
        maxWidth: "595px",
        minHeight: "842px",
        fontFamily: "var(--font-inter), 'Segoe UI', system-ui, sans-serif",
        boxShadow:
          "0 25px 50px -12px rgba(0,0,0,0.45), 0 0 0 1px rgba(0,0,0,0.06)",
      }}
    >
      <div className={`${padding} h-full`}>{children}</div>
    </div>
  );
}

export function SectionTitle({
  children,
  accent = "border-indigo-500 text-indigo-700",
}: {
  children: React.ReactNode;
  accent?: string;
}) {
  return (
    <h2
      className={`mb-3 border-b-2 pb-1 text-[11px] font-bold uppercase tracking-[0.15em] ${accent}`}
    >
      {children}
    </h2>
  );
}

export function EmptyStateHint() {
  return (
    <div className="mt-8 rounded-lg border border-dashed border-gray-200 bg-gray-50 px-6 py-8 text-center">
      <p className="text-sm font-medium text-gray-500">
        Start filling the form — your resume preview updates live.
      </p>
      <p className="mt-1 text-xs text-gray-400">
        Add your name, experience, and skills to see a professional layout.
      </p>
    </div>
  );
}

export function hasResumeContent(data: ResumeData): boolean {
  return (
    !!data.personalInfo.fullName.trim() ||
    !!data.summary.trim() ||
    filledExperience(data.experience).length > 0 ||
    data.skills.length > 0
  );
}
