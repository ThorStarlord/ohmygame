// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ScenarioPlaytestsPanel } from "../src/renderer/scenario-playtests-panel.js";
import type { ScenarioRunSummary } from "../src/shared/engine-observations.js";

let root: ReturnType<typeof createRoot>, container: HTMLDivElement;
beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ entries: [] })));
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});
afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

function run(overrides: Partial<ScenarioRunSummary> & { id: string; startedAt: number; checkpointId: string; name?: string }): ScenarioRunSummary {
  const { id, startedAt, checkpointId, name: checkpointName, ...rest } = overrides;
  const name = checkpointName ?? "scene/01-dialogue";
  return {
    id,
    projectId: "project",
    plugin: "thorstarlord/renpy",
    pluginVersion: "0.2.0",
    engineRunId: id.replaceAll("-", "").padEnd(16, "0"),
    scenario: "flow",
    executedSelection: "global::flow",
    mode: "exploratory",
    status: "passed",
    startedAt,
    completedAt: startedAt + 1,
    exitCode: 0,
    timedOut: false,
    cancelled: false,
    checkpointOrder: "file-write-time",
    checkpointLimitReached: false,
    checkpointWarnings: [],
    diagnostics: [],
    diagnosticsComplete: true,
    checkpoints: [{
      id: checkpointId,
      runId: id,
      plugin: "thorstarlord/renpy",
      scenario: "flow",
      name,
      file: name.replace("/", "-") + ".png",
      kind: "exploratory",
      mode: "exploratory",
      order: 0,
      width: 1280,
      height: 720,
      mediaType: "image/png",
      bytes: 68,
      capturedAt: startedAt,
      retained: true,
    }],
    ...rest,
  } as ScenarioRunSummary;
}

const discovery = {
  status: "passed" as const,
  authority: "engine" as const,
  scenarios: [
    { name: "flow", kind: "testcase" as const, file: "game/tests.rpy", line: 4, parameterized: false, default: false },
    { name: "global", kind: "testsuite" as const, file: "game/testcases.rpy", line: 1, parameterized: false, default: true },
  ],
  truncated: false,
  exitCode: 0,
  errors: [],
  diagnostics: [],
  diagnosticsComplete: true,
};

it("discovers engine scenarios, runs one explicitly, and views exact checkpoints", async () => {
  const changed = vi.fn();
  const requests: Array<{ url: string; body?: unknown }> = [];
  const before = run({ id: "run-1", startedAt: 1, checkpointId: "checkpoint-1" });
  const after = run({ id: "run-2", startedAt: 2, checkpointId: "checkpoint-2" });
  const fetch = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    requests.push({ url, body: init?.body ? JSON.parse(String(init.body)) : undefined });
    if (url.includes("/scenarios/discover")) return Response.json(discovery);
    if (url.includes("/scenario-runs") && init?.method === "POST") return Response.json(after);
    if (url.includes("/scenario-checkpoints/checkpoint-1")) return Response.json({ ...before.checkpoints[0]!, data: "iVBORw0KGgo=" });
    if (url.includes("/scenario-checkpoints/checkpoint-2")) return Response.json({ ...after.checkpoints[0]!, data: "iVBORw0KGgo=" });
    return new Response("not found", { status: 404 });
  });
  vi.stubGlobal("fetch", fetch);

  await act(async () => root.render(<ScenarioPlaytestsPanel projectId="project" runs={[]} onChanged={changed} />));
  expect(container.textContent).toContain("Scenario playtests");
  expect(container.textContent).toContain("No scenario has run in this app session.");
  await act(async () => root.render(<ScenarioPlaytestsPanel projectId="project" runs={[after, before]} onChanged={changed} />));
  expect(container.textContent).toContain("These checkpoints share the same scenario");
  await vi.waitFor(() => {
    const picks = [...container.querySelectorAll("select")];
    expect((picks[0] as HTMLSelectElement).value).toBe("checkpoint-1");
    expect((picks[1] as HTMLSelectElement).value).toBe("checkpoint-2");
  });

  await act(async () => {
    [...container.querySelectorAll("button")].find((button) => button.textContent === "Discover scenarios")!.click();
  });
  await vi.waitFor(() => expect(container.textContent).toContain("Run scenario"));
  const scenarioSelect = [...container.querySelectorAll("select")][0] as HTMLSelectElement;
  expect(scenarioSelect.value).toBe("global");
  expect(scenarioSelect.textContent).toContain("global · testsuite");
  expect(scenarioSelect.textContent).toContain("flow · testcase · game/tests.rpy:4");

  const modeSelect = [...container.querySelectorAll("select")][1] as HTMLSelectElement;
  await act(async () => {
    modeSelect.value = "regression";
    modeSelect.dispatchEvent(new Event("change", { bubbles: true }));
  });
  const baselineInput = container.querySelector("input") as HTMLInputElement;
  expect(baselineInput.value).toBe("tests/screenshots");
  expect(container.textContent).toContain("Baseline folder");
  await act(async () => {
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    setValue.call(baselineInput, "tests/custom");
    baselineInput.dispatchEvent(new Event("input", { bubbles: true }));
  });

  await act(async () => {
    [...container.querySelectorAll("button")].find((button) => button.textContent === "Run scenario")!.click();
  });
  await vi.waitFor(() => expect(changed).toHaveBeenCalledOnce());
  const started = requests.find((request) => request.url.includes("/scenario-runs") && request.body);
  expect(started?.body).toEqual({ scenario: "global", mode: "regression", baselineDirectory: "tests/custom" });

  await act(async () => {
    [...container.querySelectorAll("button")].find((button) => button.textContent === "View checkpoint")!.click();
  });
  await vi.waitFor(() => expect(container.querySelector("img")).not.toBeNull());
  expect(container.querySelector("img")?.getAttribute("src")).toBe("data:image/png;base64,iVBORw0KGgo=");
});

it("does not claim a comparison when no prior run has the same checkpoint name", async () => {
  const changed = vi.fn();
  const older = run({ id: "run-old", startedAt: 1, checkpointId: "old-first", name: "scene/01-opening" });
  const newer = run({ id: "run-new", startedAt: 2, checkpointId: "new-second", name: "scene/02-choice" });
  await act(async () => root.render(<ScenarioPlaytestsPanel projectId="project" runs={[newer, older]} onChanged={changed} />));
  expect(container.textContent).toContain("Run the same scenario again to compare the same checkpoint name.");
  expect(container.textContent).not.toContain("These checkpoints share the same scenario");
  const picks = [...container.querySelectorAll("select")];
  expect((picks[0] as HTMLSelectElement).value).toBe("");
  expect((picks[1] as HTMLSelectElement).value).toBe("new-second");
});

it("shows run evidence, evicted metadata and a regression baseline count", async () => {
  const changed = vi.fn();
  const runWithEvidence = run({
    id: "run-3", startedAt: 3, checkpointId: "checkpoint-3",
    mode: "regression", baselineFiles: 2, baselineDirectory: "tests/screenshots",
    checkpointWarnings: ["The engine compared two screenshots."],
    diagnostics: [{ severity: "error", message: "sample engine diagnostic", path: "game/tests.rpy", line: 4 }],
    outputExcerpt: "sample engine output excerpt",
    outputOmitted: true,
    checkpoints: [{
      ...run({ id: "run-3", startedAt: 3, checkpointId: "checkpoint-3" }).checkpoints[0]!,
      mode: "regression",
      retained: false,
    }],
  });
  await act(async () => root.render(<ScenarioPlaytestsPanel projectId="project" runs={[runWithEvidence]} onChanged={changed} />));
  expect(container.textContent).toContain("flow · Regression · passed");
  expect(container.textContent).toContain("Regression baselines available: 2.");
  expect(container.textContent).toContain("Baseline folder: tests/screenshots");
  expect(container.textContent).toContain("The engine compared two screenshots.");
  expect(container.textContent).toContain("sample engine diagnostic");
  expect(container.textContent).toContain("game/tests.rpy:4");
  expect(container.textContent).toContain("sample engine output excerpt");
  expect(container.textContent).toContain("The retained output excerpt is bounded");
  expect(container.textContent).toContain("This image is not retained");
});

it("does not keep showing a cached image after its checkpoint is no longer retained", async () => {
  const changed = vi.fn();
  const retained = run({ id: "run-4", startedAt: 4, checkpointId: "checkpoint-4" });
  vi.stubGlobal("fetch", vi.fn(async (input: RequestInfo | URL) => String(input).includes("/scenario-baselines/history")
    ? Response.json({ entries: [] })
    : Response.json({ ...retained.checkpoints[0]!, data: "iVBORw0KGgo=" })));
  await act(async () => root.render(<ScenarioPlaytestsPanel projectId="project" runs={[retained]} onChanged={changed} />));
  await act(async () => {
    [...container.querySelectorAll("button")].find((button) => button.textContent === "View checkpoint")!.click();
  });
  await vi.waitFor(() => expect(container.querySelector("img")).not.toBeNull());
  const evicted = {
    ...retained,
    checkpoints: [{ ...retained.checkpoints[0]!, retained: false }],
  };
  await act(async () => root.render(<ScenarioPlaytestsPanel projectId="project" runs={[evicted]} onChanged={changed} />));
  expect(container.querySelector("img")).toBeNull();
  expect(container.textContent).toContain("This image is not retained");
});

it("accepts a retained checkpoint as a baseline and confirms a replacement", async () => {
  const changed = vi.fn();
  const bodies: unknown[] = [];
  let conflicts = 2;
  const one = run({ id: "run-5", startedAt: 5, checkpointId: "checkpoint-5" });
  const fetch = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    if (String(input).endsWith("/restore") && init?.method === "POST") {
      return Response.json({
        checkpointId: "checkpoint-5", baselinePath: "tests/screenshots/scene-01.png",
        bytes: 64, sha256: "a".repeat(64), restoredFrom: "b".repeat(64),
      });
    }
    if (String(input).endsWith("/scenario-baselines/history")) {
      return Response.json({ entries: [{
        id: "history-1", checkpointId: "checkpoint-5", runId: "run-5", scenario: "flow", checkpointName: "scene/01",
        baselinePath: "tests/screenshots/scene-01.png", bytes: 64, sha256: "b".repeat(64), at: "2026-12-13T12:00:00.000Z",
        previous: { sha256: "a".repeat(64), bytes: 64, snapshotPath: ".ohmygame/scenario-baseline-snapshots/aaaa.png" },
      }] });
    }
    if (String(input).includes("/baseline") && (init?.method ?? "GET") === "GET") {
      return Response.json({
        baselinePath: "tests/screenshots/scene-01.png",
        bytes: 64,
        sha256: "a".repeat(64),
        data: "iVBORw0KGgo=",
      });
    }
    if (String(input).endsWith("/baseline")) {
      bodies.push(JSON.parse(String(init?.body)));
      if (conflicts > 0) {
        conflicts -= 1;
        return Response.json({ error: "A baseline already exists at tests/screenshots/scene-01.png (SHA-256 aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa, 64 bytes); confirm replacing it." }, { status: 409 });
      }
      return Response.json({
        checkpointId: "checkpoint-5", runId: "run-5", scenario: "flow", checkpointName: "scene/01",
        baselinePath: "tests/screenshots/scene-01.png", bytes: 68, sha256: "abc",
      });
    }
    return new Response("not found", { status: 404 });
  });
  vi.stubGlobal("fetch", fetch);
  await act(async () => root.render(<ScenarioPlaytestsPanel projectId="project" runs={[one]} onChanged={changed} />));
  await vi.waitFor(() => expect(container.querySelector("[data-baseline-history]")).not.toBeNull());
  expect(container.querySelector("[data-baseline-history]")?.textContent).toContain("bbbbbbbbbbbb");
  expect([...container.querySelectorAll("button")].filter((button) => button.textContent === "Restore previous baseline")).toHaveLength(1);
  await act(async () => {
    [...container.querySelectorAll("button")].find((button) => button.textContent === "Restore previous baseline")!.click();
  });
  await vi.waitFor(() => expect(container.textContent).toContain("Previous baseline restored to tests/screenshots/scene-01.png."));
  await act(async () => {
    [...container.querySelectorAll("button")].find((button) => button.textContent === "Use as baseline")!.click();
  });
  await vi.waitFor(() => expect(container.textContent).toContain("Replace existing baseline"));
  await vi.waitFor(() => expect(container.textContent).toContain("Current baseline"));
  await act(async () => {
    const input = container.querySelector("input") as HTMLInputElement;
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    setValue.call(input, "tests/custom");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  expect(container.textContent).not.toContain("Replace existing baseline");
  await act(async () => {
    [...container.querySelectorAll("button")].find((button) => button.textContent === "Use as baseline")!.click();
  });
  await vi.waitFor(() => expect(container.textContent).toContain("Replace existing baseline"));
  await act(async () => {
    const note = [...container.querySelectorAll("input")][1] as HTMLInputElement;
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    setValue.call(note, "Intentional character pose");
    note.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await act(async () => {
    [...container.querySelectorAll("button")].find((button) => button.textContent === "Replace existing baseline")!.click();
  });
  await vi.waitFor(() => expect(container.textContent).toContain("Baseline written to tests/screenshots/scene-01.png."));

  expect(changed).toHaveBeenCalled();
  expect(bodies[0]).toEqual({ baselineDirectory: "tests/screenshots" });
  expect(bodies[1]).toEqual({ baselineDirectory: "tests/custom" });
  expect(bodies[2]).toMatchObject({ baselineDirectory: "tests/custom", confirmOverwrite: true, note: "Intentional character pose" });
});

it("compares a retained checkpoint with the current baseline image", async () => {
  const one = run({ id: "run-compare", startedAt: 6, checkpointId: "checkpoint-compare" });
  const fetch = vi.fn(async (input: RequestInfo | URL) => {
    if (String(input).includes("/baseline")) {
      return Response.json({
        baselinePath: "tests/screenshots/scene-01.png", bytes: 64, sha256: "c".repeat(64), data: "iVBORw0KGgo=", note: "Intentional expression update",
      });
    }
    return new Response("not found", { status: 404 });
  });
  vi.stubGlobal("fetch", fetch);
  await act(async () => root.render(<ScenarioPlaytestsPanel projectId="project" runs={[one]} onChanged={vi.fn()} />));
  await act(async () => {
    [...container.querySelectorAll("button")].find((button) => button.textContent === "Compare with baseline")!.click();
  });
  await vi.waitFor(() => expect(container.querySelector("[data-baseline-preview]")).not.toBeNull());
  expect(container.textContent).toContain("Current baseline");
  expect(container.textContent).toContain("Accepted intent: Intentional expression update");
});
it("explains a missing baseline instead of exposing a 404", async () => {
  const one = run({ id: "run-missing-baseline", startedAt: 6, checkpointId: "checkpoint-missing" });
  vi.stubGlobal("fetch", vi.fn(async () => new Response("not found", { status: 404 })));
  await act(async () => root.render(<ScenarioPlaytestsPanel projectId="project" runs={[one]} onChanged={vi.fn()} />));
  await act(async () => {
    [...container.querySelectorAll("button")].find((button) => button.textContent === "Compare with baseline")!.click();
  });
  await vi.waitFor(() => expect(container.textContent).toContain("No baseline exists at this checkpoint's path yet"));
});