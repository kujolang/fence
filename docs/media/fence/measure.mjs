import { spawnSync, execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
const cwd = mkdtempSync(join(tmpdir(), "fence-cart-"));
const args = ["run", resolve("../../../fence.kujo"), "--"];
const opts = { cwd, encoding: "utf8" };
function inspect(layer, exit) {
  const source = `import { label } from '../${layer}/cart.ts';\nexport const title = label;\n`;
  writeFileSync(join(cwd, "src/ui/Cart.ts"), source);
  const title = execFileSync(
    process.execPath,
    [
      "--input-type=module",
      "-e",
      "import {title} from './src/ui/Cart.ts'; console.log(title)",
    ],
    opts,
  ).trim();
  assert.equal(title, "Cart");
  const result = spawnSync(
    "kujo",
    [...args, "check", "--format", "json"],
    opts,
  );
  assert.equal(result.status, exit, result.stderr);
  const { version, status, summary, violations } = JSON.parse(result.stdout);
  assert.equal(summary.violations, exit);
  return { title, source, version, exit, status, summary, violations };
}
try {
  execFileSync("kujo", [...args, "init"], opts);
  for (const layer of ["database", "domain", "ui"]) {
    mkdirSync(join(cwd, "src", layer), { recursive: true });
    if (layer !== "ui")
      writeFileSync(
        join(cwd, "src", layer, "cart.ts"),
        "export const label = 'Cart';\n",
      );
  }
  const before = inspect("database", 1);
  const after = inspect("domain", 0);
  assert.equal(before.violations[0].line, 1);
  assert.equal(before.violations[0].to_zone, "database");
  console.log(JSON.stringify({ before, after }, null, 2));
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
