import type { TemplateProps } from "./shared";
import {
  ResumePage,
  formatDateRange,
  bulletsToLines,
  filledExperience,
  filledEducation,
  EmptyStateHint,
  hasResumeContent,
} from "./shared";

export default function BoldTwoColumnTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects } =
    data;
  const jobs = filledExperience(experience);
  const schools = filledEducation(education);

  return (
    <ResumePage padding="p-0">
      <div className="flex min-h-[842px]">
        <aside className="w-[34%] shrink-0 bg-slate-800 px-5 py-8 text-white">
          <h1 className="text-[20px] font-bold leading-tight">
            {personalInfo.fullName || "Your Name"}
          </h1>
          <p className="mt-2 text-[11px] font-medium text-teal-300">
            {personalInfo.jobTitle || "Target Job Title"}
          </p>

          <div className="mt-8 space-y-4 text-[10px]">
            {personalInfo.email && (
              <div>
                <p className="mb-0.5 text-[9px] font-bold uppercase tracking-widest text-teal-400">
                  Email
                </p>
                <p className="break-all text-slate-200">{personalInfo.email}</p>
              </div>
            )}
            {personalInfo.phone && (
              <div>
                <p className="mb-0.5 text-[9px] font-bold uppercase tracking-widest text-teal-400">
                  Phone
                </p>
                <p>{personalInfo.phone}</p>
              </div>
            )}
            {personalInfo.location && (
              <div>
                <p className="mb-0.5 text-[9px] font-bold uppercase tracking-widest text-teal-400">
                  Location
                </p>
                <p>{personalInfo.location}</p>
              </div>
            )}
            {personalInfo.linkedin && (
              <div>
                <p className="mb-0.5 text-[9px] font-bold uppercase tracking-widest text-teal-400">
                  LinkedIn
                </p>
                <p className="break-all text-slate-200">{personalInfo.linkedin}</p>
              </div>
            )}
          </div>

          {skills.length > 0 && (
            <div className="mt-8">
              <h2 className="mb-3 border-b border-teal-500/40 pb-1 text-[9px] font-bold uppercase tracking-widest text-teal-400">
                Skills
              </h2>
              <ul className="space-y-1.5 text-[10px] text-slate-200">
                {skills.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-teal-400" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {schools.length > 0 && (
            <div className="mt-8">
              <h2 className="mb-3 border-b border-teal-500/40 pb-1 text-[9px] font-bold uppercase tracking-widest text-teal-400">
                Education
              </h2>
              {schools.map((edu) => (
                <div key={edu.id} className="mb-3 text-[10px]">
                  <p className="font-semibold text-white">{edu.degree}</p>
                  <p className="text-slate-300">{edu.institution}</p>
                  {(edu.startYear || edu.endYear) && (
                    <p className="text-slate-500">
                      {edu.startYear}–{edu.endYear}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </aside>

        <main className="flex-1 px-7 py-8 text-gray-800">
          {!hasResumeContent(data) && <EmptyStateHint />}

          {summary && (
            <section className="mb-7">
              <h2 className="mb-2 text-[11px] font-bold uppercase tracking-widest text-slate-800">
                Profile
              </h2>
              <p className="text-[11px] leading-[1.65] text-gray-700">
                {summary}
              </p>
            </section>
          )}

          {jobs.length > 0 && (
            <section className="mb-7">
              <h2 className="mb-4 text-[11px] font-bold uppercase tracking-widest text-slate-800">
                Experience
              </h2>
              {jobs.map((exp) => {
                const dates = formatDateRange(
                  exp.startDate,
                  exp.endDate,
                  exp.current
                );
                return (
                  <div key={exp.id} className="mb-5">
                    <p className="text-[12px] font-bold text-gray-900">
                      {exp.role || "Job Title"}
                    </p>
                    <p className="text-[11px] text-slate-600">
                      {exp.company || "Company"}
                      {dates && ` · ${dates}`}
                    </p>
                    <ul className="mt-2 space-y-1 pl-4 text-[10.5px] leading-[1.55]">
                      {bulletsToLines(exp.bullets).map((b, i) => (
                        <li key={i} className="list-disc text-gray-700">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </section>
          )}

          {projects.filter((p) => p.title.trim()).length > 0 && (
            <section>
              <h2 className="mb-3 text-[11px] font-bold uppercase tracking-widest text-slate-800">
                Projects
              </h2>
              {projects
                .filter((p) => p.title.trim())
                .map((p) => (
                  <div key={p.id} className="mb-3">
                    <p className="text-[11px] font-bold">{p.title}</p>
                    <p className="text-[10px] text-gray-600">{p.description}</p>
                  </div>
                ))}
            </section>
          )}
        </main>
      </div>
    </ResumePage>
  );
}
