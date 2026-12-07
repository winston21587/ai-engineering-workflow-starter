#!/usr/bin/env node
/**
 * One-command, zero-dependency setup CLI for NEW or EXISTING repositories.
 *
 * Existing project:
 *   npx --yes github:winston21587/ai-engineering-workflow-starter --target .
 *   node scripts/install-workflow.mjs --target /path/to/repo [--modules orders,billing] [--no-github] [--dry-run] [--force]
 *
 * New project:
 *   npx --yes github:winston21587/ai-engineering-workflow-starter --new ./my-app --modules orders,billing
 *   node scripts/install-workflow.mjs --new ./my-app [--modules orders,billing] [--dry-run]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SOURCE_ROOT = path.resolve(__dirname, "..");

function printHelp() {
  console.log(`Usage:
  Existing repo: npx --yes github:winston21587/ai-engineering-workflow-starter --target . [--modules orders,billing] [--no-github] [--dry-run] [--force]
  New project:   npx --yes github:winston21587/ai-engineering-workflow-starter --new ./my-app [--modules orders,billing] [--dry-run]

Options:
  --target <dir>      Install workflow into an existing repository (default: current directory if neither --target nor --new is given)
  --new <dir>         Create a new project directory with full starter + src/ skeleton + .env
  --modules <a,b>     Scaffold src/modules/<a>, src/modules/<b> from src/modules/_template/
  --no-github         Skip .github/ (copilot-instructions, PR template, workflow-integrity CI)
  --dry-run           Preview changes without writing files
  --force             Overwrite existing files
  -h, --help          Show this help`);
}

function parseArgs(argv) {
  const opts = {
    mode: "existing",
    target: null,
    modules: [],
    withGithub: true,
    dryRun: false,
    force: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--target" && argv[i + 1]) {
      opts.mode = "existing";
      opts.target = path.resolve(argv[++i]);
    } else if (arg === "--new" && argv[i + 1]) {
      opts.mode = "new";
      opts.target = path.resolve(argv[++i]);
    } else if (arg === "--modules" && argv[i + 1]) {
      opts.modules = argv[++i]
        .split(",")
        .map((m) => m.trim().toLowerCase().replace(/[^a-z0-9_-]/g, ""))
        .filter(Boolean);
    } else if (arg === "--with-github") {
      opts.withGithub = true;
    } else if (arg === "--no-github") {
      opts.withGithub = false;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--force") {
      opts.force = true;
    } else if (arg === "--help" || arg === "-h") {
      printHelp();
      process.exit(0);
    }
  }
  if (!opts.target) {
    opts.target = process.cwd();
  }
  return opts;
}

const EXISTING_CORE_FILES = [
  "AGENTS.md",
  "GEMINI.md",
  "CLAUDE.md",
  ".cursorrules",
  "WORKFLOW.md",
  "workflow.manifest.json",
  "scripts/check-boundaries.mjs",
];

const EXISTING_CORE_DIRS = [".agents", ".agent", "docs/templates"];

const NEW_EXTRA_FILES = [".gitignore", ".env.example", ".editorconfig", ".gitattributes"];
const NEW_EXTRA_DIRS = ["docs", "src"];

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

function detectStack(targetDir) {
  const info = {
    detected: false,
    appType: null,
    frontend: null,
    backend: null,
    database: null,
    install: null,
    typecheck: null,
    test: null,
    lint: null,
    build: null,
  };

  const pkgPath = path.join(targetDir, "package.json");
  if (fs.existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
      const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
      const scripts = pkg.scripts || {};

      let pm = "npm";
      if (fs.existsSync(path.join(targetDir, "pnpm-lock.yaml"))) pm = "pnpm";
      else if (fs.existsSync(path.join(targetDir, "yarn.lock"))) pm = "yarn";
      else if (fs.existsSync(path.join(targetDir, "bun.lockb")) || fs.existsSync(path.join(targetDir, "bun.lock"))) pm = "bun";
      const run = pm === "npm" ? "npm run" : pm;

      const fe = [];
      if (deps.next) fe.push("Next.js");
      else if (deps.astro) fe.push("Astro");
      else if (deps.vite && deps.react) fe.push("Vite + React");
      else if (deps.react) fe.push("React");
      if (deps.tailwindcss) fe.push("Tailwind CSS");

      const be = [];
      if (deps.fastify) be.push("TypeScript/Node (Fastify)");
      else if (deps["@nestjs/core"]) be.push("TypeScript/Node (NestJS)");
      else if (deps.hono) be.push("TypeScript/Node (Hono)");
      else if (deps.express) be.push("Node.js (Express)");
      else if (deps.next) be.push("Next.js API / Server Actions");

      const db = [];
      if (deps.prisma || deps["@prisma/client"]) db.push("Prisma");
      if (deps["drizzle-orm"]) db.push("Drizzle");
      if (deps.pg) db.push("PostgreSQL");
      if (deps.redis || deps.ioredis) db.push("Redis");

      info.detected = true;
      info.appType = fe.length && be.length ? "Full-Stack Web App" : fe.length ? "Frontend Web App" : "Node/TypeScript Service";
      info.frontend = fe.length ? fe.join(" + ") : "None / N/A";
      info.backend = be.length ? be.join(" + ") : "Node.js / TypeScript";
      info.database = db.length ? db.join(" + ") : "<e.g., PostgreSQL + Redis>";
      info.install = `${pm} install`;
      info.typecheck = scripts.typecheck ? `${run} typecheck` : deps.typescript ? `${pm === "npm" ? "npx" : pm} tsc --noEmit` : "<none>";
      info.test = scripts.test ? `${run} test` : "<e.g., pnpm test -- <module>>";
      info.lint = scripts.lint ? `${run} lint` : "<e.g., pnpm lint>";
      info.build = scripts.build ? `${run} build` : "<e.g., pnpm build>";
      return info;
    } catch {
      // Fall through to other detectors
    }
  }

  const pyprojectPath = path.join(targetDir, "pyproject.toml");
  if (fs.existsSync(pyprojectPath)) {
    const py = fs.readFileSync(pyprojectPath, "utf8");
    info.detected = true;
    info.appType = "Python Backend / Service";
    info.frontend = "None / N/A";
    info.backend = /fastapi/i.test(py) ? "Python (FastAPI)" : /django/i.test(py) ? "Python (Django)" : "Python";
    info.database = /psycopg|asyncpg|sqlalchemy/i.test(py) ? "PostgreSQL" : "<e.g., PostgreSQL + Redis>";
    info.install = fs.existsSync(path.join(targetDir, "uv.lock")) ? "uv sync" : "pip install -e .";
    info.typecheck = "mypy .";
    info.test = "pytest";
    info.lint = "ruff check .";
    info.build = "python -m build";
    return info;
  }

  if (fs.existsSync(path.join(targetDir, "go.mod"))) {
    info.detected = true;
    info.appType = "Go Service";
    info.frontend = "None / N/A";
    info.backend = "Go";
    info.database = "<e.g., PostgreSQL + Redis>";
    info.install = "go mod download";
    info.typecheck = "go vet ./...";
    info.test = "go test ./...";
    info.lint = "golangci-lint run";
    info.build = "go build ./...";
    return info;
  }

  return info;
}

function populateAgentsSection1(agentsContent, stack) {
  if (!stack.detected) return agentsContent;
  return agentsContent
    .replace(/\* \*\*Application Type:\*\* .*/, `* **Application Type:** ${stack.appType}`)
    .replace(/\* \*\*Frontend:\*\* .*/, `* **Frontend:** ${stack.frontend}`)
    .replace(/\* \*\*Backend:\*\* .*/, `* **Backend:** ${stack.backend}`)
    .replace(/\* \*\*Database \/ Cache:\*\* .*/, `* **Database / Cache:** ${stack.database}`)
    .replace(/\* \*\*Install:\*\* .*/, `* **Install:** \`${stack.install}\``)
    .replace(/\* \*\*Typecheck:\*\* .*/, `* **Typecheck:** \`${stack.typecheck}\``)
    .replace(/\* \*\*Unit Test \(Scoped\):\*\* .*/, `* **Unit Test (Scoped):** \`${stack.test}\``)
    .replace(/\* \*\*Lint \/ Format:\*\* .*/, `* **Lint / Format:** \`${stack.lint}\``)
    .replace(/\* \*\*Build:\*\* .*/, `* **Build:** \`${stack.build}\``);
}

const opts = parseArgs(process.argv.slice(2));

if (opts.mode === "existing" && !fs.existsSync(opts.target)) {
  console.error(`ERROR: Target directory does not exist: ${opts.target}`);
  console.error("Tip: Use --new <dir> to create a brand-new project.");
  process.exit(1);
}

if (opts.mode === "new" && !opts.dryRun) {
  fs.mkdirSync(opts.target, { recursive: true });
}

const rawList = [
  ...EXISTING_CORE_FILES,
  ...EXISTING_CORE_DIRS.flatMap(collectFiles),
  ...(opts.mode === "new" ? [...NEW_EXTRA_FILES, ...NEW_EXTRA_DIRS.flatMap(collectFiles)] : []),
  ...(opts.withGithub ? GITHUB_FILES : []),
];
const fileList = [...new Set(rawList)];

const stack = opts.mode === "existing" ? detectStack(opts.target) : { detected: false };

let copied = 0;
let skipped = 0;

for (const rel of fileList) {
  const src = path.join(SOURCE_ROOT, rel);
  const dst = path.join(opts.target, rel);
  if (!fs.existsSync(src)) continue;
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
  if (rel === "AGENTS.md" && stack.detected) {
    const populated = populateAgentsSection1(fs.readFileSync(src, "utf8"), stack);
    fs.writeFileSync(dst, populated, "utf8");
    console.log(`[COPY + AUTO-FILL] ${rel} (detected: ${stack.appType})`);
  } else {
    fs.copyFileSync(src, dst);
    console.log(`[${exists ? "OVERWRITE" : "COPY"}] ${rel}`);
  }
  copied++;
}

// Create local .env from .env.example on --new projects
if (opts.mode === "new") {
  const envExample = path.join(SOURCE_ROOT, ".env.example");
  const envDst = path.join(opts.target, ".env");
  if (fs.existsSync(envExample) && !fs.existsSync(envDst)) {
    if (opts.dryRun) {
      console.log("[DRY-RUN] COPY .env.example -> .env");
    } else {
      fs.copyFileSync(envExample, envDst);
      console.log("[CREATE] .env (from .env.example — gitignored)");
    }
  }
}

// Scaffold requested bounded-context modules from src/modules/_template/
if (opts.modules.length > 0) {
  const templateFiles = collectFiles("src/modules/_template");
  for (const mod of opts.modules) {
    for (const rel of templateFiles) {
      const src = path.join(SOURCE_ROOT, rel);
      const targetRel = rel.replace(/src[\\/]modules[\\/]_template/, path.join("src", "modules", mod));
      const dst = path.join(opts.target, targetRel);
      if (fs.existsSync(dst) && !opts.force) {
        console.log(`[SKIP] ${targetRel}`);
        skipped++;
        continue;
      }
      if (opts.dryRun) {
        console.log(`[DRY-RUN] SCAFFOLD ${targetRel}`);
        copied++;
        continue;
      }
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(src, dst);
      console.log(`[SCAFFOLD] ${targetRel}`);
      copied++;
    }
  }
}

console.log(`\nDone${opts.dryRun ? " (dry-run)" : ""}: ${copied} file(s) written, ${skipped} skipped.`);
if (stack.detected) {
  console.log(`Auto-populated AGENTS.md Section 1 (${stack.appType} | ${stack.frontend} | ${stack.backend}).`);
} else {
  console.log("Next: Open the repo in Antigravity/Cursor/Claude and run stack-selector or fill AGENTS.md Section 1, then start with /grill-me.");
}
