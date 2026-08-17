"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import BackgroundOrbs from "@/components/BackgroundOrbs";
import CoverLetterForm from "@/components/cover-letter/CoverLetterForm";
import CoverLetterPreviewPanel from "@/components/cover-letter/CoverLetterPreviewPanel";
import {
  EMPTY_COVER_LETTER,
  type CoverLetterFormData,
  type GenerateCoverLetterResponse,
} from "@/types/cover-letter";
import {
  useCoverLetterAutosave,
  loadCoverLetterDraft,
  loadCoverLetterResult,
  saveCoverLetterResult,
} from "@/lib/coverLetterStorage";
import {
  generateCoverLetter,
  validateCoverLetterForm,
} from "@/lib/coverLetterApi";
import { sanitizeFilename } from "@/lib/resumeApi";

export default function CoverLetterPage() {
  const [data, setData] = useState<CoverLetterFormData>(EMPTY_COVER_LETTER);
  const [result, setResult] = useState<GenerateCoverLetterResponse | null>(
    null
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const { lastSaved } = useCoverLetterAutosave(data);

  useEffect(() => {
    const draft = loadCoverLetterDraft();
    if (draft) setData(draft);
    setResult(loadCoverLetterResult());
    setHydrated(true);
  }, []);

  const handleError = (msg: string) => {
    setErrorMsg(msg);
    setTimeout(() => setErrorMsg(null), 5000);
  };

  const handleGenerate = async () => {
    const errs = validateCoverLetterForm(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      handleError("Fill in the required fields before generating");
      return;
    }

    setGenerating(true);
    setErrorMsg(null);
    try {
      const generated = await generateCoverLetter(data);
      setResult(generated);
      saveCoverLetterResult(generated);
    } catch (e) {
      handleError(e instanceof Error ? e.message : "Generation failed");
    } finally {
      setGenerating(false);
    }
  };

  const downloadPdf = useCallback(async () => {
    if (!result) return;
    setDownloading(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF } = await import("jspdf");

      const el = document.getElementById("cover-letter-preview-export");
      if (!el) throw new Error("Preview not found");

      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const name = sanitizeFilename(data.fullName || "Cover-Letter");
      const company = sanitizeFilename(data.companyName || "Application");
      pdf.save(`${name}-${company}-Cover-Letter.pdf`);
    } catch (e) {
      handleError("PDF export failed. Try Copy letter instead.");
      console.error(e);
    } finally {
      setDownloading(false);
    }
  }, [result, data.fullName, data.companyName]);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-deck">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-rose border-t-transparent" />
      </div>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <BackgroundOrbs />
      <div className="relative z-10 mx-auto max-w-[1600px] px-4 py-8 md:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-rose/20 text-accent-rose">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-white md:text-3xl">
                AI Cover Letter
              </h1>
              <p className="text-xs text-white/40">
                {lastSaved
                  ? `Last saved ${lastSaved.toLocaleTimeString()}`
                  : "Autosave enabled · Personalized for every application"}
              </p>
            </div>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-accent-rose/30 bg-accent-rose/10 px-4 py-3 text-sm text-accent-rose">
            {errorMsg}
          </div>
        )}

        <div className="flex flex-col gap-6 lg:h-[calc(100vh-10rem)] lg:flex-row">
          <div className="flex min-h-[480px] flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl lg:w-[44%] lg:min-h-0 lg:p-6">
            <CoverLetterForm
              data={data}
              onChange={setData}
              errors={errors}
              onGenerate={handleGenerate}
              generating={generating}
            />
          </div>

          <div className="lg:w-[56%] lg:min-h-0">
            <CoverLetterPreviewPanel
              result={result}
              form={data}
              loading={generating}
              onDownload={downloadPdf}
              downloading={downloading}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
