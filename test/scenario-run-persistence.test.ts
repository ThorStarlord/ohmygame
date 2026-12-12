import { mkdtemp, readdir, rm, unlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { ScenarioRuns, type ScenarioCheckpointInput, type ScenarioRunInput } from "../src/daemon/scenario-runs.js";

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const directories: string[] = [];

function png(size = 64): string {
  const buffer = Buffer.alloc(Math.max(24, size));
  Buffer.from(PNG_SIGNATURE).copy(buffer, 0);
  buffer.write("IHDR", 12, "ascii");
  buffer.writeUInt32BE(1, 16);
  buffer.writeUInt32BE(1, 20);
  return buffer.toString("base64");
}

function checkpoint(name: string, order: number, data = png()): ScenarioCheckpointInput {
  return {
    name,
    file: `${name}.png`,
    kind: "exploratory",
    order,
    width: 1,
    height: 1,
    bytes: Buffer.from(data, "base64").length,
    capturedAt: 1_000 + order,
    data,
  };
}

function input(overrides: Partial<ScenarioRunInput> = {}): ScenarioRunInput {
  return {
    plugin: "thorstarlord/renpy",
    pluginVersion: "0.2.0",
    engineRunId: "abcdef1234567890",
    scenario: "sample",
    mode: "exploratory",
    status: "passed",
    startedAt: 1_000,
    completedAt: 2_000,
    exitCode: 0,
    timedOut: false,
    cancelled: false,
    checkpointOrder: "file-write-time",
    checkpointLimitReached: false,
    checkpointWarnings: [],
    checkpoints: [],
    diagnostics: [],
    diagnosticsComplete: true,
    ...overrides,
  };
}

afterEach(async () => {
  await Promise.all(directories.splice(0).map((directory) => rm(directory, { recursive: true, force: true })));
});

describe("Durable scenario-run evidence", () => {
  it("keeps a run and its checkpoint image across a fresh instance", async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "omg-scenario-runs-"));
    directories.push(directory);
    const data = png(128);
    const runs = new ScenarioRuns({ directory });
    const summary = runs.add("project-a", input({ checkpoints: [checkpoint("first", 100, data)] }));
    await runs.flush();

    const restored = new ScenarioRuns({ directory });
    expect(restored.list("project-a")).toMatchObject([{ scenario: "sample", status: "passed" }]);
    const checkpointId = summary.checkpoints[0]!.id;
    expect(restored.find("project-a", checkpointId)).toMatchObject({ name: "first", order: 100, retained: true });
    expect(restored.get("project-a", checkpointId)?.data).toBe(data);
  });

  it("removes a forgotten project and its images after a restart" , async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "omg-scenario-runs-"));
    directories.push(directory);
    const runs = new ScenarioRuns({ directory });
    runs.add("project-a", input({ checkpoints: [checkpoint("first", 0)] }));
    await runs.flush();
    runs.forget("project-a");
    await runs.flush();

    const restored = new ScenarioRuns({ directory });
    expect(restored.list("project-a")).toEqual([]);
    expect(await readdir(path.join(directory, "images"))).toEqual([]);
  });

  it("keeps checkpoint metadata when the saved image is missing after restart", async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "omg-scenario-runs-"));
    directories.push(directory);
    const runs = new ScenarioRuns({ directory });
    const summary = runs.add("project-a", input({ checkpoints: [checkpoint("first", 0)] }));
    await runs.flush();
    const images = path.join(directory, "images");
    expect((await readdir(images)).length).toBe(1);
    await unlink(path.join(images, `${summary.checkpoints[0]!.id}.png`));

    const restored = new ScenarioRuns({ directory });
    expect(restored.list("project-a")[0]?.checkpoints[0]).toMatchObject({ name: "first", retained: false });
    expect(restored.get("project-a", summary.checkpoints[0]!.id)).toBeUndefined();
    expect(restored.list("project-a")[0]?.checkpointWarnings.join(" ")).toContain("unavailable after restart");
  });
});
