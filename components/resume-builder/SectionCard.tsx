"use client";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/25 outline-none transition-all focus:border-accent-violet/50 focus:ring-1 focus:ring-accent-violet/30";

const labelClass = "mb-1.5 block text-xs font-medium text-white/50";

export { inputClass, labelClass };

interface SectionCardProps {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export default function SectionCard({
  title,
  open,
  onToggle,
  children,
  action,
}: SectionCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-white/[0.03]"
      >
        <span className="font-display text-sm font-semibold text-white">
          {title}
        </span>
        <span className="flex items-center gap-3">
          {action}
          <span className="text-white/40">{open ? "−" : "+"}</span>
        </span>
      </button>
      {open && <div className="border-t border-white/10 px-5 pb-5 pt-4">{children}</div>}
    </div>
  );
}
