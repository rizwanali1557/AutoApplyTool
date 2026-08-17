"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import BackgroundOrbs from "@/components/BackgroundOrbs";
import ResumeForm from "@/components/resume-builder/ResumeForm";
import ResumePreviewPanel from "@/components/resume-builder/ResumePreviewPanel";
import {
  EMPTY_RESUME,
  createExperience,
  type ResumeData,
  type TemplateId,
} from "@/types/resume";
import { useAutosave, loadResumeDraft } from "@/lib/useAutosave";
import { polishResume, validateResume, sanitizeFilename } from "@/lib/resumeApi";

export default function ResumeBuilderPage() {
  const [data, setData] = useState<ResumeData>(EMPTY_RESUME);
  const [templateId, setTemplateId] = useState<TemplateId>("modern-minimal");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const [polishingSummary, setPolishingSummary] = useState(false);
  const [polishingExpId, setPolishingExpId] = useState<string | null>(null);
  const [suggestingSkills, setSuggestingSkills] = useState(false);
  const [polishingFull, setPolishingFull] = useState(false);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const { lastSaved } = useAutosave(data);

  useEffect(() => {
    const draft = loadResumeDraft<ResumeData>();
    if (draft) {
      setData({
        ...draft,
        experience:
          draft.experience.length === 0
            ? [createExperience()]
            : draft.experience,
      });
    } else {
      setData({ ...EMPTY_RESUME, experience: [createExperience()] });
    }
    setHydrated(true);
  }, []);

  const jobTitle = data.personalInfo.jobTitle || "Professional";

  const handleError = (msg: string) => {
    setErrorMsg(msg);
    setTimeout(() => setErrorMsg(null), 5000);
  };

  const polishSummary = async () => {
    if (!data.summary.trim()) return;
    setPolishingSummary(true);
    try {
      const result = (await polishResume("summary", jobTitle, data.summary)) as {
        summary: string;
      };
      setData((d) => ({ ...d, summary: result.summary }));
    } catch (e) {
      handleError(e instanceof Error ? e.message : "Polish failed");
    } finally {
      setPolishingSummary(false);
    }
  };

  const polishExperience = async (id: string) => {
    const exp = data.experience.find((e) => e.id === id);
    if (!exp) return;
    setPolishingExpId(id);
    try {
      const result = (await polishResume(
        "experience",
        jobTitle,
        exp.bullets.filter(Boolean)
      )) as { bullets: string[] };
      setData((d) => ({
        ...d,
        experience: d.experience.map((e) =>
          e.id === id ? { ...e, bullets: result.bullets } : e
        ),
      }));
    } catch (e) {
      handleError(e instanceof Error ? e.message : "Polish failed");
    } finally {
      setPolishingExpId(null);
    }
  };

  const suggestSkills = async () => {
    setSuggestingSkills(true);
    try {
      const result = (await polishResume("skills", jobTitle, {
        experience: data.experience,
        summary: data.summary,
        existingSkills: data.skills,
      })) as { suggestedSkills: string[] };
      const merged = [
        ...data.skills,
        ...result.suggestedSkills.filter((s) => !data.skills.includes(s)),
      ];
      setData((d) => ({ ...d, skills: merged }));
    } catch (e) {
      handleError(e instanceof Error ? e.message : "Suggest failed");
    } finally {
      setSuggestingSkills(false);
    }
  };

  const polishFull = async () => {
    const errs = validateResume(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      handleError("Fill in name, job title, and email before polishing");
      return;
    }
    setPolishingFull(true);
    setPreviewLoading(true);
    try {
      const result = (await polishResume("full", jobTitle, data)) as ResumeData;
      setData((prev) => ({
        ...prev,
        summary: result.summary ?? prev.summary,
        experience: prev.experience.map((exp, i) => ({
          ...exp,
          bullets: result.experience?.[i]?.bullets ?? exp.bullets,
        })),
        skills:
          result.skills?.length > 0
            ? Array.from(new Set([...prev.skills, ...result.skills]))
            : prev.skills,
      }));
    } catch (e) {
      handleError(e instanceof Error ? e.message : "Polish failed");
    } finally {
      setPolishingFull(false);
      setPreviewLoading(false);
    }
  };

  const downloadPdf = useCallback(async () => {
    const errs = validateResume(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      handleError("Fill required fields before downloading");
      return;
    }

    setDownloading(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF } = await import("jspdf");

      const el = document.getElementById("resume-preview-export");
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

      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, Math.min(imgHeight, pageHeight));
      pdf.save(`${sanitizeFilename(data.personalInfo.fullName)}-Resume.pdf`);
    } catch (e) {
      handleError("PDF export failed. Please try again.");
      console.error(e);
    } finally {
      setDownloading(false);
    }
  }, [data]);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-deck">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-violet border-t-transparent" />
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
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-indigo/20 text-accent-indigo">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-white md:text-3xl">
                AI Resume Builder
              </h1>
              <p className="text-xs text-white/40">
                {lastSaved
                  ? `Last saved ${lastSaved.toLocaleTimeString()}`
                  : "Autosave enabled"}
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
            <ResumeForm
              data={data}
              onChange={setData}
              errors={errors}
              onPolishSummary={polishSummary}
              onPolishExperience={polishExperience}
              onSuggestSkills={suggestSkills}
              onPolishFull={polishFull}
              polishingSummary={polishingSummary}
              polishingExperienceId={polishingExpId}
              suggestingSkills={suggestingSkills}
              polishingFull={polishingFull}
            />
          </div>

          <div className="lg:w-[56%] lg:min-h-0">
            <ResumePreviewPanel
              data={data}
              templateId={templateId}
              onTemplateChange={setTemplateId}
              loading={previewLoading}
              onDownload={downloadPdf}
              downloading={downloading}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
