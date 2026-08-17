export type JobStatus =
  | "saved"
  | "applied"
  | "interview"
  | "offer"
  | "rejected"
  | "withdrawn";

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  status: JobStatus;
  appliedDate: string;
  interviewDate: string;
  location: string;
  salary: string;
  jobUrl: string;
  notes: string;
  priority: "low" | "medium" | "high";
  updatedAt: string;
  /** Dedup key when auto-imported from Chrome extension */
  extensionSourceKey?: string;
}

export const JOB_TRACKER_STORAGE_KEY = "careershield-job-tracker";

export const STATUS_CONFIG: Record<
  JobStatus,
  { label: string; color: string; bg: string; border: string }
> = {
  saved: {
    label: "Saved",
    color: "text-white/60",
    bg: "bg-white/10",
    border: "border-white/20",
  },
  applied: {
    label: "Applied",
    color: "text-accent-blue",
    bg: "bg-accent-blue/10",
    border: "border-accent-blue/30",
  },
  interview: {
    label: "Interview",
    color: "text-accent-violet",
    bg: "bg-accent-violet/10",
    border: "border-accent-violet/30",
  },
  offer: {
    label: "Offer",
    color: "text-accent-teal",
    bg: "bg-accent-teal/10",
    border: "border-accent-teal/30",
  },
  rejected: {
    label: "Rejected",
    color: "text-accent-rose",
    bg: "bg-accent-rose/10",
    border: "border-accent-rose/30",
  },
  withdrawn: {
    label: "Withdrawn",
    color: "text-white/40",
    bg: "bg-white/5",
    border: "border-white/10",
  },
};

export const STATUS_ORDER: JobStatus[] = [
  "saved",
  "applied",
  "interview",
  "offer",
  "rejected",
  "withdrawn",
];

export function createJobApplication(
  partial?: Partial<JobApplication>
): JobApplication {
  return {
    id: crypto.randomUUID(),
    company: "",
    role: "",
    status: "applied",
    appliedDate: new Date().toISOString().slice(0, 10),
    interviewDate: "",
    location: "",
    salary: "",
    jobUrl: "",
    notes: "",
    priority: "medium",
    updatedAt: new Date().toISOString(),
    ...partial,
  };
}

export function emptyJobForm(): Omit<JobApplication, "id" | "updatedAt"> {
  const { id: _id, updatedAt: _u, ...rest } = createJobApplication();
  return rest;
}
