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

export default function ClassicProfessionalTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects } =
    data;
  const jobs = filledExperience(experience);
  const schools = filledEducation(education);
  const contacts = contactItems(personalInfo);

  return (
    <ResumePage padding="p-12">
      <div style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
        <header className="mb-8 border-b-2 border-gray-800 pb-5 text-center">
          <h1 className="text-[26px] font-bold uppercase tracking-[0.08em] text-gray-900">
            {personalInfo.fullName || "Your Name"}
          </h1>
          <p className="mt-2 text-[14px] italic text-gray-700">
            {personalInfo.jobTitle || "Target Job Title"}
          </p>
          {contacts.length > 0 && (
            <p className="mt-3 text-[10px] tracking-wide text-gray-600">
              {contacts.join("  ·  ")}
            </p>
          )}
        </header>

        {!hasResumeContent(data) && <EmptyStateHint />}

        {summary && (
          <section className="mb-7">
            <h2 className="mb-2 border-b border-gray-400 pb-0.5 text-center text-[11px] font-bold uppercase tracking-widest text-gray-800">
              Summary
            </h2>
            <p className="text-justify text-[11px] leading-[1.7] text-gray-800">
              {summary}
            </p>
          </section>
        )}

        {jobs.length > 0 && (
          <section className="mb-7">
            <h2 className="mb-3 border-b border-gray-400 pb-0.5 text-center text-[11px] font-bold uppercase tracking-widest text-gray-800">
              Experience
            </h2>
            {jobs.map((exp) => {
              const dates = formatDateRange(
                exp.startDate,
                exp.endDate,
                exp.current
              );
              return (
                <div key={exp.id} className="mb-4">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-bold text-gray-900">
                      {exp.company || "Company Name"}
                    </span>
                    {dates && (
                      <span className="text-gray-600">{dates}</span>
                    )}
                  </div>
                  <p className="text-[11px] italic text-gray-700">
                    {exp.role || "Job Title"}
                  </p>
                  <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-[10.5px] leading-[1.6] text-gray-800">
                    {bulletsToLines(exp.bullets).map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </section>
        )}

        {schools.length > 0 && (
          <section className="mb-7">
            <h2 className="mb-3 border-b border-gray-400 pb-0.5 text-center text-[11px] font-bold uppercase tracking-widest text-gray-800">
              Education
            </h2>
            {schools.map((edu) => (
              <div key={edu.id} className="mb-2 text-[11px]">
                <p className="font-bold">{edu.institution}</p>
                <p>
                  {edu.degree}
                  {edu.field && `, ${edu.field}`}
                </p>
              </div>
            ))}
          </section>
        )}

        {skills.length > 0 && (
          <section className="mb-7">
            <h2 className="mb-2 border-b border-gray-400 pb-0.5 text-center text-[11px] font-bold uppercase tracking-widest text-gray-800">
              Skills
            </h2>
            <p className="text-center text-[11px]">{skills.join(" · ")}</p>
          </section>
        )}

        {projects.filter((p) => p.title.trim()).length > 0 && (
          <section>
            <h2 className="mb-2 border-b border-gray-400 pb-0.5 text-center text-[11px] font-bold uppercase tracking-widest text-gray-800">
              Projects
            </h2>
            {projects
              .filter((p) => p.title.trim())
              .map((p) => (
                <p key={p.id} className="mb-1 text-[11px]">
                  <strong>{p.title}</strong>
                  {p.description && ` — ${p.description}`}
                </p>
              ))}
          </section>
        )}
      </div>
    </ResumePage>
  );
}
