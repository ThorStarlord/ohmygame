import { describe, expect, it } from "vitest";
import { EngineCheckHistory, compareReportedChecks, godotCheckOperation, pluginCheckOperation, renpyCheckOperation, renpyCommandOperation } from "../src/daemon/engine-check-history.js";
import type { EngineCheck, EngineDiagnostic } from "../src/shared/engine-observations.js";

const plugin = "thorstarlord/renpy";
const plain = (text: string) => text;
const diagnostic = (message: string, extra: Partial<EngineDiagnostic> = {}): EngineDiagnostic => ({ message, severity: "error", ...extra });
const result = (diagnostics: unknown[], extra: Record<string, unknown> = {}) => ({
  exitCode: 1, diagnostics, output: "raw", outputTruncated: false, diagnosticsTruncated: false, ...extra,
});

describe("Engine check observations", () => {
  it("isolates projects and bounds retained history", () => {
    const history = new EngineCheckHistory();
    const id = history.begin("A", plugin, "1", "lint");
    expect(history.read("A")[0]?.status).toBe("running");
    expect(history.read("B")).toEqual([]);
    history.complete("A", id, result([diagnostic("bad", { path: "game/x.rpy", line: 2 })]), plain);
    expect(history.read("A")[0]).toMatchObject({ status: "failed", diagnostics: [{ path: "game/x.rpy", message: "bad" }] });
    history.read("A")[0]!.diagnostics[0]!.message = "changed";
    expect(history.read("A")[0]!.diagnostics[0]!.message).toBe("bad");
    for (let i = 0; i < 9; i++) history.begin("A", plugin, "1", "lint");
    expect(history.read("A")).toHaveLength(8);
    for (let i = 0; i < 24; i++) history.begin("P" + i, plugin, "1", "lint");
    expect(history.read("A")).toEqual([]);
  });

  it("distinguishes invocation failure and cancellation from engine findings", () => {
    const history = new EngineCheckHistory();
    const id = history.begin("A", plugin, "1", "lint");
    history.fail("A", id, "secret token", true, (text) => text.replace("secret", "[redacted]"));
    history.complete("A", id, result([], { exitCode: 0 }), plain);
    expect(history.read("A")[0]).toMatchObject({ status: "cancelled", failure: "[redacted] token" });
    const failure = history.begin("A", plugin, "1", "test");
    history.fail("A", failure, "SDK absent", false, plain);
    expect(history.read("A")[0]?.status).toBe("invocation-error");
    const exportFailure = history.begin("A", "ohmygame/godot", "1.0.3", "export");
    history.fail("A", exportFailure, "The web export failed (exit 2): parse error", false, plain, 2);
    expect(history.read("A")[0]).toMatchObject({ status: "failed", exitCode: 2 });
  });

  it("compares reported multisets only for compatible sequential complete extractions", () => {
    const history = new EngineCheckHistory();
    let id = history.begin("A", plugin, "1", "lint");
    history.complete("A", id, result([diagnostic("same"), diagnostic("same"), diagnostic("old")]), plain);
    id = history.begin("A", plugin, "1", "lint");
    history.complete("A", id, result([diagnostic("same"), diagnostic("new")]), plain);
    const [current, previous] = history.read("A");
    expect(current!.comparison).toEqual({ previousRunId: previous!.id, recurring: 1, newlyReported: 1, noLongerReported: 2 });
    expect(compareReportedChecks({ ...current!, startedAt: previous!.completedAt! - 1 }, previous!)).toBeUndefined();
    expect(compareReportedChecks({ ...current!, version: "2" }, previous!)).toBeUndefined();
    expect(compareReportedChecks({ ...current!, diagnosticsComplete: false }, previous!)).toBeUndefined();
    id = history.begin("A", plugin, "1", "lint");
    history.complete("A", id, result([], { outputTruncated: true }), plain);
    expect(history.read("A")[0]!.comparison).toBeUndefined();
  });

  it("compares scenario checks only with the same scenario and observation mode", () => {
    const history = new EngineCheckHistory();
    const firstId = history.begin("A", plugin, "0.2.0", "test");
    history.complete("A", firstId, result([diagnostic("same")]), plain, "flow:exploratory");
    let id = history.begin("A", plugin, "0.2.0", "test");
    history.complete("A", id, result([diagnostic("other")]), plain, "other:exploratory");
    expect(history.read("A")[0]!.comparison).toBeUndefined();
    id = history.begin("A", plugin, "0.2.0", "test");
    history.complete("A", id, result([diagnostic("same")]), plain, "flow:exploratory");
    const [current] = history.read("A");
    expect(current).toMatchObject({ subject: "flow:exploratory", status: "failed" });
    expect(current!.comparison).toEqual({ previousRunId: firstId, recurring: 1, newlyReported: 0, noLongerReported: 0 });
    expect(pluginCheckOperation(plugin, "renpy_scenario_run")).toBe("test");
  });

  it("marks a skipped scenario unknown and finds the same-version subject history", () => {
    const history = new EngineCheckHistory();
    const first = history.begin("A", plugin, "0.2.0", "test");
    history.complete("A", first, result([diagnostic("same")], { exitCode: 0 }), plain, "flow:exploratory");
    const otherVersion = history.begin("A", plugin, "0.1.0", "test");
    history.complete("A", otherVersion, result([diagnostic("other")], { exitCode: 0 }), plain, "flow:exploratory");
    const newest = history.begin("A", plugin, "0.2.0", "test");
    history.complete("A", newest, result([diagnostic("same")], { exitCode: 0 }), plain, "flow:exploratory");
    const [current, middle] = history.read("A");
    expect(current!.comparison?.previousRunId).toBe(first);
    expect(middle!.comparison).toBeUndefined();
    const skipped = history.begin("A", plugin, "0.2.0", "test");
    history.complete("A", skipped, result([], { exitCode: 0 }), plain, "flow:exploratory", true);
    expect(history.read("A")[0]).toMatchObject({
      status: "unknown",
      subject: "flow:exploratory",
      failure: "The engine reported the scenario as skipped; no passing testcase was executed.",
    });
  });

  it("bounds output, refuses unsafe source paths, and forgets removed projects", () => {
    const history = new EngineCheckHistory();
    const id = history.begin("A", plugin, "1", "lint");
    history.complete("A", id, result([
      diagnostic("bad", { path: "game/../secret.rpy", line: 1 }),
      diagnostic("bad", { path: "game/saves/x.rpy", line: 1 }),
      diagnostic("valid", { path: "game/a.rpy", line: 2 }), null,
    ], { output: "a".repeat(10_000) }), plain);
    const run = history.read("A")[0]!;
    expect(run.diagnosticsComplete).toBe(false);
    expect(run.diagnostics.filter((item) => item.path)).toHaveLength(1);
    expect(run.outputExcerpt).toHaveLength(8192);
    expect(run.outputOmitted).toBe(true);
    history.forget("A");
    expect(history.read("A")).toEqual([]);
    expect(renpyCheckOperation("other/renpy", "renpy_lint")).toBeUndefined();
    expect(renpyCheckOperation(plugin, "renpy_lint")).toBe("lint");
    expect(renpyCommandOperation(plugin, "lint-renpy")).toBe("lint");
    expect(renpyCommandOperation(plugin, "run-in-renpy")).toBeUndefined();
  });

  it("observes Godot runs and extracts res:// source locations", () => {
    const godot = "ohmygame/godot";
    expect(godotCheckOperation(godot, "run_headless")).toBe("test");
    expect(godotCheckOperation(godot, "export_web")).toBe("export");
    expect(godotCheckOperation(godot, "godot_status")).toBeUndefined();
    expect(pluginCheckOperation(godot, "export_web")).toBe("export");
    const history = new EngineCheckHistory();
    const id = history.begin("G", godot, "1.0.3", "test");
    history.complete("G", id, {
      exitCode: 0,
      errors: ["SCRIPT ERROR: Parse Error: unexpected token"],
      output: [
        "SCRIPT ERROR: Parse Error: unexpected token",
        "   at: GDScript::reload (res://scripts/player.gd:12)",
        "WARNING: something to inspect",
        "   at: res://scenes/main.tscn:4",
      ].join("\n"),
    }, plain);
    const run = history.read("G")[0]!;
    expect(run.status).toBe("failed");
    expect(run.exitCode).toBe(0);
    expect(run.reportedErrors).toBe(true);
    expect(run.diagnosticsComplete).toBe(true);
    expect(run.diagnostics).toEqual([
      expect.objectContaining({ severity: "error", path: "scripts/player.gd", line: 12 }),
      expect.objectContaining({ severity: "warning", path: "scenes/main.tscn", line: 4 }),
    ]);
    expect(run.diagnostics[0]!.message).toContain("unexpected token");
    expect(run.diagnostics[0]!.message).toContain("GDScript::reload");
  });

  it("does not invent a Godot source from unrelated text", () => {
    const history = new EngineCheckHistory();
    const id = history.begin("G", "ohmygame/godot", "1.0.3", "test");
    history.complete("G", id, {
      exitCode: 1,
      errors: ["ERROR: a path https://example.test/a.gd:1 is not a Godot resource"],
      output: [
        "ERROR: a path https://example.test/a.gd:1 is not a Godot resource",
        "ERROR: cannot open res://backup/main.gd.old",
        "ERROR: res://C:/Users/x/secret.gd:1",
      ].join("\n"),
    }, plain);
    expect(history.read("G")[0]!.diagnostics).toHaveLength(3);
    expect(history.read("G")[0]!.diagnostics.every((item) => item.path === undefined)).toBe(true);
  });

  it("reports detached snapshots and restores them without re-persisting", () => {
    const snapshots: Array<ReadonlyMap<string, EngineCheck[]>> = [];
    const history = new EngineCheckHistory((projects) => snapshots.push(projects));
    const id = history.begin("A", plugin, "1", "lint");
    history.complete("A", id, result([diagnostic("bad")]), plain);
    expect(snapshots.length).toBeGreaterThanOrEqual(2);
    const latest = snapshots.at(-1)!;
    expect(latest.get("A")?.[0]?.status).toBe("failed");
    latest.get("A")![0]!.status = "passed";
    expect(history.read("A")[0]?.status).toBe("failed");

    const restored = new EngineCheckHistory(() => {
      throw new Error("restore must not persist");
    });
    restored.restore(new Map([["B", [history.read("A")[0]!]]]));
    expect(restored.read("B")[0]?.id).toBe(id);
    expect(restored.read("B")[0]?.status).toBe("failed");
  });

  it("does not restore an interrupted running check as still running", () => {
    const history = new EngineCheckHistory();
    history.restore(new Map([["A", [{
      id: "interrupted",
      plugin,
      version: "1",
      operation: "lint",
      startedAt: 1,
      status: "running",
      sourceFreshness: "unknown",
      diagnostics: [],
      diagnosticsComplete: false,
    }]]]));
    expect(history.read("A")[0]).toMatchObject({
      status: "unknown",
      failure: "The app stopped before this check completed.",
    });
    expect(typeof history.read("A")[0]?.completedAt).toBe("number");
  });
});
