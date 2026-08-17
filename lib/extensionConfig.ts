/** CareerShield Auto Apply Chrome extension — shared web app config */

export const EXTENSION_NAME = "CareerShield Auto Apply";
export const EXTENSION_VERSION = "0.2.0";

/** Zip served from /public — run `npm run extension:zip` after building the extension */
export const EXTENSION_DOWNLOAD_PATH = "/careershield-auto-apply.zip";

/**
 * Optional Chrome Web Store URL — set in .env.local:
 * NEXT_PUBLIC_CHROME_EXTENSION_STORE_URL=https://chrome.google.com/webstore/detail/...
 */
export const CHROME_STORE_URL =
  process.env.NEXT_PUBLIC_CHROME_EXTENSION_STORE_URL?.trim() || "";

export const SUPPORTED_SITES = [
  { name: "LinkedIn", detail: "Jobs & Easy Apply" },
  { name: "Wellfound", detail: "Startup roles" },
  { name: "Glassdoor", detail: "Apply flows" },
] as const;

export const INSTALL_STEPS = [
  {
    step: 1,
    title: "Download the extension",
    detail:
      "Click the button below to download the latest CareerShield Auto Apply package (.zip).",
  },
  {
    step: 2,
    title: "Unzip the folder",
    detail:
      "Extract the zip to a permanent folder on your computer (e.g. Documents/CareerShield-Extension).",
  },
  {
    step: 3,
    title: "Load in Chrome",
    detail:
      "Open chrome://extensions → enable Developer mode → Load unpacked → select the unzipped folder.",
  },
  {
    step: 4,
    title: "Configure & apply",
    detail:
      "Click the extension icon → Options → add your profile & resume. Open LinkedIn, Wellfound, or Glassdoor to start matching jobs.",
  },
] as const;

export const SAFETY_FEATURES = [
  "Never auto-submits — you click Review & Submit for every application",
  "Stops on CAPTCHA — no bypass attempts",
  "Randomized delays between applications (1.5–4s)",
  "Unknown screening questions left blank, not guessed",
] as const;
