#!/usr/bin/env node
/**
 * Mechanical Hexagonal & Modular Monolith Boundary Checker (Zero Dependencies)
 *
 * Enforces two core invariants across `src/modules/<domain>/**`:
 *   1. Barrel Import Rule: Cross-module imports may ONLY target `modules/<other>`
 *      or `modules/<other>/index(.ts|.js)` — never internal folders
 *      (`domain/`, `application/`, `infrastructure/`, `api/`).
 *   2. Pure Domain Rule: Files inside `src/modules/<domain>/domain/` must have
 *      ZERO imports from web frameworks, ORMs, DB drivers, or cloud/HTTP SDKs.
 *
 * Usage: node scripts/check-boundaries.mjs [rootDir]
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.argv[2] || process.cwd());
const MODULES_DIR = path.join(ROOT, "src", "modules");

const FORBIDDEN_DOMAIN_PACKAGES = [
  "express",
  "fastify",
  "koa",
  "hono",
  "next",
  "@nestjs",
  "prisma",
  "@prisma",
  "drizzle-orm",
  "typeorm",
  "sequelize",
  "mongoose",
  "pg",
  "mysql",
  "mysql2",
  "sqlite3",
  "better-sqlite3",
  "redis",
  "ioredis",
  "axios",
  "stripe",
  "@aws-sdk",
  "@google-cloud",
  "firebase",
  "supabase",
  "@supabase",
];

const SOURCE_EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, out);
    } else if (SOURCE_EXTS.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

function extractImports(content) {
  const results = [];
  const lines = content.split(/\r?\n/);
  const importRegex =
    /(?:import\s+(?:[\s\S]*?\s+from\s+)?|export\s+[\s\S]*?\s+from\s+|require\s*\(\s*)["']([^"']+)["']/g;

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("//") || trimmed.startsWith("*")) return;
    let match;
    while ((match = importRegex.exec(line)) !== null) {
      results.push({ specifier: match[1], line: idx + 1 });
    }
  });
  return results;
}

const violations = [];
const files = walk(MODULES_DIR);

for (const file of files) {
  const relFromModules = path.relative(MODULES_DIR, file).replace(/\\/g, "/");
  const parts = relFromModules.split("/");
  const currentModule = parts[0];
  const layer = parts[1]; // domain | application | infrastructure | api | index.ts
  const relFromRoot = path.relative(ROOT, file).replace(/\\/g, "/");

  const content = fs.readFileSync(file, "utf8");
  const imports = extractImports(content);

  for (const { specifier, line } of imports) {
    // Rule 1: Pure Domain Layer — no framework/ORM/SDK imports
    if (layer === "domain") {
      const pkgMatch = FORBIDDEN_DOMAIN_PACKAGES.find(
        (pkg) => specifier === pkg || specifier.startsWith(`${pkg}/`)
      );
      if (pkgMatch) {
        violations.push(
          `${relFromRoot}:${line} [PURE-DOMAIN] Forbidden external import '${specifier}' inside domain/. Inject via a domain interface instead.`
        );
      }
      if (/^(?:\.\.\/)+(?:infrastructure|api)(?:\/|$)/.test(specifier)) {
        violations.push(
          `${relFromRoot}:${line} [PURE-DOMAIN] Domain layer cannot import '${specifier}' (infrastructure/api).`
        );
      }
    }

    // Rule 2: Strict Barrel Import Rule — no deep cross-module imports
    let targetModule = null;
    let targetSubpath = null;

    if (specifier.startsWith(".")) {
      const resolved = path.resolve(path.dirname(file), specifier);
      const relResolved = path.relative(MODULES_DIR, resolved).replace(/\\/g, "/");
      if (!relResolved.startsWith("..")) {
        const targetParts = relResolved.split("/");
        targetModule = targetParts[0];
        targetSubpath = targetParts.slice(1).join("/");
      }
    } else {
      const aliasMatch = specifier.match(
        /(?:^|\/)modules\/([^/]+)\/(.+)$/
      );
      if (aliasMatch) {
        targetModule = aliasMatch[1];
        targetSubpath = aliasMatch[2];
      }
    }

    if (
      targetModule &&
      targetModule !== currentModule &&
      targetSubpath &&
      !/^index(?:\.[mc]?[tj]sx?)?$/.test(targetSubpath)
    ) {
      violations.push(
        `${relFromRoot}:${line} [BARREL-RULE] Cross-module deep import '${specifier}' into module '${targetModule}'. Import from 'modules/${targetModule}' (index.ts) only.`
      );
    }
  }
}

if (violations.length > 0) {
  console.error("Hexagonal boundary check FAILED:");
  for (const v of violations) {
    console.error(`  - ${v}`);
  }
  process.exit(1);
}

console.log(
  `Hexagonal boundary check PASSED (${files.length} module file(s) scanned, 0 violations).`
);
