import { createHash } from "node:crypto";
import { access, mkdir, mkdtemp, readFile, readdir, rm, stat, symlink, unlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { adoptScenarioBaseline, readScenarioBaseline, readScenarioBaselineHistory, restoreScenarioBaseline, ScenarioBaselineError } from "../src/daemon/scenario-baselines.js";
import type { ScenarioCheckpoint } from "../src/shared/engine-observations.js";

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

function checkpoint(overrides: Partial<ScenarioCheckpoint> = {}): ScenarioCheckpoint {
  return {
    id: "11111111-1111-4111-8111-111111111111",
    runId: "22222222-2222-4222-8222-222222222222",
    plugin: "thorstarlord/renpy",
    scenario: "flow",
    name: "scene/01",
    file: "scene/01.png",
    kind: "exploratory",
    mode: "exploratory",
    order: 0,
    width: 1,
    height: 1,
    mediaType: "image/png",
    bytes: 24,
    capturedAt: 1,
    retained: true,
    data: png(),
    ...overrides,
  };
}

async function project(): Promise<{ id: string; workspacePath: string }> {
  const directory = await mkdtemp(path.join(tmpdir(), "omg-baseline-"));
  directories.push(directory);
  return { id: "project-a", workspacePath: directory };
}

afterEach(async () => {
  await Promise.all(directories.splice(0).map((directory) => rm(directory, { recursive: true, force: true })));
});

describe("Scenario baseline adoption", () => {
  it("writes the exact checkpoint PNG into the default baseline folder", async () => {
    const root = await project();
    const source = checkpoint();
    const result = await adoptScenarioBaseline(root, source);
    expect(result).toMatchObject({
      checkpointId: source.id,
      runId: source.runId,
      scenario: "flow",
      checkpointName: "scene/01",
      baselinePath: "tests/screenshots/scene/01.png",
      bytes: Buffer.from(source.data!, "base64").length,
    });
    const written = await readFile(path.join(root.workspacePath, "tests", "screenshots", "scene", "01.png"));
    expect(written.equals(Buffer.from(source.data!, "base64"))).toBe(true);
  });

  it("requires confirmation before replacing an existing baseline", async () => {
    const root = await project();
    const first = await adoptScenarioBaseline(root, checkpoint());
    const replacement = checkpoint({ data: png(128) });
    await expect(adoptScenarioBaseline(root, replacement)).rejects.toMatchObject({ statusCode: 409 });
    await expect(adoptScenarioBaseline(root, replacement)).rejects.toBeInstanceOf(ScenarioBaselineError);
    const adopted = await adoptScenarioBaseline(root, replacement, { confirmOverwrite: true, expectedSha256: first.sha256 });
    expect(adopted.replaced).toMatchObject({ sha256: first.sha256, bytes: first.bytes });
    const written = await stat(path.join(root.workspacePath, "tests", "screenshots", "scene", "01.png"));
    expect(written.size).toBe(Buffer.from(replacement.data!, "base64").length);
  });

  it("refuses an absolute or parent baseline folder", async () => {
    const root = await project();
    await expect(adoptScenarioBaseline(root, checkpoint(), { baselineDirectory: "../outside" })).rejects.toMatchObject({ statusCode: 400 });
    await expect(adoptScenarioBaseline(root, checkpoint(), { baselineDirectory: "C:/outside" })).rejects.toMatchObject({ statusCode: 400 });
    await expect(adoptScenarioBaseline(root, checkpoint(), { baselineDirectory: "/outside" })).rejects.toMatchObject({ statusCode: 400 });
  });

  it("refuses a symlinked baseline subfolder instead of writing through it", async () => {
    const root = await project();
    const outside = await mkdtemp(path.join(tmpdir(), "omg-baseline-outside-"));
    directories.push(outside);
    await mkdir(path.join(root.workspacePath, "tests", "screenshots"), { recursive: true });
    try {
      await symlink(outside, path.join(root.workspacePath, "tests", "screenshots", "scene"), "junction");
    } catch {
      return;
    }
    await expect(adoptScenarioBaseline(root, checkpoint())).rejects.toMatchObject({ statusCode: 400 });
    await expect(access(path.join(outside, "01.png"))).rejects.toThrow();
  });

  it("refuses a checkpoint file containing a Windows alternate-data-stream separator", async () => {
    const root = await project();
    await expect(adoptScenarioBaseline(root, checkpoint({ file: "scene/01.png:ads.png" }))).rejects.toMatchObject({ statusCode: 400 });
  });

  it("accepts a mismatched .new.png checkpoint as the matching .png baseline", async () => {
    const root = await project();
    const result = await adoptScenarioBaseline(root, checkpoint({ kind: "mismatched", file: "scene/01.new.png" }));
    expect(result.baselinePath).toBe("tests/screenshots/scene/01.png");
    const written = await readFile(path.join(root.workspacePath, "tests", "screenshots", "scene", "01.png"));
    expect(written.length).toBeGreaterThan(0);
  });

  it("refuses an escaping checkpoint file and non-PNG bytes", async () => {
    const root = await project();
    await expect(adoptScenarioBaseline(root, checkpoint({ file: "../outside.png" }))).rejects.toMatchObject({ statusCode: 400 });
    await expect(adoptScenarioBaseline(root, checkpoint({ data: "bm90IGEgcG5n" }))).rejects.toMatchObject({ statusCode: 409 });
  });

  it("leaves an existing baseline byte-identical when replacement is refused", async () => {
    const root = await project();
    const first = await adoptScenarioBaseline(root, checkpoint());
    const original = await readFile(path.join(root.workspacePath, "tests", "screenshots", "scene", "01.png"));
    await expect(adoptScenarioBaseline(root, checkpoint({ data: png(128) }))).rejects.toMatchObject({ statusCode: 409 });
    expect((await readFile(path.join(root.workspacePath, "tests", "screenshots", "scene", "01.png"))).equals(original)).toBe(true);
    expect(first.sha256).toMatch(/^[0-9a-f]{64}$/);
  });
  it("refuses a difference image and an evicted checkpoint", async () => {
    const root = await project();
    await expect(adoptScenarioBaseline(root, checkpoint({ kind: "difference" }))).rejects.toMatchObject({ statusCode: 409 });
    await expect(adoptScenarioBaseline(root, checkpoint({ retained: false, data: undefined }))).rejects.toMatchObject({ statusCode: 410 });
  });
});

it("refuses a confirmation whose baseline changed before replacement", async () => {
  const root = await project();
  const first = await adoptScenarioBaseline(root, checkpoint());
  const replacement = checkpoint({ data: png(128) });
  await expect(adoptScenarioBaseline(root, replacement)).rejects.toMatchObject({ statusCode: 409 });

  const target = path.join(root.workspacePath, "tests", "screenshots", "scene", "01.png");
  const changed = Buffer.from(png(192), "base64");
  await writeFile(target, changed);

  const stale = await adoptScenarioBaseline(root, replacement, {
    confirmOverwrite: true,
    expectedSha256: first.sha256,
  }).catch((cause: unknown) => cause);
  expect(stale).toBeInstanceOf(ScenarioBaselineError);
  expect(stale).toMatchObject({ statusCode: 409 });
  expect((stale as Error).message).toContain("changed after confirmation");
  expect((await readFile(target)).equals(changed)).toBe(true);

  const currentSha256 = createHash("sha256").update(changed).digest("hex");
  const adopted = await adoptScenarioBaseline(root, replacement, {
    confirmOverwrite: true,
    expectedSha256: currentSha256,
  });
  expect(adopted.replaced).toMatchObject({ sha256: currentSha256, bytes: changed.length });
  expect((await readFile(target)).equals(Buffer.from(replacement.data!, "base64"))).toBe(true);
});
it("reads the current baseline without creating folders or writing", async () => {
  const root = await project();
  const source = checkpoint();
  const written = await adoptScenarioBaseline(root, source);
  const preview = await readScenarioBaseline(root, source);
  expect(preview).toMatchObject({ baselinePath: "tests/screenshots/scene/01.png", bytes: written.bytes, sha256: written.sha256 });
  expect(preview.data).toBe(source.data);
  expect(await readScenarioBaseline(root, source, { baselineDirectory: "tests/other" }).catch((cause: unknown) => cause))
    .toMatchObject({ statusCode: 404 });
});
it("records baseline acceptance history newest first", async () => {
  const root = await project();
  const source = checkpoint();
  const first = await adoptScenarioBaseline(root, source);
  const history = await readScenarioBaselineHistory(root);
  expect(history).toHaveLength(1);
  expect(history[0]).toMatchObject({ checkpointId: first.checkpointId, baselinePath: first.baselinePath, sha256: first.sha256 });
  expect(Number.isNaN(Date.parse(history[0]!.at))).toBe(false);
});
it("keeps only the newest 50 baseline history entries", async () => {
  const root = await project();
  for (let index = 0; index < 51; index += 1) {
    const name = `scene/${String(index).padStart(2, "0")}`;
    await adoptScenarioBaseline(root, checkpoint({ id: `11111111-1111-4111-8111-${String(index).padStart(12, "0")}`, name, file: `${name}.png` }));
  }
  const history = await readScenarioBaselineHistory(root);
  expect(history).toHaveLength(50);
  expect(history[0]?.checkpointName).toBe("scene/50");
  expect(history[49]?.checkpointName).toBe("scene/01");
});
it("restores the preserved baseline when the accepted file is still current", async () => {
  const root = await project();
  const first = checkpoint();
  const firstAdoption = await adoptScenarioBaseline(root, first);
  const second = checkpoint({ id: "33333333-3333-4333-8333-333333333333", data: png(80) });
  await adoptScenarioBaseline(root, second, { confirmOverwrite: true, expectedSha256: firstAdoption.sha256 });
  const history = await readScenarioBaselineHistory(root);
  const accepted = history[0]!;
  expect(accepted.previous?.sha256).toBe(firstAdoption.sha256);

  const restored = await restoreScenarioBaseline(root, accepted.id);
  expect(restored.sha256).toBe(firstAdoption.sha256);
  expect((await readScenarioBaseline(root, second)).sha256).toBe(firstAdoption.sha256);
});
it("does not give a restored baseline the reverted acceptance's identity or intent", async () => {
  const root = await project();
  const original = checkpoint();
  const firstAdoption = await adoptScenarioBaseline(root, original, { note: "Opening frame is intended" });
  const replacement = checkpoint({
    id: "33333333-3333-4333-8333-333333333333",
    runId: "44444444-4444-4444-8444-444444444444",
    scenario: "other-flow",
    name: "scene/01-take-2",
    data: png(80),
  });
  const secondAdoption = await adoptScenarioBaseline(root, replacement, {
    confirmOverwrite: true,
    expectedSha256: firstAdoption.sha256,
    note: "Replacement frame is intended",
  });
  const accepted = (await readScenarioBaselineHistory(root))[0]!;
  expect(accepted.note).toBe("Replacement frame is intended");

  await restoreScenarioBaseline(root, accepted.id);

  const restored = (await readScenarioBaselineHistory(root))[0]!;
  expect(restored.id).not.toBe(accepted.id);
  expect(restored.sha256).toBe(firstAdoption.sha256);
  expect(restored.restoredFrom).toBe(secondAdoption.sha256);
  expect(restored.checkpointId).toBe(original.id);
  expect(restored.runId).toBe(original.runId);
  expect(restored.scenario).toBe(original.scenario);
  expect(restored.checkpointName).toBe(original.name);
  expect(restored.note).toBe("Opening frame is intended");
  expect(restored.previous).toBeUndefined();
});
it("refuses to restore over a baseline that changed after the acceptance", async () => {
  const root = await project();
  const first = checkpoint();
  const firstAdoption = await adoptScenarioBaseline(root, first);
  const second = checkpoint({ id: "44444444-4444-4444-8444-444444444444", data: png(80) });
  const secondAdoption = await adoptScenarioBaseline(root, second, { confirmOverwrite: true, expectedSha256: firstAdoption.sha256 });
  const third = checkpoint({ id: "55555555-5555-4555-8555-555555555555", data: png(96) });
  await adoptScenarioBaseline(root, third, { confirmOverwrite: true, expectedSha256: secondAdoption.sha256 });
  const secondEntry = (await readScenarioBaselineHistory(root)).find((entry) => entry.sha256 === secondAdoption.sha256)!;
  expect(secondEntry.previous?.sha256).toBe(firstAdoption.sha256);
  await expect(restoreScenarioBaseline(root, secondEntry.id)).rejects.toThrow("changed after that acceptance");
});
it("does not create snapshot state through a symlinked .ohmygame folder", async () => {
  const root = await project();
  const outside = await mkdtemp(path.join(tmpdir(), "omg-baseline-outside-"));
  directories.push(outside);
  try {
    await symlink(outside, path.join(root.workspacePath, ".ohmygame"), "junction");
  } catch {
    return;
  }
  const first = checkpoint();
  const firstAdoption = await adoptScenarioBaseline(root, first);
  const second = checkpoint({ id: "66666666-6666-4666-8666-666666666666", data: png(88) });
  await adoptScenarioBaseline(root, second, { confirmOverwrite: true, expectedSha256: firstAdoption.sha256 });
  expect(await readdir(outside)).not.toContain("scenario-baseline-snapshots");
});
it("rejects a crafted history baseline path that escapes the project", async () => {
  const root = await project();
  await mkdir(path.join(root.workspacePath, ".ohmygame"), { recursive: true });
  await writeFile(path.join(root.workspacePath, ".ohmygame", "scenario-baseline-history.json"), JSON.stringify([{
    id: "77777777-7777-4777-8777-777777777777",
    checkpointId: "11111111-1111-4111-8111-111111111111",
    runId: "22222222-2222-4222-8222-222222222222",
    scenario: "flow",
    checkpointName: "scene/01",
    baselinePath: "tests/screenshots/x\\..\\..\\..\\..\\evil.png",
    bytes: 24,
    sha256: "a".repeat(64),
    at: "2026-12-13T12:00:00.000Z",
    previous: { sha256: "b".repeat(64), bytes: 24, snapshotPath: ".ohmygame/scenario-baseline-snapshots/b.png" },
  }]));
  await expect(restoreScenarioBaseline(root, "77777777-7777-4777-8777-777777777777"))
    .rejects.toThrow("checkpoint file must not contain");
});
it("serializes concurrent replacements against the same expected baseline", async () => {
  const root = await project();
  const first = checkpoint();
  const firstAdoption = await adoptScenarioBaseline(root, first);
  const second = checkpoint({ id: "88888888-8888-4888-8888-888888888888", data: png(80) });
  const third = checkpoint({ id: "99999999-9999-4999-8999-999999999999", data: png(96) });
  const outcomes = await Promise.allSettled([
    adoptScenarioBaseline(root, second, { confirmOverwrite: true, expectedSha256: firstAdoption.sha256 }),
    adoptScenarioBaseline(root, third, { confirmOverwrite: true, expectedSha256: firstAdoption.sha256 }),
  ]);
  expect(outcomes.filter((outcome) => outcome.status === "fulfilled")).toHaveLength(1);
  const rejected = outcomes.find((outcome) => outcome.status === "rejected");
  expect(rejected?.status).toBe("rejected");
  if (rejected?.status === "rejected") expect(String(rejected.reason)).toContain("changed after confirmation");
});
it("reports when the baseline audit could not be recorded", async () => {
  const root = await project();
  await writeFile(path.join(root.workspacePath, ".ohmygame"), "not a directory");
  const adopted = await adoptScenarioBaseline(root, checkpoint());
  expect(adopted.historyRecorded).toBe(false);
  expect((await readScenarioBaseline(root, checkpoint())).sha256).toBe(adopted.sha256);
});
it("prunes snapshot files that no retained history entry references", async () => {
  const root = await project();
  const snapshots = path.join(root.workspacePath, ".ohmygame", "scenario-baseline-snapshots");
  await mkdir(snapshots, { recursive: true });
  const orphan = path.join(snapshots, "orphan.png");
  await writeFile(orphan, Buffer.from([0x89, 0x50, 0x4e, 0x47]));
  await adoptScenarioBaseline(root, checkpoint());
  await expect(access(orphan)).rejects.toBeDefined();
});
it("refuses a concurrent baseline write while another process holds the lock", async () => {
  const root = await project();
  const key = createHash("sha256").update(path.resolve(root.workspacePath).toLowerCase()).digest("hex").slice(0, 24);
  const lock = path.join(tmpdir(), `ohmygame-baseline-${key}.lock`);
  await writeFile(lock, "held");
  try {
    await expect(adoptScenarioBaseline(root, checkpoint())).rejects.toThrow("still in progress");
  } finally {
    await unlink(lock).catch(() => undefined);
  }
});
it("retains a creator intent note with the baseline acceptance", async () => {
  const root = await project();
  const adopted = await adoptScenarioBaseline(root, checkpoint(), { note: "Intentional new character pose" });
  const history = await readScenarioBaselineHistory(root);
  expect(adopted.note).toBe("Intentional new character pose");
  expect(history[0]?.note).toBe("Intentional new character pose");
});