import type { TemplateProps } from "./shared";
import {
  ResumePage,
  formatDateRange,
  bulletsToLines,
  filledExperience,
  filledEducation,
  contactItems,
  EmptyStateHint,
  hasResumeContent,
} from "./shared";

export default function CompactATSTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects } =
    data;
  const jobs = filledExperience(experience);
  const schools = filledEducation(education);
  const contacts = contactItems(personalInfo);

  return (
    <ResumePage padding="p-10">
      <div className="text-[11px] leading-snug text-black">
        <header className="mb-5 border-b border-black pb-3">
          <h1 className="text-[22px] font-bold leading-tight">
            {personalInfo.fullName || "Your Name"}
          </h1>
          <p className="mt-0.5 text-[13px] font-semibold">
            {personalInfo.jobTitle || "Target Job Title"}
          </p>
          {contacts.length > 0 && (
            <p className="mt-2 text-[10px] text-gray-700">
              {contacts.join(" | ")}
            </p>
          )}
        </header>

        {!hasResumeContent(data) && <EmptyStateHint />}

        {summary && (
          <section className="mb-4">
            <h2 className="mb-1 text-[11px] font-bold uppercase tracking-wide">
              Professional Summary
            </h2>
            <p className="leading-[1.6]">{summary}</p>
          </section>
        )}

        {jobs.length > 0 && (
          <section className="mb-4">
            <h2 className="mb-2 text-[11px] font-bold uppercase tracking-wide">
              Work Experience
            </h2>
            {jobs.map((exp) => {
              const dates = formatDateRange(
                exp.startDate,
                exp.endDate,
                exp.current
              );
              const meta = [exp.role, exp.company, dates]
                .filter(Boolean)
                .join(" — ");
              const bullets = bulletsToLines(exp.bullets);
              return (
                <div key={exp.id} className="mb-3">
                  {meta && (
                    <p className="font-bold leading-snug">{meta}</p>
                  )}
                  {exp.location && (
                    <p className="text-[10px] text-gray-600">{exp.location}</p>
                  )}
                  {bullets.map((b, i) => (
                    <p key={i} className="ml-3 leading-[1.55]">
                      • {b}
                    </p>
                  ))}
                </div>
              );
            })}
          </section>
        )}

        {schools.length > 0 && (
          <section className="mb-4">
            <h2 className="mb-2 text-[11px] font-bold uppercase tracking-wide">
              Education
            </h2>
            {schools.map((edu) => (
              <p key={edu.id} className="mb-1">
                <strong>{edu.degree}</strong>
                {edu.field && `, ${edu.field}`} — {edu.institution}
                {(edu.startYear || edu.endYear) &&
                  ` (${edu.startYear}${edu.endYear ? `-${edu.endYear}` : ""})`}
              </p>
            ))}
          </section>
        )}

        {skills.length > 0 && (
          <section className="mb-4">
            <h2 className="mb-1 text-[11px] font-bold uppercase tracking-wide">
              Technical Skills
            </h2>
            <p>{skills.join(", ")}</p>
          </section>
        )}

        {projects.filter((p) => p.title.trim()).length > 0 && (
          <section>
            <h2 className="mb-2 text-[11px] font-bold uppercase tracking-wide">
              Projects
            </h2>
            {projects
              .filter((p) => p.title.trim())
              .map((p) => (
                <p key={p.id} className="mb-1">
                  <strong>{p.title}</strong>
                  {p.description && `: ${p.description}`}
                </p>
              ))}
          </section>
        )}
      </div>
    </ResumePage>
  );
}
