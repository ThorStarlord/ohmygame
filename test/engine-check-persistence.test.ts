import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { PluginServices } from "../src/daemon/plugin-services.js";
import { projectFolderKey } from "../src/daemon/project-plugins.js";
import { ProjectManager } from "../src/daemon/projects.js";
import { saveEngineChecks } from "../src/daemon/engine-check-store.js";
import type { EngineCheck } from "../src/shared/engine-observations.js";

const directories: string[] = [];

async function temporaryDirectory(): Promise<string> {
  const directory = await mkdtemp(path.join(tmpdir(), "omg-engine-restart-"));
  directories.push(directory);
  return directory;
}

afterEach(async () => {
  await Promise.all(directories.splice(0).map((directory) => rm(directory, { recursive: true, force: true })));
});

const check: EngineCheck = {
  id: "check-before-restart",
  plugin: "thorstarlord/renpy",
  version: "1.0.0",
  operation: "lint",
  startedAt: 1_000,
  status: "failed",
  sourceFreshness: "unknown",
  diagnostics: [{ severity: "error", message: "unexpected indent", path: "game/script.rpy", line: 12 }],
  diagnosticsComplete: true,
};

describe("Engine-check history across a daemon restart", () => {
  it("reloads a persisted check in a fresh PluginServices instance", async () => {
    const pluginDirectory = await temporaryDirectory();
    const projectData = await temporaryDirectory();
    const projects = new ProjectManager(projectData);
    await projects.load();
    const project = await projects.create("Restart evidence");
    const key = await projectFolderKey(project.workspacePath);
    await saveEngineChecks(pluginDirectory, new Map([[key, [check]]]));

    const services = new PluginServices({ directory: pluginDirectory });
    await services.ready();
    const observations = await services.engineObservations(project);

    expect(observations.historyRetention).toBe("durable");
    expect(observations.checks).toMatchObject([{ id: "check-before-restart", status: "failed", diagnostics: [{ message: "unexpected indent" }] }]);
  });
});
