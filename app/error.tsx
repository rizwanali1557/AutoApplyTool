"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-deck px-4 text-center">
      <h2 className="font-display text-2xl font-bold text-white">
        Something went wrong
      </h2>
      <p className="mt-2 max-w-md text-sm text-white/50">
        {error.message || "An unexpected error occurred."}
      </p>
      <div className="mt-8 flex gap-4">
        <button
          onClick={reset}
          className="rounded-xl bg-accent-violet px-6 py-2.5 text-sm font-semibold text-white"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-xl border border-white/15 px-6 py-2.5 text-sm text-white/70 hover:text-white"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
