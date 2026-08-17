# CareerShield — Monorepo

Two **separate** projects live in this folder. They do not share a dev server.

| Project | Folder | How to run |
|---------|--------|------------|
| **CareerShield AI** (web app) | `E:\Autoapplytool\` (root) | `npm run dev` → http://localhost:3000 |
| **CareerShield Auto Apply** (Chrome extension) | `careershield-auto-apply\` | `cd careershield-auto-apply` → `npm run build` → load `dist/` in `chrome://extensions` |

## Web app

```bash
cd E:\Autoapplytool
npm run dev
```

## Chrome extension

```bash
cd E:\Autoapplytool\careershield-auto-apply
npm install
npm run build
```

Then Chrome → **Load unpacked** → select `careershield-auto-apply\dist`.

The extension does **not** open in the browser at localhost:3000. It runs inside Chrome on LinkedIn, Wellfound, and Glassdoor only.
