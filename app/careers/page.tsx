import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Briefcase } from "lucide-react";
import CompanyPageLayout from "@/components/company/CompanyPageLayout";
import { jobOpenings, companyValues, benefits } from "@/lib/careers";

export const metadata: Metadata = {
  title: "Careers — CareerShield AI",
  description:
    "Join CareerShield AI. Remote-friendly roles in engineering, design, marketing, and customer success.",
};

export default function CareersPage() {
  return (
    <CompanyPageLayout
      badge="Careers"
      title="Help people stay career-ready"
      description="We're a remote-first team building AI tools that matter when someone's livelihood is on the line. If that energizes you, we'd love to meet."
      accent="teal"
    >
      <div>
        <h2 className="font-display text-lg font-semibold text-white">
          Open roles
        </h2>
        <div className="mt-4 space-y-3">
          {jobOpenings.map((job) => (
            <div
              key={job.id}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {job.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-white/40">
                    <span className="flex items-center gap-1">
                      <Briefcase className="h-3 w-3" />
                      {job.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {job.location}
                    </span>
                    <span>{job.type}</span>
                  </div>
                </div>
                <Link
                  href={`/contact?role=${job.id}`}
                  className="shrink-0 rounded-xl border border-accent-teal/30 bg-accent-teal/10 px-4 py-2 text-xs font-semibold text-accent-teal transition-colors hover:bg-accent-teal/20"
                >
                  Apply
                </Link>
              </div>
              <p className="mt-3 text-sm text-white/50">{job.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <h2 className="font-display text-lg font-semibold text-white">
          How we work
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {companyValues.map((v) => (
            <div
              key={v.title}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <h3 className="text-sm font-semibold text-white">{v.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-white/45">
                {v.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <h2 className="font-display text-lg font-semibold text-white">
          Benefits
        </h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {benefits.map((b) => (
            <li
              key={b}
              className="flex items-center gap-2 text-sm text-white/55"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent-teal" />
              {b}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-10 text-sm text-white/40">
        Don&apos;t see a fit?{" "}
        <Link href="/contact" className="text-accent-teal hover:underline">
          Send us a general application
        </Link>
        .
      </p>
    </CompanyPageLayout>
  );
}
