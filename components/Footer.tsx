import Link from "next/link";

const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "AI Resume Builder", href: "/tools/resume-builder" },
      { label: "Auto Apply", href: "/tools/auto-apply" },
      { label: "Interview Prep", href: "/tools/interview-prep" },
      { label: "Job Tracker", href: "/tools/job-tracker" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
];

const bottomLinks = [
  { label: "Features", href: "/#how-it-works" },
  { label: "Tools", href: "/#tools" },
  { label: "Templates", href: "/templates" },
  { label: "Resources", href: "/resources" },
  { label: "Pricing", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-deck/50 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-accent-violet shadow-[0_0_20px_rgba(167,139,250,0.25)]">
                <span className="font-display text-sm font-bold text-white">
                  CS
                </span>
              </div>
              <span className="font-display text-base font-bold text-white">
                CareerShield AI
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/40">
              Your AI-powered career command center. Build, apply, and track
              so you&apos;re never caught off guard again.
            </p>
          </div>

          {/* Link columns */}
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="font-display text-sm font-semibold text-white">
                {column.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/40 transition-colors hover:text-white/80"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} CareerShield AI. All rights reserved.
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-6">
            {bottomLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs text-white/40 transition-colors hover:text-white/70"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
