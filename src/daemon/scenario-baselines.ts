import { createHash, randomUUID } from "node:crypto";
import { lstat, mkdir, readFile, realpath, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import type { ProjectState } from "../shared/contracts.js";
import type { ScenarioBaselineAdoption, ScenarioBaselineHistoryEntry, ScenarioBaselinePreview, ScenarioCheckpoint } from "../shared/engine-observations.js";

const DEFAULT_BASELINE_DIRECTORY = "tests/screenshots";
const MAX_FILE_BYTES = 16 * 1024 * 1024;
const HISTORY_LIMIT = 50;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

export interface AdoptScenarioBaselineInput {
  baselineDirectory?: string;
  confirmOverwrite?: boolean;
  /** SHA-256 the caller saw in the overwrite conflict; binds the confirmation to that exact file. */
  expectedSha256?: string;
}

/** A refused baseline write with the HTTP status its route should use. */
export class ScenarioBaselineError extends Error {
  constructor(message: string, readonly statusCode: number) {
    super(message);
    this.name = "ScenarioBaselineError";
  }
}

function normalizeDirectory(value: string | undefined): string {
  const raw = value ?? DEFAULT_BASELINE_DIRECTORY;
  if (typeof raw !== "string" || !raw.trim() || raw.length > 300)
    throw new ScenarioBaselineError("A baseline folder must be a non-empty project-relative path.", 400);
  const text = raw.replaceAll("\\", "/").replace(/\/+$/, "");
  if (text === "." || text.startsWith("/") || /^[A-Za-z]:/.test(text) || text.includes("\0"))
    throw new ScenarioBaselineError("The baseline folder must stay inside the project.", 400);
  if (text.split("/").some((part) => !part || part === "." || part === ".." || /[\u0000-\u001f]/.test(part)))
    throw new ScenarioBaselineError("The baseline folder must not contain empty, parent or control path segments.", 400);
  return text;
}

function normalizeRelativeFile(value: string): string {
  const text = value.replaceAll("\\", "/");
  if (!text || text.startsWith("/") || /^[A-Za-z]:/.test(text) || text.includes("\0"))
    throw new ScenarioBaselineError("The checkpoint file must be a project-relative path.", 400);
  const parts = text.split("/");
  if (parts.some((part) => !part || part === "." || part === ".." || /[\u0000-\u001f:]/.test(part)))
    throw new ScenarioBaselineError("The checkpoint file must not contain empty, parent or control path segments.", 400);
  if (!text.toLowerCase().endsWith(".png") || text.toLowerCase().endsWith(".new.png") || text.toLowerCase().endsWith(".diff.png"))
    throw new ScenarioBaselineError("Only a rendered PNG checkpoint can become a baseline.", 400);
  return text;
}

function inside(root: string, target: string): boolean {
  const relative = path.relative(root, target);
  return relative !== "" && relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}

async function prepareBaselineFolder(root: string, directory: string, create = true): Promise<string> {
  let current = root;
  for (const part of directory.split("/")) {
    const candidate = path.join(current, part);
    let info;
    try {
      info = await lstat(candidate);
    } catch (cause) {
      if ((cause as NodeJS.ErrnoException).code !== "ENOENT") throw cause;
      if (!create) throw new ScenarioBaselineError("No baseline exists at that folder and file.", 404);
      await mkdir(candidate);
      current = candidate;
      continue;
    }
    if (info.isSymbolicLink() || !info.isDirectory())
      throw new ScenarioBaselineError("The baseline folder must contain only regular directories.", 400);
    current = await realpath(candidate);
    if (!(current === root || inside(root, current)))
      throw new ScenarioBaselineError("The baseline folder resolves outside the project.", 400);
  }
  return current;
}

async function prepareBaselineTarget(root: string, folder: string, relativeFile: string, create = true): Promise<string> {
  let current = folder;
  const parts = relativeFile.split("/");
  for (const part of parts.slice(0, -1)) {
    const candidate = path.join(current, part);
    let info;
    try {
      info = await lstat(candidate);
    } catch (cause) {
      if ((cause as NodeJS.ErrnoException).code !== "ENOENT") throw cause;
      if (!create) throw new ScenarioBaselineError("No baseline exists at that folder and file.", 404);
      await mkdir(candidate);
      current = candidate;
      continue;
    }
    if (info.isSymbolicLink() || !info.isDirectory())
      throw new ScenarioBaselineError("The baseline file must stay inside a regular folder.", 400);
    current = await realpath(candidate);
    if (!(current === root || inside(root, current)))
      throw new ScenarioBaselineError("The baseline file resolves outside the project.", 400);
  }
  return path.join(current, parts.at(-1)!);
}

function baselineFile(checkpoint: ScenarioCheckpoint): string {
  const file = checkpoint.file;
  const candidate = checkpoint.kind === "mismatched" && file.toLowerCase().endsWith(".new.png")
    ? `${file.slice(0, -".new.png".length)}.png`
    : file;
  return normalizeRelativeFile(candidate);
}

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

/**
 * Write one retained scenario checkpoint into the project's regression baseline
 * folder. The operation is person-initiated, refuses escapes and links, and
 * requires an explicit confirmation before replacing an existing file.
 */
export async function adoptScenarioBaseline(
  project: Pick<ProjectState, "id" | "workspacePath">,
  checkpoint: ScenarioCheckpoint,
  input: AdoptScenarioBaselineInput = {},
): Promise<ScenarioBaselineAdoption> {
  if (checkpoint.kind === "difference")
    throw new ScenarioBaselineError("A difference image is not a rendered frame and cannot become a baseline.", 409);
  if (!checkpoint.retained || !checkpoint.data)
    throw new ScenarioBaselineError("That checkpoint's image is no longer retained.", 410);
  const directory = normalizeDirectory(input.baselineDirectory);
  const relativeFile = baselineFile(checkpoint);
  const bytes = Buffer.from(checkpoint.data, "base64");
  if (bytes.length === 0 || bytes.length > MAX_FILE_BYTES || !bytes.subarray(0, 8).equals(PNG_SIGNATURE))
    throw new ScenarioBaselineError("That checkpoint's image is not a supported PNG within the baseline limit.", 409);
  const expectedSha256 = input.expectedSha256?.toLowerCase();
  if (expectedSha256 !== undefined && !/^[0-9a-f]{64}$/.test(expectedSha256))
    throw new ScenarioBaselineError("The expected baseline SHA-256 must be 64 lowercase or uppercase hexadecimal characters.", 400);

  const root = await realpath(project.workspacePath).catch(() => undefined);
  if (!root) throw new ScenarioBaselineError("The project folder does not exist.", 404);
  const realFolder = await prepareBaselineFolder(root, directory);
  const finalTarget = await prepareBaselineTarget(root, realFolder, relativeFile);

  let replaced: ScenarioBaselineAdoption["replaced"];
  try {
    const existing = await lstat(finalTarget);
    if (existing.isSymbolicLink() || !existing.isFile())
      throw new ScenarioBaselineError("The baseline path must be a regular file, not a link or folder.", 409);
    const existingBytes = await readFile(finalTarget);
    const existingSha256 = sha256(existingBytes);
    if (!input.confirmOverwrite)
      throw new ScenarioBaselineError(
        `A baseline already exists at ${directory}/${relativeFile} (SHA-256 ${existingSha256}, ${existing.size} bytes); confirm replacing it.`,
        409,
      );
    if (expectedSha256 === undefined)
      throw new ScenarioBaselineError(
        `A baseline already exists at ${directory}/${relativeFile} (SHA-256 ${existingSha256}, ${existing.size} bytes); confirmation must include that SHA-256.`,
        409,
      );
    if (expectedSha256 !== existingSha256)
      throw new ScenarioBaselineError(
        `The baseline at ${directory}/${relativeFile} changed after confirmation (now SHA-256 ${existingSha256}, ${existing.size} bytes); review and confirm the current file.`,
        409,
      );
    replaced = { sha256: existingSha256, bytes: existing.size };
  } catch (cause) {
    if (cause instanceof ScenarioBaselineError) throw cause;
    if ((cause as NodeJS.ErrnoException).code !== "ENOENT") throw cause;
  }

  const temporary = `${finalTarget}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, bytes, { flag: "wx" });
    await rename(temporary, finalTarget);
  } catch (cause) {
    await unlink(temporary).catch(() => undefined);
    throw cause;
  }
  const adoption: ScenarioBaselineAdoption = {
    checkpointId: checkpoint.id,
    runId: checkpoint.runId,
    scenario: checkpoint.scenario,
    checkpointName: checkpoint.name,
    baselinePath: `${directory}/${relativeFile}`,
    bytes: bytes.length,
    sha256: sha256(bytes),
    ...(replaced ? { replaced } : {}),
  };
  await recordScenarioBaselineHistory(root, adoption).catch((_error: unknown) => {
    // The baseline is already committed; a failed audit append must not misreport the write.
  });
  return adoption;
}

/** Read the current baseline file for a checkpoint without creating folders or writing anything. */
export async function readScenarioBaseline(
  project: Pick<ProjectState, "id" | "workspacePath">,
  checkpoint: ScenarioCheckpoint,
  input: Pick<AdoptScenarioBaselineInput, "baselineDirectory"> = {},
): Promise<ScenarioBaselinePreview> {
  if (checkpoint.kind === "difference")
    throw new ScenarioBaselineError("A difference image does not have a rendered baseline.", 409);
  const directory = normalizeDirectory(input.baselineDirectory);
  const relativeFile = baselineFile(checkpoint);
  const root = await realpath(project.workspacePath).catch(() => undefined);
  if (!root) throw new ScenarioBaselineError("The project folder does not exist.", 404);
  const realFolder = await prepareBaselineFolder(root, directory, false);
  const target = await prepareBaselineTarget(root, realFolder, relativeFile, false);
  let info;
  try {
    info = await lstat(target);
  } catch (cause) {
    if ((cause as NodeJS.ErrnoException).code === "ENOENT")
      throw new ScenarioBaselineError("No baseline exists at that folder and file.", 404);
    throw cause;
  }
  if (info.isSymbolicLink() || !info.isFile())
    throw new ScenarioBaselineError("The baseline path must be a regular file, not a link or folder.", 409);
  const bytes = await readFile(target);
  if (bytes.length === 0 || bytes.length > MAX_FILE_BYTES || !bytes.subarray(0, 8).equals(PNG_SIGNATURE))
    throw new ScenarioBaselineError("The existing baseline is not a supported PNG within the baseline limit.", 409);
  return {
    baselinePath: `${directory}/${relativeFile}`,
    bytes: bytes.length,
    sha256: sha256(bytes),
    data: bytes.toString("base64"),
  };
}

/** Read the project-local baseline acceptance audit, newest first. Missing or malformed history is empty. */
export async function readScenarioBaselineHistory(
  project: Pick<ProjectState, "id" | "workspacePath">,
): Promise<readonly ScenarioBaselineHistoryEntry[]> {
  const root = await realpath(project.workspacePath).catch(() => undefined);
  if (!root) return [];
  const directory = await historyDirectory(root, false);
  if (!directory) return [];
  const file = path.join(directory, "scenario-baseline-history.json");
  try {
    const info = await lstat(file);
    if (info.isSymbolicLink() || !info.isFile()) return [];
    const parsed: unknown = JSON.parse(await readFile(file, "utf8"));
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isHistoryEntry).slice(0, HISTORY_LIMIT);
  } catch (cause) {
    const code = (cause as NodeJS.ErrnoException).code;
    if (code === "ENOENT" || cause instanceof SyntaxError) return [];
    throw cause;
  }
}

async function recordScenarioBaselineHistory(
  root: string,
  adoption: ScenarioBaselineAdoption,
): Promise<void> {
  const directory = await historyDirectory(root, true);
  if (!directory) throw new Error("The baseline history folder is outside the project.");
  const file = path.join(directory, "scenario-baseline-history.json");
  let entries: ScenarioBaselineHistoryEntry[] = [];
  try {
    const info = await lstat(file);
    if (info.isSymbolicLink() || !info.isFile()) throw new Error("The baseline history path is not a regular file.");
    const parsed: unknown = JSON.parse(await readFile(file, "utf8"));
    if (Array.isArray(parsed)) entries = parsed.filter(isHistoryEntry);
  } catch (cause) {
    const code = (cause as NodeJS.ErrnoException).code;
    if (code !== "ENOENT" && !(cause instanceof SyntaxError)) throw cause;
  }
  entries.unshift({ ...adoption, at: new Date().toISOString() });
  const temporary = `${file}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, `${JSON.stringify(entries.slice(0, HISTORY_LIMIT), null, 2)}\n`, { flag: "wx" });
    await rename(temporary, file);
  } catch (cause) {
    await unlink(temporary).catch(() => undefined);
    throw cause;
  }
}

async function historyDirectory(root: string, create: boolean): Promise<string | undefined> {
  const directory = path.join(root, ".ohmygame");
  if (create) await mkdir(directory, { recursive: true });
  const real = await realpath(directory).catch(() => undefined);
  if (!real) return undefined;
  const relative = path.relative(root, real);
  return relative.startsWith("..") || path.isAbsolute(relative) ? undefined : real;
}

function isHistoryEntry(value: unknown): value is ScenarioBaselineHistoryEntry {
  if (typeof value !== "object" || value === null) return false;
  const entry = value as Record<string, unknown>;
  return typeof entry.checkpointId === "string" && typeof entry.runId === "string"
    && typeof entry.scenario === "string" && typeof entry.checkpointName === "string"
    && typeof entry.baselinePath === "string" && typeof entry.sha256 === "string"
    && typeof entry.bytes === "number" && typeof entry.at === "string";
}