#!/usr/bin/env node
/**
 * Guard: the academy's photographs must not enter a public repository before the academy
 * confirms written publication permission from the people in them.
 *
 * This repository is public. Gating the /gallery route in the app does nothing about that —
 * a photograph committed to public/gallery/ is published on GitHub the moment it is pushed,
 * and deleting it later does not remove it from the history. So the real protection is that
 * the files are never tracked, and that is what this checks.
 *
 * The invariant: while data/gallery.ts says consent is "pending", git must track no file
 * under public/gallery/. Once consent is "granted", committing them is the intended step and
 * this check stands down.
 *
 * Run by CI (npm run check:photos) alongside the security-header guard.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const CONSENT_RE = /export const GALLERY_CONSENT: PublicationConsent = "(pending|granted)"/;

const source = fs.readFileSync(new URL("../data/gallery.ts", import.meta.url), "utf8");
const match = source.match(CONSENT_RE);
if (!match) {
  console.error("FAIL  could not read GALLERY_CONSENT from data/gallery.ts.");
  console.error("      The consent gate is a safety control — if it has been renamed or");
  console.error("      removed, update this check deliberately rather than deleting it.");
  process.exit(1);
}
const consent = match[1];

let tracked = [];
try {
  const out = execFileSync("git", ["ls-files", "--", "public/gallery"], { encoding: "utf8" });
  tracked = out.split("\n").map((line) => line.trim()).filter(Boolean);
} catch (error) {
  console.error("FAIL  could not ask git which files are tracked:", error.message);
  process.exit(1);
}

const onDisk = fs.existsSync("public/gallery")
  ? fs.readdirSync("public/gallery").filter((f) => !f.startsWith("."))
  : [];

console.log(`consent: ${consent}`);
console.log(`photographs on this machine: ${onDisk.length}`);
console.log(`photographs tracked by git:  ${tracked.length}`);

if (consent === "granted") {
  console.log("\nOK  consent is granted — publishing these photographs is intended.");
  process.exit(0);
}

if (tracked.length > 0) {
  console.error(`\nFAIL  ${tracked.length} photograph(s) are staged for a PUBLIC repository`);
  console.error("      while publication consent is still pending:\n");
  for (const file of tracked) console.error(`        ${file}`);
  console.error("\n      Remove them from the index (git rm --cached <file>) and keep the");
  console.error("      /public/gallery/ entry in .gitignore until the academy confirms");
  console.error("      written permission, then set GALLERY_CONSENT to \"granted\".");
  process.exit(1);
}

console.log("\nOK  consent is pending and no photograph is tracked by git.");
