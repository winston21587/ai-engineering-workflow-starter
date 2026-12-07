import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { checkBoundaries } from "./check-boundaries.mjs";

function makeTempDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function writeRel(root, rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

test("check-boundaries catches single-line, multi-line, re-export, and dynamic cross-module deep imports", () => {
  const tmp = makeTempDir("wf-barrel-");
  try {
    writeRel(
      tmp,
      "src/modules/orders/application/usecase.ts",
      [
        'import { a } from "../../billing/domain/invoice";',
        "import {",
        "  InvoiceLine,",
        '  TaxCalc,',
        '} from "../../billing/domain/tax";',
        "export {",
        "  BillingRepo,",
        '} from "../../billing/infrastructure/repo";',
        'export async function load() { return await import("../../billing/api/dto"); }',
        'const legacy = require("../../billing/application/legacy");',
      ].join("\n")
    );
    const { violations } = checkBoundaries(tmp);
    assert.equal(violations.length, 5, `Expected 5 violations, got:\n${violations.join("\n")}`);
    for (const v of violations) {
      assert.match(v, /\[BARREL-RULE\]/);
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("check-boundaries allows valid cross-module index barrel imports", () => {
  const tmp = makeTempDir("wf-barrel-ok-");
  try {
    writeRel(
      tmp,
      "src/modules/orders/application/ok.ts",
      [
        'import { BillingContract } from "../../billing";',
        'import type { InvoiceDto } from "../../billing/index";',
        'import { createInvoice } from "../../billing/index.ts";',
        'import { AliasDto } from "@/modules/billing";',
        'import { OrderEntity } from "../domain/order";',
      ].join("\n")
    );
    const { violations } = checkBoundaries(tmp);
    assert.deepEqual(violations, []);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("check-boundaries enforces pure domain against multi-line, dynamic, side-effect, and outer-layer imports", () => {
  const tmp = makeTempDir("wf-domain-");
  try {
    writeRel(
      tmp,
      "src/modules/orders/domain/order.ts",
      [
        "import {",
        "  Pool,",
        '} from "pg";',
        'import "reflect-metadata";',
        'import { PrismaClient } from "@prisma/client";',
        'import { customLib } from "some-unlisted-sdk";',
        'import { PgRepo } from "../infrastructure/pg-repo";',
        'import { route } from "../api/route";',
        'export async function bad() { return import("express"); }',
        '// import { Ignored } from "fastify";',
        "/*\n  import { AlsoIgnored } from 'typeorm';\n*/",
        'import { Money } from "./money";',
        'import { BaseError } from "../../../shared/errors";',
      ].join("\n")
    );
    const { violations } = checkBoundaries(tmp);
    assert.equal(violations.length, 7, `Expected 7 violations, got:\n${violations.join("\n")}`);
    for (const v of violations) {
      assert.match(v, /\[PURE-DOMAIN\]/);
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("check-boundaries supports --allow-domain-pkg opt-in for pure value libraries", () => {
  const tmp = makeTempDir("wf-domain-allow-");
  try {
    writeRel(tmp, "src/modules/orders/domain/money.ts", 'import Decimal from "decimal.js";');
    const { violations } = checkBoundaries(tmp, { allowDomainPkgs: new Set(["decimal.js"]) });
    assert.deepEqual(violations, []);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("check-boundaries forbids src/shared/ from importing src/modules/", () => {
  const tmp = makeTempDir("wf-shared-");
  try {
    writeRel(tmp, "src/shared/helper.ts", 'import { Order } from "../modules/orders";');
    const { violations } = checkBoundaries(tmp);
    assert.equal(violations.length, 1);
    assert.match(violations[0], /\[SHARED-RULE\]/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("install-workflow.mjs auto-detects stack in existing repo and scaffolds modules", () => {
  const tmp = makeTempDir("wf-install-");
  try {
    writeRel(tmp, "pnpm-lock.yaml", "lockfileVersion: '9.0'\n");
    writeRel(
      tmp,
      "package.json",
      JSON.stringify({
        name: "fixture-app",
        dependencies: { next: "15.0.0", fastify: "5.0.0", pg: "8.12.0" },
        scripts: { typecheck: "tsc --noEmit", test: "vitest run", lint: "eslint .", build: "next build" },
      })
    );
    execFileSync(
      process.execPath,
      [path.resolve("scripts/install-workflow.mjs"), "--target", tmp, "--modules", "orders"],
      { stdio: "pipe" }
    );
    const agents = fs.readFileSync(path.join(tmp, "AGENTS.md"), "utf8");
    assert.match(agents, /Next\.js/);
    assert.match(agents, /Fastify/);
    assert.match(agents, /`pnpm typecheck`/);
    assert.ok(fs.existsSync(path.join(tmp, "src/modules/orders/index.ts")));
    assert.ok(fs.existsSync(path.join(tmp, "scripts/check-boundaries.mjs")));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("all .agents/rules/*.md use Antigravity-compatible string globs (never YAML sequence)", () => {
  const rulesDir = path.resolve(".agents/rules");
  for (const name of fs.readdirSync(rulesDir)) {
    if (!name.endsWith(".md")) continue;
    const text = fs.readFileSync(path.join(rulesDir, name), "utf8");
    const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    assert.ok(match, `${name} must have YAML frontmatter`);
    assert.doesNotMatch(
      match[1],
      /^globs:\s*$/m,
      `${name}: 'globs' must be a single-line string, not a YAML sequence`
    );
  }
});
