"use client";

import { Download, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import type { ResumeData, TemplateId } from "@/types/resume";
import ModernMinimalTemplate from "./templates/ModernMinimalTemplate";
import ClassicProfessionalTemplate from "./templates/ClassicProfessionalTemplate";
import BoldTwoColumnTemplate from "./templates/BoldTwoColumnTemplate";
import CompactATSTemplate from "./templates/CompactATSTemplate";

const TEMPLATES: {
  id: TemplateId;
  name: string;
  badge?: string;
  preview: { header: string; layout: "single" | "sidebar" | "classic" | "plain" };
  Preview: React.ComponentType<{ data: ResumeData }>;
}[] = [
  {
    id: "modern-minimal",
    name: "Modern Minimal",
    preview: { header: "bg-indigo-600", layout: "single" },
    Preview: ModernMinimalTemplate,
  },
  {
    id: "classic-professional",
    name: "Classic Pro",
    preview: { header: "bg-gray-800", layout: "classic" },
    Preview: ClassicProfessionalTemplate,
  },
  {
    id: "bold-two-column",
    name: "Bold Sidebar",
    preview: { header: "bg-slate-800", layout: "sidebar" },
    Preview: BoldTwoColumnTemplate,
  },
  {
    id: "compact-ats",
    name: "ATS Safe",
    badge: "Best for ATS",
    preview: { header: "bg-black", layout: "plain" },
    Preview: CompactATSTemplate,
  },
];

function TemplateThumb({
  active,
  name,
  badge,
  preview,
  onClick,
}: {
  active: boolean;
  name: string;
  badge?: string;
  preview: (typeof TEMPLATES)[0]["preview"];
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-xl border p-2 transition-all ${
        active
          ? "border-accent-violet/60 bg-accent-violet/10 ring-1 ring-accent-violet/30"
          : "border-white/10 bg-white/5 hover:border-white/25"
      }`}
    >
      <div className="mb-2 h-16 w-[72px] overflow-hidden rounded-md bg-white shadow-sm">
        {preview.layout === "sidebar" ? (
          <div className="flex h-full">
            <div className={`w-1/3 ${preview.header}`} />
            <div className="flex-1 space-y-1 p-1">
              <div className="h-1 w-full rounded bg-gray-200" />
              <div className="h-1 w-[75%] rounded bg-gray-100" />
            </div>
          </div>
        ) : (
          <div className="p-1.5">
            <div className={`mb-1 h-2 w-full rounded-sm ${preview.header}`} />
            <div className="space-y-0.5">
              <div className="h-0.5 w-full rounded bg-gray-200" />
              <div className="h-0.5 w-[80%] rounded bg-gray-100" />
              <div className="h-0.5 w-full rounded bg-gray-100" />
            </div>
          </div>
        )}
      </div>
      <span className="block text-[10px] font-semibold text-white">{name}</span>
      {badge && (
        <span className="mt-0.5 block text-[8px] text-accent-teal">{badge}</span>
      )}
    </button>
  );
}

interface Props {
  data: ResumeData;
  templateId: TemplateId;
  onTemplateChange: (id: TemplateId) => void;
  loading: boolean;
  onDownload: () => void;
  downloading: boolean;
}

export default function ResumePreviewPanel({
  data,
  templateId,
  onTemplateChange,
  loading,
  onDownload,
  downloading,
}: Props) {
  const active = TEMPLATES.find((t) => t.id === templateId)!;
  const Template = active.Preview;

  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-4 backdrop-blur-xl md:p-5">
      <div className="mb-1 flex items-center justify-between">
        <h3 className="font-display text-sm font-semibold text-white">
          Live Preview
        </h3>
        <span className="text-[10px] text-white/30">Updates as you type</span>
      </div>

      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {TEMPLATES.map((t) => (
          <TemplateThumb
            key={t.id}
            active={templateId === t.id}
            name={t.name}
            badge={t.badge}
            preview={t.preview}
            onClick={() => onTemplateChange(t.id)}
          />
        ))}
      </div>

      <div className="relative flex-1 overflow-auto rounded-xl bg-gradient-to-b from-gray-900/40 to-gray-900/20 p-4 md:p-6 custom-scroll">
        {loading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-deck/70 backdrop-blur-sm">
            <motion.div
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="text-sm font-medium text-white/70"
            >
              AI is polishing your resume...
            </motion.div>
          </div>
        )}
        <div id="resume-preview-export" className="flex justify-center">
          <Template data={data} />
        </div>
      </div>

      <button
        type="button"
        onClick={onDownload}
        disabled={downloading}
        className="cta-glow mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-display text-sm font-semibold text-white disabled:opacity-60"
      >
        {downloading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Generating PDF...
          </>
        ) : (
          <>
            <Download className="h-4 w-4" />
            Download PDF
          </>
        )}
      </button>
    </div>
  );
}

export { TEMPLATES };
