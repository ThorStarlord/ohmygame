import { randomUUID } from "node:crypto";
import type { EngineCheck, EngineDiagnostic, EngineDiagnosticComparison, EngineCheckOperation } from "../shared/engine-observations.js";

const MAX_PROJECTS = 24;
const MAX_RUNS = 8;
const MAX_DIAGNOSTICS = 50;
const MAX_MESSAGE = 2_000;
const MAX_OUTPUT = 8_192;
const now = () => performance.timeOrigin + performance.now();

type Redact = (text: string) => string;
const record = (value: unknown): Record<string, unknown> | undefined =>
  value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : undefined;

export function renpyCheckOperation(plugin: string, tool: string): EngineCheckOperation | undefined {
  if (plugin !== "thorstarlord/renpy") return undefined;
  switch (tool) {
    case "renpy_lint": return "lint";
    case "renpy_compile": return "compile";
    case "renpy_test": return "test";
    case "renpy_scenario_run": return "test";
    case "renpy_export_web": return "export";
    default: return undefined;
  }
}

/** The official Godot plugin's validation and export tools, observed as checks. */
export function godotCheckOperation(plugin: string, tool: string): EngineCheckOperation | undefined {
  if (plugin !== "ohmygame/godot") return undefined;
  switch (tool) {
    case "run_headless": return "test";
    case "export_web": return "export";
    default: return undefined;
  }
}

/** A check tool for either engine; each engine keeps its own meaning. */
export function pluginCheckOperation(plugin: string, tool: string): EngineCheckOperation | undefined {
  return renpyCheckOperation(plugin, tool) ?? godotCheckOperation(plugin, tool);
}

/** A read-only command that runs a recognized check outside the tool list. */
export function renpyCommandOperation(plugin: string, command: string): EngineCheckOperation | undefined {
  return plugin === "thorstarlord/renpy" && command === "lint-renpy" ? "lint" : undefined;
}

function scriptPath(value: unknown): value is string {
  return typeof value === "string" && value.length <= 4_096 && value.startsWith("game/")
    && /\.(?:rpy|rpym|py)$/i.test(value) && !/[\\:\0]/.test(value)
    && !value.split("/").some((part) => part === "" || part === ".." || part === ".")
    && !/^game\/(?:saves|cache)(?:\/|$)/i.test(value);
}

/** A `res://` source location, without inventing one from unrelated text. */
function godotSource(value: string): { path: string; line?: number } | undefined {
  const match = /\bres:\/\/([^()\r\n]+?\.(?:gd|tscn|tres|godot|cfg))(?![.\w])(?::(\d+))?/.exec(value);
  if (!match?.[1]) return undefined;
  const relative = match[1].replaceAll("\\", "/");
  if (relative.includes("\0") || relative.includes(":") || relative.startsWith("/")
    || relative.split("/").some((part) => part === "" || part === "." || part === "..")) return undefined;
  const line = match[2] ? Number(match[2]) : undefined;
  return { path: relative, ...(Number.isSafeInteger(line) && line! > 0 ? { line } : {}) };
}

/**
 * Godot prints errors and warnings as lines, with a following `at:` line that
 * often names a `res://` script and line. Its pinned plugin returns bounded
 * output and an error-line list; keep both meanings and do not infer a source
 * when neither names one. The 50-error/40,000-character caps are the plugin's,
 * so a result at either bound is reported as possibly incomplete.
 */
function godotDiagnostics(result: Record<string, unknown>, redact: Redact): { diagnostics: EngineDiagnostic[]; complete: boolean } {
  const output = typeof result.output === "string" ? result.output : "";
  const errors = Array.isArray(result.errors) ? result.errors : [];
  const diagnostics: EngineDiagnostic[] = [];
  let current: EngineDiagnostic | undefined;
  const flush = () => {
    if (current) diagnostics.push(current);
    current = undefined;
  };
  for (const raw of output.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const severity = /^(?:SCRIPT ERROR|ERROR|Parse Error|USER ERROR)\b/i.test(line) ? "error"
      : /^WARNING\b/i.test(line) ? "warning" : undefined;
    if (severity) {
      flush();
      current = { severity, message: redact(line).slice(0, MAX_MESSAGE) };
      const source = godotSource(line);
      if (source) Object.assign(current, source);
      continue;
    }
    if (current && line.startsWith("at:")) {
      current.message = `${current.message}\n${redact(line)}`.slice(0, MAX_MESSAGE);
      const source = godotSource(line);
      if (source) Object.assign(current, source);
    }
  }
  flush();
  if (!diagnostics.length) {
    for (const value of errors.slice(0, MAX_DIAGNOSTICS)) {
      if (typeof value !== "string" || !value.trim()) continue;
      const message = redact(value.trim()).slice(0, MAX_MESSAGE);
      const source = godotSource(message);
      const diagnostic: EngineDiagnostic = { severity: "error", message };
      if (source) Object.assign(diagnostic, source);
      diagnostics.push(diagnostic);
    }
  }
  const bounded = output.length < 40_000 && errors.length < 50 && diagnostics.length <= MAX_DIAGNOSTICS;
  return { diagnostics: diagnostics.slice(0, MAX_DIAGNOSTICS), complete: bounded };
}

function diagnosticsOf(plugin: string, result: Record<string, unknown>, redact: Redact): { diagnostics: EngineDiagnostic[]; complete: boolean } {
  if (plugin === "ohmygame/godot") return godotDiagnostics(result, redact);
  const structured = Array.isArray(result.diagnostics);
  const values: unknown[] = structured ? result.diagnostics as unknown[]
    : Array.isArray(result.errors) ? result.errors : [];
  const diagnostics: EngineDiagnostic[] = [];
  let complete = structured && result.outputTruncated === false && result.diagnosticsTruncated === false && values.length <= MAX_DIAGNOSTICS;
  for (const value of values.slice(0, MAX_DIAGNOSTICS)) {
    const item: Record<string, unknown> | undefined = typeof value === "string" ? { message: value, severity: "unknown" } : record(value);
    if (!item || typeof item.message !== "string" || !item.message.trim()) { complete = false; continue; }
    const severity = item.severity === "error" || item.severity === "warning" || item.severity === "info" ? item.severity : "unknown";
    const message = redact(item.message);
    if (message.length > MAX_MESSAGE) complete = false;
    const source = scriptPath(item.path) && typeof item.line === "number" && Number.isSafeInteger(item.line) && item.line > 0 && redact(item.path) === item.path
      ? { path: item.path, line: item.line } : {};
    diagnostics.push({ severity, message: message.slice(0, MAX_MESSAGE), ...source });
  }
  return { diagnostics, complete };
}

function diagnosticKey(item: EngineDiagnostic): string {
  return JSON.stringify([item.severity, item.path ?? null, item.line ?? null, item.message]);
}

/** A reported difference, never a claim of repair, source freshness or full coverage. */
export function compareReportedChecks(current: EngineCheck, previous: EngineCheck): EngineDiagnosticComparison | undefined {
  if (current.plugin !== previous.plugin || current.version !== previous.version || current.operation !== previous.operation
    || current.subject !== previous.subject
    || !current.diagnosticsComplete || !previous.diagnosticsComplete
    || (current.status !== "passed" && current.status !== "failed")
    || (previous.status !== "passed" && previous.status !== "failed")
    || !previous.completedAt || previous.completedAt > current.startedAt) return undefined;
  const counts = new Map<string, number>();
  for (const item of previous.diagnostics) {
    const key = diagnosticKey(item);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  let recurring = 0;
  for (const item of current.diagnostics) {
    const key = diagnosticKey(item);
    const count = counts.get(key) ?? 0;
    if (count > 0) { recurring += 1; counts.set(key, count - 1); }
  }
  return { previousRunId: previous.id, recurring, newlyReported: current.diagnostics.length - recurring, noLongerReported: previous.diagnostics.length - recurring };
}

/** Bounded engine-check evidence; PluginServices persists it outside the project and never starts an engine. */
export class EngineCheckHistory {
  readonly #projects = new Map<string, EngineCheck[]>();

  /** @param onChange - receives a detached snapshot after every mutation. */
  constructor(private readonly onChange?: (projects: ReadonlyMap<string, EngineCheck[]>) => void) {}

  begin(folder: string, plugin: string, version: string, operation: EngineCheckOperation): string {
    const runs = this.#projects.get(folder) ?? [];
    const id = randomUUID();
    runs.unshift({ id, plugin, version, operation, startedAt: now(), status: "running", sourceFreshness: "unknown", diagnostics: [], diagnosticsComplete: false });
    runs.splice(MAX_RUNS);
    this.#projects.delete(folder);
    this.#projects.set(folder, runs);
    while (this.#projects.size > MAX_PROJECTS) this.#projects.delete(this.#projects.keys().next().value!);
    this.#changed();
    return id;
  }

  complete(folder: string, id: string, value: unknown, redact: Redact, subject?: string, skipped = false): void {
    const result = record(value);
    if (!result) { this.fail(folder, id, "Engine returned no structured result", false, redact); return; }
    const plugin = this.#projects.get(folder)?.find((candidate) => candidate.id === id)?.plugin ?? "";
    const exitCode = typeof result.exitCode === "number" && Number.isInteger(result.exitCode) ? result.exitCode : null;
    const { diagnostics, complete } = diagnosticsOf(plugin, result, redact);
    const output = typeof result.output === "string" ? redact(result.output) : "";
    // An engine can report errors and still exit 0; the errors are the
    // check's outcome, while exitCode keeps the engine's own signal.
    const reportedErrors = diagnostics.some((item) => item.severity === "error");
    this.#settle(folder, id, {
      status: skipped ? "unknown" : exitCode === 0 ? reportedErrors ? "failed" : "passed" : exitCode === null ? "unknown" : "failed",
      ...(reportedErrors ? { reportedErrors: true } : {}),
      ...(subject ? { subject: subject.slice(0, 200) } : {}),
      ...(skipped ? { failure: "The engine reported the scenario as skipped; no passing testcase was executed." } : {}),
      exitCode, diagnostics, diagnosticsComplete: complete,
      outputExcerpt: output.slice(-MAX_OUTPUT), outputOmitted: result.outputTruncated !== false || typeof result.output !== "string" || result.output.length > MAX_OUTPUT || output.length > MAX_OUTPUT,
      ...(result.validationCopy === true ? { validationCopy: true } : {}),
      ...(typeof result.compiledArtifacts === "number" && Number.isSafeInteger(result.compiledArtifacts) && result.compiledArtifacts >= 0 ? { compiledArtifacts: result.compiledArtifacts } : {}),
      ...(typeof result.cleanupWarning === "string" ? { cleanupWarning: redact(result.cleanupWarning).slice(0, MAX_MESSAGE) } : {}),
    });
  }

  fail(folder: string, id: string, message: string, cancelled: boolean, redact: Redact, exitCode?: number): void {
    const failed = !cancelled && exitCode !== undefined;
    this.#settle(folder, id, {
      status: cancelled ? "cancelled" : failed ? "failed" : "invocation-error",
      ...(failed ? { exitCode } : {}),
      failure: redact(message).slice(0, MAX_MESSAGE),
    });
  }

  #settle(folder: string, id: string, patch: Partial<EngineCheck>): void {
    const runs = this.#projects.get(folder);
    const run = runs?.find((candidate) => candidate.id === id);
    if (run?.status === "running") {
      Object.assign(run, patch, { completedAt: now() });
      this.#changed();
    }
  }

  read(folder: string): EngineCheck[] {
    const runs = structuredClone(this.#projects.get(folder) ?? []);
    for (let index = 0; index < runs.length; index += 1) {
      const current = runs[index]!;
      const previous = runs.slice(index + 1).find((run) =>
        run.plugin === current.plugin && run.version === current.version
        && run.operation === current.operation && run.subject === current.subject);
      if (!previous) continue;
      const comparison = compareReportedChecks(current, previous);
      if (comparison) current.comparison = comparison;
    }
    return runs;
  }

  forget(folder: string): void {
    if (!this.#projects.delete(folder)) return;
    this.#changed();
  }

  /** Replace the retained history with validated records without re-persisting them. */
  restore(projects: ReadonlyMap<string, EngineCheck[]>): void {
    this.#projects.clear();
    for (const [folder, runs] of projects) {
      if (this.#projects.size >= MAX_PROJECTS) break;
      this.#projects.set(folder, runs.slice(0, MAX_RUNS).map((run) => {
        const restored = structuredClone(run);
        if (restored.status !== "running") return restored;
        return {
          ...restored,
          status: "unknown",
          failure: "The app stopped before this check completed.",
          completedAt: now(),
        };
      }));
    }
  }

  /** A detached copy for persistence; callers never receive the live arrays. */
  snapshot(): ReadonlyMap<string, EngineCheck[]> {
    return structuredClone(new Map(this.#projects));
  }

  #changed(): void {
    this.onChange?.(this.snapshot());
  }
}
