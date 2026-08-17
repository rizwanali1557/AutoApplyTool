/** Types matching CareerShield Auto Apply extension applied log */

export interface ExtensionAppliedJob {
  jobTitle: string;
  company: string;
  site: string;
  matchPercent: number;
  appliedAt: string;
  status: "submitted" | "filled-not-submitted";
}

export function isExtensionInstalled(): boolean {
  if (typeof document === "undefined") return false;
  return (
    document.documentElement.getAttribute("data-careershield-extension") ===
    "1"
  );
}

export function fetchAppliedLogFromExtension(): Promise<
  ExtensionAppliedJob[]
> {
  return new Promise((resolve, reject) => {
    if (!isExtensionInstalled()) {
      reject(new Error("Install CareerShield Auto Apply extension for live sync"));
      return;
    }

    const handler = (e: Event) => {
      window.removeEventListener("careershield-applied-log", handler);
      const detail = (e as CustomEvent<{ ok?: boolean; payload?: ExtensionAppliedJob[] }>)
        .detail;
      if (detail?.ok && Array.isArray(detail.payload)) {
        resolve(detail.payload);
      } else {
        reject(new Error("Could not read extension log"));
      }
    };

    window.addEventListener("careershield-applied-log", handler);
    window.postMessage(
      { type: "CAREERSHIELD_REQUEST_APPLIED_LOG" },
      window.location.origin
    );

    setTimeout(() => {
      window.removeEventListener("careershield-applied-log", handler);
      reject(new Error("Extension sync timed out — reload the page"));
    }, 4000);
  });
}
