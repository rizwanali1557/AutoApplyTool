interface LegalSection {
  title: string;
  paragraphs: string[];
  list?: string[];
}

interface LegalDocumentProps {
  sections: LegalSection[];
  lastUpdated: string;
}

export default function LegalDocument({
  sections,
  lastUpdated,
}: LegalDocumentProps) {
  return (
    <div className="mt-10">
      <p className="mb-8 text-xs text-white/35">Last updated: {lastUpdated}</p>
      <div className="space-y-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl md:p-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-lg font-semibold text-white">
              {section.title}
            </h2>
            <div className="mt-3 space-y-3">
              {section.paragraphs.map((p) => (
                <p
                  key={p.slice(0, 40)}
                  className="text-sm leading-relaxed text-white/55"
                >
                  {p}
                </p>
              ))}
            </div>
            {section.list && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/55">
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
