"use client";

import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface BeforeAfterCardProps {
  title: string;
  before: string;
  after: string;
  maxChars?: number;
  onCopy?: () => void;
}

export default function BeforeAfterCard({
  title,
  before,
  after,
  maxChars,
  onCopy,
}: BeforeAfterCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(after);
    onCopy?.();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <h3 className="font-display text-sm font-semibold text-white">{title}</h3>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/60 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-accent-teal" /> Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" /> Copy
            </>
          )}
        </button>
      </div>
      <div className="grid gap-0 md:grid-cols-2">
        <div className="border-b border-white/10 p-5 md:border-b-0 md:border-r">
          <p className="mb-2 text-[10px] uppercase tracking-wider text-white/30">
            Before
          </p>
          <p className="text-sm leading-relaxed text-white/40 line-through decoration-white/20">
            {before || "—"}
          </p>
        </div>
        <div className="p-5 ring-1 ring-inset ring-accent-blue/30 bg-accent-blue/[0.04]">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[10px] uppercase tracking-wider text-accent-blue">
              Optimized
            </p>
            {maxChars !== undefined && (
              <span
                className={`text-[10px] ${
                  after.length > maxChars ? "text-accent-rose" : "text-white/40"
                }`}
              >
                {after.length} / {maxChars}
              </span>
            )}
          </div>
          <p className="text-sm leading-relaxed text-white">{after}</p>
        </div>
      </div>
    </div>
  );
}
