import { mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "careershield-auto-apply", "dist");
const publicDir = join(root, "public");
const zipOut = join(publicDir, "careershield-auto-apply.zip");

if (!existsSync(dist)) {
  console.error("Extension dist/ not found. Run npm run extension:build first.");
  process.exit(1);
}

mkdirSync(publicDir, { recursive: true });

if (process.platform === "win32") {
  execSync(
    `powershell -NoProfile -Command "Compress-Archive -Path '${dist}\\*' -DestinationPath '${zipOut}' -Force"`,
    { stdio: "inherit", cwd: root }
  );
} else {
  execSync(`cd "${dist}" && zip -r "${zipOut}" .`, {
    stdio: "inherit",
    cwd: root,
  });
}

console.log(`Created ${zipOut}`);
