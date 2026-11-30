import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";

const workflow = readFileSync(
  new URL("../../../../../.github/workflows/deploy.yml", import.meta.url),
  "utf8",
);

function step(name: string) {
  const block = workflow.split("\n      - name: ").find((part) => part.startsWith(`${name}\n`));
  if (!block) {
    throw new Error(`Missing workflow step: ${name}`);
  }
  return block;
}

function commands(name: string) {
  const script = step(name).split("\n        run: |\n")[1];
  if (!script) {
    throw new Error(`Missing run script: ${name}`);
  }
  const expanded = script
    .replaceAll(`\${{ inputs.project }}`, "weddingv2")
    .replaceAll(`\${{ github.event_name }}`, "workflow_dispatch")
    .replaceAll(`\${{ github.event.before }}`, "unused-base");
  if (expanded.includes("${{")) {
    throw new Error("Resolve every expression before executing the stub");
  }
  // Exercise the real workflow branches, replacing pnpm with a command recorder.
  const result = spawnSync(
    "bash",
    ["-eu", "-c", `pnpm() { printf 'PNPM:%s\\n' "$*"; }\n${expanded}`],
    {
      encoding: "utf8",
    },
  );
  if (result.status !== 0) {
    throw new Error(result.stderr);
  }
  return result.stdout.split("\n").filter((line) => line.startsWith("PNPM:"));
}

test("the static wedding release keeps checks and browser acceptance, with no database or other app deploy", () => {
  assert.match(workflow, /options:[\s\S]*?\n\s+- weddingv2\n/);
  assert.deepEqual(commands("Run checks"), [
    "PNPM:check:monorepo",
    "PNPM:format:check",
    "PNPM:exec biome lint projects/weddingv2",
    "PNPM:--filter weddingv2 check",
  ]);
  assert.deepEqual(commands("Verify wedding design in desktop and mobile browsers"), [
    "PNPM:--filter weddingv2-web exec playwright install --with-deps chromium",
    "PNPM:--filter weddingv2-web build",
    "PNPM:--filter weddingv2-web test:e2e",
  ]);
  assert.deepEqual(commands("Run database migrations"), []);
  assert.deepEqual(commands("Deploy projects"), ["PNPM:--filter weddingv2 run deploy"]);
  assert.match(step("Upload prepared China audio"), /inputs\.project != 'weddingv2'/);
  assert.match(workflow, /inputs\.project == 'weddingv2' && 'deploy-weddingv2'/);
});
