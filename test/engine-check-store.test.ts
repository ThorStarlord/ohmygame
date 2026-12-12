import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { loadEngineChecks, saveEngineChecks, validateEngineCheck } from "../src/daemon/engine-check-store.js";
import type { EngineCheck } from "../src/shared/engine-observations.js";

const directories: string[] = [];

async function temporaryDirectory(): Promise<string> {
  const directory = await mkdtemp(path.join(tmpdir(), "omg-engine-checks-"));
  directories.push(directory);
  return directory;
}

afterEach(async () => {
  await Promise.all(directories.splice(0).map((directory) => rm(directory, { recursive: true, force: true })));
});

const check = (extra: Partial<EngineCheck> = {}): EngineCheck => ({
  id: "check-1",
  plugin: "thorstarlord/renpy",
  version: "1.0.0",
  operation: "lint",
  startedAt: 1_000,
  status: "failed",
  sourceFreshness: "unknown",
  diagnostics: [{ severity: "error", message: "unexpected indent", path: "game/script.rpy", line: 12 }],
  diagnosticsComplete: true,
  ...extra,
});

describe("Durable engine-check history", () => {
  it("round-trips bounded observations through the store", async () => {
    const directory = await temporaryDirectory();
    await saveEngineChecks(directory, new Map([["H:/games/alpha", [check()]]]));
    const restored = await loadEngineChecks(directory);
    expect(restored.get("H:/games/alpha")).toMatchObject([{
      id: "check-1",
      operation: "lint",
      status: "failed",
      diagnostics: [{ severity: "error", message: "unexpected indent", path: "game/script.rpy", line: 12 }],
    }]);
    expect(restored.get("H:/games/alpha")?.[0]?.sourceFreshness).toBe("unknown");
  });

  it("treats a missing or malformed store as empty evidence", async () => {
    const directory = await temporaryDirectory();
    expect((await loadEngineChecks(directory)).size).toBe(0);
    await writeFile(path.join(directory, "engine-checks.json"), "{not json", "utf8");
    expect((await loadEngineChecks(directory)).size).toBe(0);
    await writeFile(path.join(directory, "engine-checks.json"), JSON.stringify({ version: 2, projects: {} }), "utf8");
    expect((await loadEngineChecks(directory)).size).toBe(0);
  });

  it("drops malformed runs and unknown fields instead of trusting the file", async () => {
    const directory = await temporaryDirectory();
    const valid = check();
    const malformed = { ...check({ id: "bad" }), operation: "deploy", status: "maybe" };
    await writeFile(path.join(directory, "engine-checks.json"), JSON.stringify({
      version: 1,
      projects: {
        "H:/games/alpha": [{ ...valid, unknownField: "must not survive" }, malformed],
        "H:/games/beta": "not an array",
      },
    }), "utf8");
    const restored = await loadEngineChecks(directory);
    expect([...restored.keys()]).toEqual(["H:/games/alpha"]);
    expect(restored.get("H:/games/alpha")).toHaveLength(1);
    expect(restored.get("H:/games/alpha")?.[0]).not.toHaveProperty("unknownField");
  });

  it("bounds loaded runs to the product retention limit", async () => {
    const directory = await temporaryDirectory();
    const runs = Array.from({ length: 12 }, (_, index) => check({ id: `check-${index}` }));
    await saveEngineChecks(directory, new Map([["H:/games/alpha", runs]]));
    expect((await loadEngineChecks(directory)).get("H:/games/alpha")).toHaveLength(8);
  });

  it("validates one record and normalizes optional fields", () => {
    expect(validateEngineCheck({ ...check(), exitCode: null, outputOmitted: true })).toMatchObject({
      exitCode: null,
      outputOmitted: true,
    });
    expect(validateEngineCheck({ id: "x" })).toBeUndefined();
    expect(validateEngineCheck(null)).toBeUndefined();
  });

  it("writes the store atomically without leaving temporary files", async () => {
    const directory = await temporaryDirectory();
    await saveEngineChecks(directory, new Map([["H:/games/alpha", [check()]]]));
    await saveEngineChecks(directory, new Map([["H:/games/alpha", [check({ status: "passed" })]]]));
    const { readdir } = await import("node:fs/promises");
    expect((await readdir(directory)).sort()).toEqual(["engine-checks.json"]);
    const parsed = JSON.parse(await readFile(path.join(directory, "engine-checks.json"), "utf8")) as {
      projects: Record<string, EngineCheck[]>;
    };
    expect(parsed.projects["H:/games/alpha"]?.[0]?.status).toBe("passed");
  });
});
