"use client";

import SectionCard, { inputClass, labelClass } from "./SectionCard";
import PolishButton from "./PolishButton";

interface Props {
  summary: string;
  onChange: (summary: string) => void;
  onPolish: () => void;
  polishing: boolean;
  embedded?: boolean;
  open?: boolean;
  onToggle?: () => void;
}

function SummaryFields({ summary, onChange, onPolish, polishing }: Props) {
  return (
    <>
      <div className="mb-3 flex items-center justify-between">
        <label className={labelClass}>2–4 sentences about your background</label>
        <PolishButton onClick={onPolish} loading={polishing} />
      </div>
      <textarea
        className={`${inputClass} min-h-[140px] resize-y`}
        value={summary}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Results-driven engineer with 5+ years building scalable web applications..."
      />
    </>
  );
}

export default function SummarySection(props: Props) {
  if (props.embedded) {
    return (
      <div>
        <h3 className="mb-4 font-display text-lg font-semibold text-white">
          Professional Summary
        </h3>
        <SummaryFields {...props} />
      </div>
    );
  }
  return (
    <SectionCard
      title="Professional Summary"
      open={props.open!}
      onToggle={props.onToggle!}
      action={
        <span onClick={(e) => e.stopPropagation()}>
          <PolishButton onClick={props.onPolish} loading={props.polishing} />
        </span>
      }
    >
      <SummaryFields {...props} />
    </SectionCard>
  );
}
