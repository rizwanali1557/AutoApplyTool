"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Features", href: "/#how-it-works" },
  { label: "Tools", href: "/#tools" },
  { label: "Templates", href: "/templates" },
  { label: "Resources", href: "/resources" },
  { label: "Pricing", href: "#" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="border-b border-white/10 bg-deck/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-[72px] md:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-accent-violet shadow-[0_0_20px_rgba(167,139,250,0.35)]">
              <span className="font-display text-sm font-bold text-white">
                CS
              </span>
            </div>
            <span className="font-display text-base font-bold text-white md:text-lg">
              CareerShield AI
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-white/60 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-5 lg:flex">
            <Link
              href="/login"
              className="text-sm font-medium text-white/60 transition-colors hover:text-white"
            >
              Log In
            </Link>
            <Link
              href="/get-started"
              className="rounded-full bg-accent-violet px-5 py-2 text-sm font-semibold text-white shadow-[0_0_24px_rgba(167,139,250,0.35)] transition-all hover:bg-accent-violet/90 hover:shadow-[0_0_32px_rgba(167,139,250,0.5)]"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/80 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-deck/95 px-4 py-4 backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="px-3 text-sm font-medium text-white/60 hover:text-white"
              >
                Log In
              </Link>
              <Link
                href="/get-started"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-accent-violet px-5 py-2.5 text-center text-sm font-semibold text-white"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
