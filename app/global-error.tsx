"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#08090D", color: "#fff", fontFamily: "system-ui, sans-serif" }}>
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem", textAlign: "center" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700 }}>Application error</h2>
          <p style={{ marginTop: "0.5rem", opacity: 0.6, fontSize: "0.875rem" }}>
            {error.message || "Please refresh the page."}
          </p>
          <button
            onClick={reset}
            style={{ marginTop: "2rem", padding: "0.625rem 1.5rem", borderRadius: "0.75rem", background: "#a78bfa", color: "#fff", border: "none", cursor: "pointer", fontWeight: 600 }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
