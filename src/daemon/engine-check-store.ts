import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import type {
  EngineCheck,
  EngineCheckOperation,
  EngineCheckStatus,
  EngineDiagnostic,
  EngineDiagnosticComparison,
} from "../shared/engine-observations.js";

const STORE_VERSION = 1;
const MAX_PROJECTS = 24;
const MAX_RUNS = 8;
const MAX_DIAGNOSTICS = 50;
const MAX_MESSAGE = 2_000;
const MAX_OUTPUT = 8_192;
const operations = new Set<EngineCheckOperation>(["lint", "compile", "test", "export"]);
const statuses = new Set<EngineCheckStatus>([
  "running", "passed", "failed", "unknown", "cancelled", "invocation-error",
]);
const severities = new Set<EngineDiagnostic["severity"]>(["error", "warning", "info", "unknown"]);

const record = (value: unknown): Record<string, unknown> | undefined =>
  value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : undefined;
const string = (value: unknown, limit = 4_096): string | undefined =>
  typeof value === "string" && value.length > 0 && value.length <= limit ? value : undefined;
const finite = (value: unknown): number | undefined =>
  typeof value === "number" && Number.isFinite(value) ? value : undefined;
const integer = (value: unknown): number | undefined => {
  const number = finite(value);
  return number !== undefined && Number.isSafeInteger(number) ? number : undefined;
};

function diagnostic(value: unknown): EngineDiagnostic | undefined {
  const item = record(value);
  if (!item) return undefined;
  const message = string(item.message, MAX_MESSAGE);
  const severity = item.severity;
  if (!message || typeof severity !== "string" || !severities.has(severity as EngineDiagnostic["severity"]))
    return undefined;
  const line = item.line === undefined ? undefined : integer(item.line);
  return {
    severity: severity as EngineDiagnostic["severity"],
    message,
    ...(string(item.path, 4_096) ? { path: string(item.path, 4_096) } : {}),
    ...(line !== undefined && line > 0 ? { line } : {}),
  };
}

function comparison(value: unknown): EngineDiagnosticComparison | undefined {
  const item = record(value);
  if (!item) return undefined;
  const previousRunId = string(item.previousRunId, 200);
  const recurring = integer(item.recurring);
  const newlyReported = integer(item.newlyReported);
  const noLongerReported = integer(item.noLongerReported);
  if (!previousRunId || recurring === undefined || newlyReported === undefined || noLongerReported === undefined)
    return undefined;
  return { previousRunId, recurring, newlyReported, noLongerReported };
}

/** Validate one durable record; unknown or malformed fields are dropped, not trusted. */
export function validateEngineCheck(value: unknown): EngineCheck | undefined {
  const item = record(value);
  if (!item) return undefined;
  const id = string(item.id, 200);
  const plugin = string(item.plugin, 300);
  const version = string(item.version, 200);
  const operation = item.operation;
  const status = item.status;
  const startedAt = finite(item.startedAt);
  if (!id || !plugin || !version || !startedAt || typeof operation !== "string"
    || !operations.has(operation as EngineCheckOperation)
    || typeof status !== "string" || !statuses.has(status as EngineCheckStatus))
    return undefined;
  const diagnostics: EngineDiagnostic[] = [];
  if (Array.isArray(item.diagnostics)) {
    for (const value of item.diagnostics) {
      const checked = diagnostic(value);
      if (checked && diagnostics.length < MAX_DIAGNOSTICS) diagnostics.push(checked);
    }
  }
  const exitCode = item.exitCode === null ? null : integer(item.exitCode);
  const completedAt = item.completedAt === undefined ? undefined : finite(item.completedAt);
  const outputExcerpt = string(item.outputExcerpt, MAX_OUTPUT);
  const failure = string(item.failure, MAX_MESSAGE);
  const cleanupWarning = string(item.cleanupWarning, MAX_MESSAGE);
  const subject = string(item.subject, 200);
  const compiledArtifacts = item.compiledArtifacts === undefined ? undefined : integer(item.compiledArtifacts);
  return {
    id,
    plugin,
    version,
    operation: operation as EngineCheckOperation,
    status: status as EngineCheckStatus,
    startedAt,
    sourceFreshness: "unknown",
    diagnostics,
    diagnosticsComplete: item.diagnosticsComplete === true,
    ...(subject ? { subject } : {}),
    ...(completedAt !== undefined ? { completedAt } : {}),
    ...(exitCode !== undefined ? { exitCode } : {}),
    ...(item.reportedErrors === true ? { reportedErrors: true } : {}),
    ...(outputExcerpt ? { outputExcerpt } : {}),
    ...(typeof item.outputOmitted === "boolean" ? { outputOmitted: item.outputOmitted } : {}),
    ...(item.validationCopy === true ? { validationCopy: true } : {}),
    ...(compiledArtifacts !== undefined && compiledArtifacts >= 0 ? { compiledArtifacts } : {}),
    ...(cleanupWarning ? { cleanupWarning } : {}),
    ...(failure ? { failure } : {}),
    ...(comparison(item.comparison) ? { comparison: comparison(item.comparison) } : {}),
  };
}

/** Read the bounded engine-check history; a missing or malformed store is empty evidence. */
export async function loadEngineChecks(directory: string): Promise<Map<string, EngineCheck[]>> {
  const restored = new Map<string, EngineCheck[]>();
  let raw: string;
  try {
    raw = await readFile(path.join(directory, "engine-checks.json"), "utf8");
  } catch {
    return restored;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return restored;
  }
  const top = record(parsed);
  if (!top || top.version !== STORE_VERSION) return restored;
  const projects = record(top.projects);
  if (!projects) return restored;
  for (const [folder, value] of Object.entries(projects)) {
    if (restored.size >= MAX_PROJECTS) break;
    if (!string(folder, 4_096) || !Array.isArray(value)) continue;
    const runs: EngineCheck[] = [];
    for (const entry of value) {
      const checked = validateEngineCheck(entry);
      if (checked && runs.length < MAX_RUNS) runs.push(checked);
    }
    if (runs.length > 0) restored.set(folder, runs);
  }
  return restored;
}

/** Write the history atomically; the caller owns error reporting and write ordering. */
export async function saveEngineChecks(directory: string, projects: ReadonlyMap<string, EngineCheck[]>): Promise<void> {
  const serialized = Object.fromEntries([...projects].slice(0, MAX_PROJECTS));
  const file = path.join(directory, "engine-checks.json");
  const temporary = `${file}.${randomUUID()}.tmp`;
  await mkdir(directory, { recursive: true });
  await writeFile(temporary, `${JSON.stringify({ version: STORE_VERSION, projects: serialized })}\n`, "utf8");
  await rename(temporary, file);
}
