/**
 * Creates rentgo-hostinger.zip for Hostinger "Upload ZIP" deployment.
 * Excludes node_modules, .next, .git, and local env files.
 *
 * Usage: npm run zip:hostinger
 */
import { execSync } from "node:child_process";
import { existsSync, unlinkSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "rentgo-hostinger.zip");

const excludes = [
  "node_modules",
  ".next",
  "out",
  ".git",
  "rentgo-hostinger.zip",
  ".env",
  ".env.local",
  ".env.production",
  ".env.development",
];

if (existsSync(output)) {
  unlinkSync(output);
}

const excludeFlags = excludes.map((e) => `--exclude=${e}`).join(" ");

// Windows 10+ and Linux both include tar
execSync(`tar -a -c -f "${output}" ${excludeFlags} -C "${root}" .`, {
  stdio: "inherit",
  shell: true,
});

console.log(`\nCreated: ${output}`);
console.log("Upload this ZIP in Hostinger hPanel → Websites → Add Website → Node.js Web App → ZIP upload");
