"use client";

import { useState, FormEvent } from "react";
import { Send } from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/25 outline-none transition-all focus:border-accent-violet/50 focus:ring-1 focus:ring-accent-violet/30";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 800);
  };

  if (sent) {
    return (
      <div className="rounded-2xl border border-accent-teal/30 bg-accent-teal/10 p-8 text-center">
        <p className="font-display text-lg font-semibold text-white">
          Message received
        </p>
        <p className="mt-2 text-sm text-white/50">
          Thanks for reaching out. Our team typically responds within 1–2
          business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/50">
            Name
          </label>
          <input
            className={inputClass}
            name="name"
            required
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/50">
            Email
          </label>
          <input
            className={inputClass}
            name="email"
            type="email"
            required
            placeholder="you@company.com"
          />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium text-white/50">
          Subject
        </label>
        <select
          className={`${inputClass} cursor-pointer appearance-none`}
          name="subject"
          required
          defaultValue=""
        >
          <option value="" disabled className="bg-deck-surface">
            Select a topic
          </option>
          <option value="general" className="bg-deck-surface">
            General inquiry
          </option>
          <option value="support" className="bg-deck-surface">
            Product support
          </option>
          <option value="partnership" className="bg-deck-surface">
            Partnerships
          </option>
          <option value="press" className="bg-deck-surface">
            Press & media
          </option>
        </select>
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium text-white/50">
          Message
        </label>
        <textarea
          className={`${inputClass} min-h-[140px] resize-y`}
          name="message"
          required
          placeholder="How can we help?"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-violet to-cyan-400 px-6 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 disabled:opacity-50 sm:w-auto"
      >
        {loading ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send message
          </>
        )}
      </button>
    </form>
  );
}
