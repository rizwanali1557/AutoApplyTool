"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Download, Loader2, Mail } from "lucide-react";
import type { GenerateCoverLetterResponse } from "@/types/cover-letter";
import type { CoverLetterFormData } from "@/types/cover-letter";
import { formatCoverLetterExport } from "@/lib/coverLetterApi";

interface Props {
  result: GenerateCoverLetterResponse | null;
  form: CoverLetterFormData;
  loading: boolean;
  onDownload: () => void;
  downloading: boolean;
}

export default function CoverLetterPreviewPanel({
  result,
  form,
  loading,
  onDownload,
  downloading,
}: Props) {
  const [copied, setCopied] = useState(false);
  const [copiedSubject, setCopiedSubject] = useState(false);

  const copyLetter = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(
      formatCoverLetterExport(result, form)
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copySubject = async () => {
    if (!result?.subjectLine) return;
    await navigator.clipboard.writeText(result.subjectLine);
    setCopiedSubject(true);
    setTimeout(() => setCopiedSubject(false), 2000);
  };

  const wordCount = result?.coverLetter
    ? result.coverLetter.split(/\s+/).filter(Boolean).length
    : 0;

  return (
    <div className="flex h-full min-h-[480px] flex-col rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl lg:min-h-0">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-accent-rose" />
          <span className="font-display text-sm font-semibold text-white">
            Letter preview
          </span>
        </div>
        {result && (
          <span className="text-xs text-white/40">{wordCount} words</span>
        )}
      </div>

      <div className="relative flex flex-1 flex-col overflow-hidden p-5">
        {loading ? (
          <div className="flex flex-1 flex-col gap-4">
            <div className="h-4 w-1/3 animate-pulse rounded bg-white/10" />
            <div className="space-y-2">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="h-3 animate-pulse rounded bg-white/10"
                  style={{ width: `${70 + (i % 3) * 10}%` }}
                />
              ))}
            </div>
          </div>
        ) : result ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="custom-scroll flex flex-1 flex-col overflow-y-auto"
          >
            {result.subjectLine && (
              <div className="mb-4 rounded-xl border border-accent-rose/20 bg-accent-rose/5 px-4 py-3">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-accent-rose">
                    Email subject
                  </span>
                  <button
                    type="button"
                    onClick={copySubject}
                    className="text-xs text-white/50 hover:text-white"
                  >
                    {copiedSubject ? (
                      <span className="flex items-center gap-1 text-accent-teal">
                        <Check className="h-3 w-3" /> Copied
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <Copy className="h-3 w-3" /> Copy
                      </span>
                    )}
                  </button>
                </div>
                <p className="text-sm text-white">{result.subjectLine}</p>
              </div>
            )}

            <div
              id="cover-letter-preview-export"
              className="flex-1 rounded-xl border border-white/10 bg-white p-6 text-gray-900 shadow-inner"
            >
              <div className="mb-6 border-b border-gray-200 pb-4 text-sm text-gray-500">
                <p>{form.fullName}</p>
                <p>{form.email}</p>
                {form.phone && <p>{form.phone}</p>}
                {form.location && <p>{form.location}</p>}
              </div>
              <div className="whitespace-pre-wrap text-sm leading-relaxed text-gray-800">
                {result.coverLetter}
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-rose/10 text-accent-rose">
              <Mail className="h-8 w-8" />
            </div>
            <p className="font-display text-lg font-semibold text-white/70">
              Your letter appears here
            </p>
            <p className="mt-2 max-w-xs text-sm text-white/40">
              Fill in the job details and click Generate — AI will write a
              personalized cover letter for this application.
            </p>
          </div>
        )}
      </div>

      {result && (
        <div className="flex gap-2 border-t border-white/10 p-4">
          <button
            type="button"
            onClick={copyLetter}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-accent-teal" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> Copy letter
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onDownload}
            disabled={downloading}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent-rose/90 py-2.5 text-sm font-semibold text-white hover:bg-accent-rose disabled:opacity-50"
          >
            {downloading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            Download PDF
          </button>
        </div>
      )}
    </div>
  );
}
