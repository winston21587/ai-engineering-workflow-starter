#!/usr/bin/env node
/**
 * Mechanical Hexagonal & Modular Monolith Boundary Checker (Zero Dependencies)
 *
 * Parses full source files (comment-safe, handles single-line, multi-line
 * Prettier-formatted imports/exports, side-effect imports, dynamic `import()`,
 * and CommonJS `require()`) and enforces three invariants:
 *
 *   1. [BARREL-RULE] Cross-module imports (from other modules or src/main.*)
 *      may ONLY target `modules/<other>` or `modules/<other>/index(.ts|.js)` --
 *      never internal layers (`domain/`, `application/`, `infrastructure/`, `api/`).
 *   2. [PURE-DOMAIN] Files inside `src/modules/<domain>/domain/**` may NOT import
 *      external third-party packages (unless opted in via `--allow-domain-pkg`),
 *      Node I/O modules, or outer module layers (`application/`, `infrastructure/`, `api/`).
 *   3. [SHARED-RULE] Files inside `src/shared/**` may NOT import from `src/modules/**`.
 *
 * Usage:
 *   node scripts/check-boundaries.mjs [rootDir] [--allow-domain-pkg pkg1,pkg2]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE_EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);

function parseArgs(argv) {
  let rootDir = process.cwd();
  const allowDomainPkgs = new Set();
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--allow-domain-pkg" && argv[i + 1]) {
      for (const p of argv[++i].split(",")) {
        const clean = p.trim();
        if (clean) allowDomainPkgs.add(clean);
      }
    } else if (!arg.startsWith("-")) {
      rootDir = arg;
    }
  }
  return { rootDir: path.resolve(rootDir), allowDomainPkgs };
}

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "dist" || entry.name === "build") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, out);
    } else if (SOURCE_EXTS.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

/**
 * Replaces JS/TS line (`//`) and block (`/* ... *\/`) comments with spaces while
 * keeping string literals intact and preserving `\n` so line numbers stay exact.
 */
function stripCommentsPreserveLines(source) {
  let out = "";
  let i = 0;
  const len = source.length;
  let state = "code"; // code | single | double | template | line | block

  while (i < len) {
    const ch = source[i];
    const next = source[i + 1];

    if (state === "code") {
      if (ch === "/" && next === "/") {
        state = "line";
        out += "  ";
        i += 2;
      } else if (ch === "/" && next === "*") {
        state = "block";
        out += "  ";
        i += 2;
      } else if (ch === "'") {
        state = "single";
        out += ch;
        i++;
      } else if (ch === '"') {
        state = "double";
        out += ch;
        i++;
      } else if (ch === "`") {
        state = "template";
        out += ch;
        i++;
      } else {
        out += ch;
        i++;
      }
    } else if (state === "line") {
      if (ch === "\n") {
        state = "code";
        out += "\n";
      } else {
        out += " ";
      }
      i++;
    } else if (state === "block") {
      if (ch === "*" && next === "/") {
        state = "code";
        out += "  ";
        i += 2;
      } else {
        out += ch === "\n" ? "\n" : " ";
        i++;
      }
    } else {
      const quote = state === "single" ? "'" : state === "double" ? '"' : "`";
      if (ch === "\\" && i + 1 < len) {
        out += ch + next;
        i += 2;
      } else if (ch === quote) {
        state = "code";
        out += ch;
        i++;
      } else {
        out += ch;
        i++;
      }
    }
  }
  return out;
}

function lineAt(source, index) {
  let line = 1;
  for (let i = 0; i < index; i++) {
    if (source.charCodeAt(i) === 10) line++;
  }
  return line;
}

export function extractImports(rawSource) {
  const source = stripCommentsPreserveLines(rawSource);
  const found = [];
  const seen = new Set();

  const patterns = [
    // Side-effect import: import "pkg";
    /(?:^|[;\n}])\s*import\s+["']([^"']+)["']/g,
    // Static import (single or multi-line, including `import type`)
    /(?:^|[;\n}])\s*import\s+(?:type\s+)?(?:\*\s+as\s+[\w$]+|\{[^}]*\}|[\w$]+(?:\s*,\s*(?:\{[^}]*\}|\*\s+as\s+[\w$]+))?)\s+from\s*["']([^"']+)["']/g,
    // Re-export (single or multi-line, including `export type` and `export *`)
    /(?:^|[;\n}])\s*export\s+(?:type\s+)?(?:\*(?:\s+as\s+[\w$]+)?|\{[^}]*\})\s+from\s*["']([^"']+)["']/g,
    // Dynamic import("...") (single or multi-line)
    /(?<![.\w$])import\s*\(\s*["'`]([^"'`${}]+)["'`]\s*(?:,[^)]*)?\)/g,
    // CommonJS require("...") (single or multi-line)
    /(?<![.\w$])require\s*\(\s*["'`]([^"'`${}]+)["'`]\s*\)/g,
  ];

  for (const regex of patterns) {
    regex.lastIndex = 0;
    let match;
    while ((match = regex.exec(source)) !== null) {
      const specifier = match[1].trim();
      const specOffset = match.index + match[0].lastIndexOf(match[1]);
      const line = lineAt(source, specOffset);
      const key = `${line}:${specifier}`;
      if (!seen.has(key)) {
        seen.add(key);
        found.push({ specifier, line });
      }
    }
  }
  return found.sort((a, b) => a.line - b.line);
}

function isWorkspaceAlias(specifier) {
  return /^(?:@\/|~\/|#\/|src\/)/.test(specifier);
}

function packageRootName(specifier) {
  if (specifier.startsWith("node:")) return specifier;
  if (specifier.startsWith("@")) {
    const parts = specifier.split("/");
    return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : specifier;
  }
  return specifier.split("/")[0];
}

function resolveModuleTarget(file, specifier, modulesDir) {
  if (specifier.startsWith(".")) {
    const resolved = path.resolve(path.dirname(file), specifier);
    const relResolved = path.relative(modulesDir, resolved).replace(/\\/g, "/");
    if (!relResolved.startsWith("..") && relResolved !== "") {
      const parts = relResolved.split("/");
      return { moduleName: parts[0], subpath: parts.slice(1).join("/") };
    }
    return null;
  }
  const aliasMatch = specifier.match(/(?:^|\/)modules\/([^/]+)(?:\/(.*))?$/);
  if (aliasMatch) {
    return { moduleName: aliasMatch[1], subpath: aliasMatch[2] || "" };
  }
  return null;
}

export function checkBoundaries(rootDir, { allowDomainPkgs = new Set() } = {}) {
  const srcDir = path.join(rootDir, "src");
  const modulesDir = path.join(srcDir, "modules");
  const sharedDir = path.join(srcDir, "shared");
  const violations = [];

  const files = walk(srcDir);

  for (const file of files) {
    const relFromRoot = path.relative(rootDir, file).replace(/\\/g, "/");
    const relFromModules = path.relative(modulesDir, file).replace(/\\/g, "/");
    const relFromShared = path.relative(sharedDir, file).replace(/\\/g, "/");
    const inModules = !relFromModules.startsWith("..");
    const inShared = !relFromShared.startsWith("..");

    const currentModule = inModules ? relFromModules.split("/")[0] : null;
    const layer = inModules ? relFromModules.split("/")[1] : null;

    const content = fs.readFileSync(file, "utf8");
    const imports = extractImports(content);

    for (const { specifier, line } of imports) {
      const target = resolveModuleTarget(file, specifier, modulesDir);

      // Rule 1: [SHARED-RULE] src/shared/** may never import from src/modules/**
      if (inShared && target) {
        violations.push(
          `${relFromRoot}:${line} [SHARED-RULE] Shared primitive imports module '${target.moduleName}' ('${specifier}'). Keep src/shared/ independent of src/modules/.`
        );
        continue;
      }

      // Rule 2: [PURE-DOMAIN] src/modules/<domain>/domain/** purity
      if (inModules && layer === "domain") {
        const isRelativeOrAbsolute = specifier.startsWith(".") || specifier.startsWith("/");
        if (!isRelativeOrAbsolute && !isWorkspaceAlias(specifier)) {
          const pkgRoot = packageRootName(specifier);
          if (!allowDomainPkgs.has(pkgRoot) && !allowDomainPkgs.has(specifier)) {
            violations.push(
              `${relFromRoot}:${line} [PURE-DOMAIN] External package import '${specifier}' is forbidden inside domain/. Inject via a domain interface (or pass --allow-domain-pkg ${pkgRoot}).`
            );
          }
        }
        if (target && target.moduleName === currentModule) {
          const innerLayer = target.subpath.split("/")[0];
          if (["application", "infrastructure", "api"].includes(innerLayer)) {
            violations.push(
              `${relFromRoot}:${line} [PURE-DOMAIN] Domain layer cannot import outer layer '${innerLayer}' ('${specifier}').`
            );
          }
        }
      }

      // Rule 3: [BARREL-RULE] Cross-module (or src/main) deep imports forbidden
      if (
        target &&
        target.moduleName !== currentModule &&
        target.subpath &&
        !/^index(?:\.[mc]?[tj]sx?)?$/.test(target.subpath)
      ) {
        violations.push(
          `${relFromRoot}:${line} [BARREL-RULE] Deep import '${specifier}' into module '${target.moduleName}'. Import from 'modules/${target.moduleName}' (index.ts) only.`
        );
      }
    }
  }

  return { scanned: files.length, violations };
}

// Execute only when run directly as CLI
const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectRun) {
  const { rootDir, allowDomainPkgs } = parseArgs(process.argv.slice(2));
  const { scanned, violations } = checkBoundaries(rootDir, { allowDomainPkgs });

  if (violations.length > 0) {
    console.error("Hexagonal boundary check FAILED:");
    for (const v of violations) {
      console.error(`  - ${v}`);
    }
    process.exit(1);
  }

  console.log(
    `Hexagonal boundary check PASSED (${scanned} source file(s) scanned, 0 violations).`
  );
}
