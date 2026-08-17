import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import CompanyPageLayout from "@/components/company/CompanyPageLayout";
import { blogPosts } from "@/lib/blogPosts";

export const metadata: Metadata = {
  title: "Blog — CareerShield AI",
  description:
    "Career advice, resume tips, interview prep, and job search strategies from the CareerShield team.",
};

export default function BlogPage() {
  return (
    <CompanyPageLayout
      badge="Blog"
      title="Career insights & playbooks"
      description="Practical guides on resumes, interviews, LinkedIn, and upskilling — written for job seekers who need answers, not fluff."
      accent="violet"
    >
      <div className="space-y-4">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all hover:border-white/20 hover:bg-white/[0.06]"
          >
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-accent-violet/30 bg-accent-violet/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-violet">
                {post.category}
              </span>
              <span className="text-xs text-white/35">{post.date}</span>
            </div>
            <h2 className="font-display text-lg font-semibold text-white transition-colors group-hover:text-accent-violet">
              {post.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/45">
              {post.excerpt}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs text-white/30">
                <Clock className="h-3 w-3" />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-accent-violet opacity-0 transition-opacity group-hover:opacity-100">
                Read article
                <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </CompanyPageLayout>
  );
}
