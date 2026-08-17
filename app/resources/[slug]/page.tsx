import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import BackgroundOrbs from "@/components/BackgroundOrbs";
import {
  getResourceArticle,
  getResourceArticleSlugs,
} from "@/lib/resourceArticles";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return getResourceArticleSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const article = getResourceArticle(params.slug);
  if (!article) return { title: "Resource Not Found" };
  return {
    title: `${article.title} — CareerShield AI`,
    description: article.sections[0]?.paragraphs?.[0]?.slice(0, 160) ?? article.title,
  };
}

export default function ResourceArticlePage({ params }: Props) {
  const article = getResourceArticle(params.slug);
  if (!article) notFound();

  return (
    <main className="relative min-h-screen overflow-hidden">
      <BackgroundOrbs />
      <div className="relative z-10 mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-16">
        <Link
          href="/resources"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to resources
        </Link>

        <span className="mb-4 inline-block rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-400">
          {article.category}
        </span>
        <h1 className="font-display text-3xl font-bold text-white md:text-4xl">
          {article.title}
        </h1>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-white/40">
          <Clock className="h-3.5 w-3.5" />
          {article.readTime}
        </p>

        <article className="mt-10 space-y-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl md:p-10">
          {article.sections.map((section, i) => (
            <section key={i}>
              {section.heading && (
                <h2 className="font-display text-lg font-semibold text-white">
                  {section.heading}
                </h2>
              )}
              <div className={`space-y-3 ${section.heading ? "mt-3" : ""}`}>
                {section.paragraphs?.map((p) => (
                  <p
                    key={p.slice(0, 50)}
                    className="text-sm leading-relaxed text-white/60 md:text-base"
                  >
                    {p}
                  </p>
                ))}
              </div>
              {section.list && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/60 md:text-base">
                  {section.list.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        {article.relatedTool && (
          <div className="mt-8 rounded-2xl border border-accent-violet/20 bg-accent-violet/5 p-6 text-center">
            <p className="text-sm text-white/50">Put this into practice</p>
            <Link
              href={article.relatedTool.href}
              className="mt-4 inline-flex rounded-xl bg-gradient-to-r from-accent-violet to-cyan-400 px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
            >
              {article.relatedTool.label}
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
