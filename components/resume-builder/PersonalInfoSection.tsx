"use client";

import type { PersonalInfo } from "@/types/resume";
import SectionCard, { inputClass, labelClass } from "./SectionCard";

interface Props {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
  errors: Record<string, string>;
  embedded?: boolean;
  open?: boolean;
  onToggle?: () => void;
}

function PersonalInfoFields({
  data,
  onChange,
  errors,
}: {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
  errors: Record<string, string>;
}) {
  const set = (field: keyof PersonalInfo, value: string) =>
    onChange({ ...data, [field]: value });

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className={labelClass}>Full name *</label>
        <input
          className={inputClass}
          value={data.fullName}
          onChange={(e) => set("fullName", e.target.value)}
          placeholder="Alex Johnson"
        />
        {errors.fullName && (
          <p className="mt-1 text-xs text-accent-rose">{errors.fullName}</p>
        )}
      </div>
      <div className="sm:col-span-2">
        <label className={labelClass}>Target job title *</label>
        <input
          className={inputClass}
          value={data.jobTitle}
          onChange={(e) => set("jobTitle", e.target.value)}
          placeholder="Senior Software Engineer"
        />
        {errors.jobTitle && (
          <p className="mt-1 text-xs text-accent-rose">{errors.jobTitle}</p>
        )}
      </div>
      <div>
        <label className={labelClass}>Email *</label>
        <input
          type="email"
          className={inputClass}
          value={data.email}
          onChange={(e) => set("email", e.target.value)}
          placeholder="you@email.com"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-accent-rose">{errors.email}</p>
        )}
      </div>
      <div>
        <label className={labelClass}>Phone</label>
        <input
          className={inputClass}
          value={data.phone}
          onChange={(e) => set("phone", e.target.value)}
          placeholder="+1 (555) 000-0000"
        />
      </div>
      <div>
        <label className={labelClass}>Location</label>
        <input
          className={inputClass}
          value={data.location}
          onChange={(e) => set("location", e.target.value)}
          placeholder="San Francisco, CA"
        />
      </div>
      <div>
        <label className={labelClass}>LinkedIn URL</label>
        <input
          className={inputClass}
          value={data.linkedin ?? ""}
          onChange={(e) => set("linkedin", e.target.value)}
          placeholder="linkedin.com/in/you"
        />
      </div>
      <div className="sm:col-span-2">
        <label className={labelClass}>Portfolio / Website</label>
        <input
          className={inputClass}
          value={data.website ?? ""}
          onChange={(e) => set("website", e.target.value)}
          placeholder="yoursite.com"
        />
      </div>
    </div>
  );
}

export default function PersonalInfoSection(props: Props) {
  if (props.embedded) {
    return (
      <div>
        <h3 className="mb-4 font-display text-lg font-semibold text-white">
          Personal Information
        </h3>
        <PersonalInfoFields {...props} />
      </div>
    );
  }
  return (
    <SectionCard
      title="Personal Info"
      open={props.open!}
      onToggle={props.onToggle!}
    >
      <PersonalInfoFields {...props} />
    </SectionCard>
  );
}
