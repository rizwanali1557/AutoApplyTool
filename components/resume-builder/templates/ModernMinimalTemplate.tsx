import type { TemplateProps } from "./shared";
import {
  ResumePage,
  SectionTitle,
  formatDateRange,
  bulletsToLines,
  filledExperience,
  filledEducation,
  contactItems,
  EmptyStateHint,
  hasResumeContent,
} from "./shared";

export default function ModernMinimalTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects } =
    data;
  const jobs = filledExperience(experience);
  const schools = filledEducation(education);
  const contacts = contactItems(personalInfo);

  return (
    <ResumePage>
      <header className="mb-7 border-b-[3px] border-indigo-600 pb-5">
        <h1 className="text-[28px] font-bold leading-tight tracking-tight text-gray-900">
          {personalInfo.fullName || "Your Name"}
        </h1>
        <p className="mt-1.5 text-[15px] font-semibold text-indigo-600">
          {personalInfo.jobTitle || "Target Job Title"}
        </p>
        {contacts.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-gray-500">
            {contacts.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        )}
      </header>

      {!hasResumeContent(data) && <EmptyStateHint />}

      {summary && (
        <section className="mb-6">
          <SectionTitle>Professional Summary</SectionTitle>
          <p className="text-[11px] leading-[1.65] text-gray-700">{summary}</p>
        </section>
      )}

      {jobs.length > 0 && (
        <section className="mb-6">
          <SectionTitle>Experience</SectionTitle>
          <div className="space-y-5">
            {jobs.map((exp) => {
              const dates = formatDateRange(
                exp.startDate,
                exp.endDate,
                exp.current
              );
              const bullets = bulletsToLines(exp.bullets);
              return (
                <div key={exp.id}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[12px] font-bold text-gray-900">
                        {exp.role || "Role Title"}
                      </p>
                      <p className="text-[11px] font-medium text-indigo-600">
                        {exp.company || "Company"}
                        {exp.location && (
                          <span className="text-gray-500">
                            {" "}
                            · {exp.location}
                          </span>
                        )}
                      </p>
                    </div>
                    {dates && (
                      <p className="shrink-0 text-[10px] font-medium text-gray-500">
                        {dates}
                      </p>
                    )}
                  </div>
                  {bullets.length > 0 && (
                    <ul className="mt-2 space-y-1 pl-4 text-[10.5px] leading-[1.55] text-gray-700">
                      {bullets.map((b, i) => (
                        <li key={i} className="list-disc">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {schools.length > 0 && (
        <section className="mb-6">
          <SectionTitle>Education</SectionTitle>
          {schools.map((edu) => (
            <div key={edu.id} className="mb-3">
              <p className="text-[12px] font-bold text-gray-900">
                {edu.institution}
              </p>
              <p className="text-[11px] text-gray-600">
                {edu.degree}
                {edu.field && `, ${edu.field}`}
                {edu.gpa && ` · GPA ${edu.gpa}`}
              </p>
              {(edu.startYear || edu.endYear) && (
                <p className="text-[10px] text-gray-500">
                  {edu.startYear}
                  {edu.endYear && ` – ${edu.endYear}`}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section className="mb-6">
          <SectionTitle>Core Skills</SectionTitle>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span
                key={s}
                className="rounded-md bg-indigo-50 px-2.5 py-1 text-[10px] font-medium text-indigo-800"
              >
                {s}
              </span>
            ))}
          </div>
        </section>
      )}

      {projects.filter((p) => p.title.trim()).length > 0 && (
        <section>
          <SectionTitle>Projects</SectionTitle>
          {projects
            .filter((p) => p.title.trim())
            .map((p) => (
              <div key={p.id} className="mb-2">
                <p className="text-[11px] font-bold text-gray-900">{p.title}</p>
                {p.description && (
                  <p className="text-[10px] text-gray-600">{p.description}</p>
                )}
              </div>
            ))}
        </section>
      )}
    </ResumePage>
  );
}
