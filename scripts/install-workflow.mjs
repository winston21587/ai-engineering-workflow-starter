#!/usr/bin/env node
/**
 * Zero-dependency workflow installer for EXISTING repositories.
 * Copies the modular workflow entrypoints, agents, rules, skills, and templates
 * into a target repository without touching target `src/`, `.env`, or overwriting
 * existing files unless `--force` is passed.
 *
 * Usage:
 *   node scripts/install-workflow.mjs --target /path/to/existing-repo [--dry-run] [--force] [--with-github]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SOURCE_ROOT = path.resolve(__dirname, "..");

function parseArgs(argv) {
  const opts = { target: null, dryRun: false, force: false, withGithub: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--target" && argv[i + 1]) {
      opts.target = path.resolve(argv[++i]);
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--force") {
      opts.force = true;
    } else if (arg === "--with-github") {
      opts.withGithub = true;
    } else if (arg === "--help" || arg === "-h") {
      console.log(
        "Usage: node scripts/install-workflow.mjs --target <dir> [--dry-run] [--force] [--with-github]"
      );
      process.exit(0);
    }
  }
  return opts;
}

const CORE_FILES = [
  "AGENTS.md",
  "GEMINI.md",
  "CLAUDE.md",
  ".cursorrules",
  "WORKFLOW.md",
  "workflow.manifest.json",
  "scripts/check-boundaries.mjs",
];

const CORE_DIRS = [
  ".agents",
  ".agent",
  "docs/templates",
];

const GITHUB_FILES = [
  ".github/copilot-instructions.md",
  ".github/PULL_REQUEST_TEMPLATE.md",
  ".github/workflows/workflow-integrity.yml",
];

function collectFiles(relDir) {
  const absDir = path.join(SOURCE_ROOT, relDir);
  const out = [];
  if (!fs.existsSync(absDir)) return out;
  for (const entry of fs.readdirSync(absDir, { withFileTypes: true })) {
    const childRel = path.join(relDir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectFiles(childRel));
    } else if (entry.isFile()) {
      out.push(childRel);
    }
  }
  return out;
}

const opts = parseArgs(process.argv.slice(2));
if (!opts.target) {
  console.error("ERROR: --target <path-to-existing-repo> is required.");
  process.exit(1);
}
if (!fs.existsSync(opts.target)) {
  console.error(`ERROR: Target directory does not exist: ${opts.target}`);
  process.exit(1);
}

const fileList = [
  ...CORE_FILES,
  ...CORE_DIRS.flatMap(collectFiles),
  ...(opts.withGithub ? GITHUB_FILES : []),
];

let copied = 0;
let skipped = 0;

for (const rel of fileList) {
  const src = path.join(SOURCE_ROOT, rel);
  const dst = path.join(opts.target, rel);
  const exists = fs.existsSync(dst);

  if (exists && !opts.force) {
    console.log(`[SKIP] ${rel} (already exists; pass --force to overwrite)`);
    skipped++;
    continue;
  }

  if (opts.dryRun) {
    console.log(`[DRY-RUN] ${exists ? "OVERWRITE" : "COPY"} ${rel}`);
    copied++;
    continue;
  }

  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
  console.log(`[${exists ? "OVERWRITE" : "COPY"}] ${rel}`);
  copied++;
}

console.log(
  `\nDone${opts.dryRun ? " (dry-run)" : ""}: ${copied} file(s) copied, ${skipped} skipped.`
);
console.log(
  "Next: Fill in Section 1 of AGENTS.md in your target repo, then start with /grill-me."
);
