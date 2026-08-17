import type { JobApplication } from "@/types/job-tracker";
import { createJobApplication } from "@/types/job-tracker";
import type { ExtensionAppliedJob } from "@/lib/extensionBridge";

function sourceKey(entry: ExtensionAppliedJob): string {
  return `ext:${entry.company}:${entry.jobTitle}:${entry.appliedAt}`;
}

function mapExtensionEntry(entry: ExtensionAppliedJob): JobApplication {
  const date = entry.appliedAt.slice(0, 10);
  const siteLabel =
    entry.site === "linkedin"
      ? "LinkedIn"
      : entry.site === "wellfound"
        ? "Wellfound"
        : "Glassdoor";

  return createJobApplication({
    company: entry.company,
    role: entry.jobTitle,
    status: entry.status === "submitted" ? "applied" : "saved",
    appliedDate: date,
    notes: `Live sync · ${siteLabel} · ${entry.matchPercent}% match · ${entry.status === "submitted" ? "Submitted" : "Filled, not submitted"}`,
    extensionSourceKey: sourceKey(entry),
    updatedAt: entry.appliedAt,
  });
}

export function mergeExtensionLogIntoJobs(
  existing: JobApplication[],
  log: ExtensionAppliedJob[]
): { jobs: JobApplication[]; imported: number; updated: number } {
  let imported = 0;
  let updated = 0;
  const next = [...existing];

  for (const entry of log) {
    const key = sourceKey(entry);
    const idx = next.findIndex((j) => j.extensionSourceKey === key);

    if (idx >= 0) {
      const mapped = mapExtensionEntry(entry);
      next[idx] = {
        ...next[idx],
        ...mapped,
        id: next[idx].id,
        extensionSourceKey: key,
        // Keep user edits to salary, location, interview date if they added them
        salary: next[idx].salary || mapped.salary,
        location: next[idx].location || mapped.location,
        interviewDate: next[idx].interviewDate,
        priority: next[idx].priority,
        jobUrl: next[idx].jobUrl,
      };
      updated++;
    } else {
      next.unshift(mapExtensionEntry(entry));
      imported++;
    }
  }

  return { jobs: next, imported, updated };
}
