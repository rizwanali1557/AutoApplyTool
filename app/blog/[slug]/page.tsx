import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CompanyPageLayout from "@/components/company/CompanyPageLayout";
import { blogPosts, getBlogPost } from "@/lib/blogPosts";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: `${post.title} — CareerShield AI Blog`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  return (
    <CompanyPageLayout
      badge={post.category}
      title={post.title}
      description={`${post.date} · ${post.readTime} · ${post.author}`}
      backHref="/blog"
      backLabel="Back to blog"
      accent="violet"
    >
      <article className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl md:p-10">
        {post.content.map((paragraph) => (
          <p
            key={paragraph.slice(0, 50)}
            className="text-sm leading-relaxed text-white/60 md:text-base"
          >
            {paragraph}
          </p>
        ))}
      </article>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
        <p className="text-sm text-white/50">
          Ready to put this into practice?
        </p>
        <Link
          href="/get-started"
          className="mt-4 inline-flex rounded-xl bg-gradient-to-r from-accent-violet to-cyan-400 px-6 py-3 text-sm font-semibold text-white"
        >
          Open your toolkit
        </Link>
      </div>
    </CompanyPageLayout>
  );
}
