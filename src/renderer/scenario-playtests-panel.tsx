import { useCallback, useEffect, useState } from "react";
import type {
  ScenarioBaselineAdoption,
  ScenarioBaselineHistoryEntry,
  ScenarioBaselinePreview,
  ScenarioBaselineRestore,
  ScenarioCheckpoint,
  ScenarioCheckpointKind,
  ScenarioCheckpointSummary,
  ScenarioDiscovery,
  ScenarioRunMode,
  ScenarioRunStatus,
  ScenarioRunSummary,
} from "../shared/engine-observations.js";
import { request } from "./api.js";
import { t } from "./i18n.js";
import { Button } from "./ui/index.js";

function runStatus(status: ScenarioRunStatus): string {
  return ({
    passed: t("engineObservations.scenarioStatusPassed"),
    failed: t("engineObservations.scenarioStatusFailed"),
    skipped: t("engineObservations.scenarioStatusSkipped"),
    "timed-out": t("engineObservations.scenarioStatusTimedOut"),
    cancelled: t("engineObservations.scenarioStatusCancelled"),
    "not-found": t("engineObservations.scenarioStatusNotFound"),
    "invocation-error": t("engineObservations.scenarioStatusInvocationError"),
    unknown: t("engineObservations.scenarioStatusUnknown"),
  })[status];
}

function modeLabel(mode: ScenarioRunMode): string {
  return mode === "regression"
    ? t("engineObservations.scenarioModeRegression")
    : t("engineObservations.scenarioModeExploratory");
}

function kindLabel(kind: ScenarioCheckpointKind): string {
  return ({
    exploratory: t("engineObservations.scenarioKindExploratory"),
    mismatched: t("engineObservations.scenarioKindMismatched"),
    "no-baseline": t("engineObservations.scenarioKindNoBaseline"),
    difference: t("engineObservations.scenarioKindDifference"),
  })[kind];
}

function severityLabel(value: "error" | "warning" | "info" | "unknown"): string {
  return ({
    error: t("engineObservations.severityError"),
    warning: t("engineObservations.severityWarning"),
    info: t("engineObservations.severityInfo"),
    unknown: t("engineObservations.severityUnknown"),
  })[value];
}

function rememberImage(current: Record<string, string>, id: string, data: string): Record<string, string> {
  const next = { ...current, [id]: data };
  const keys = Object.keys(next);
  for (const key of keys.slice(0, Math.max(0, keys.length - 6))) delete next[key];
  return next;
}

/**
 * Engine-native scenario playtesting inside Problems & engine status. Runs are
 * explicit; a discovery or run starts the engine in the plugin's disposable
 * mirror. Checkpoint images are distinct from desktop captures.
 */
export function ScenarioPlaytestsPanel({ projectId, runs, onChanged, onAskAgent }: {
  projectId: string;
  runs: readonly ScenarioRunSummary[];
  onChanged: () => void;
  onAskAgent?: (text: string) => void;
}) {
  const [discovery, setDiscovery] = useState<ScenarioDiscovery>();
  const [discovering, setDiscovering] = useState(false);
  const [discoverError, setDiscoverError] = useState<string>();
  const [scenario, setScenario] = useState("");
  const [mode, setMode] = useState<ScenarioRunMode>("exploratory");
  const [baselineDirectory, setBaselineDirectory] = useState("tests/screenshots");
  const [baselineNote, setBaselineNote] = useState("");
  const [running, setRunning] = useState(false);
  const [runError, setRunError] = useState<string>();
  const [images, setImages] = useState<Record<string, string>>({});
  const [viewing, setViewing] = useState<string>();
  const [imageError, setImageError] = useState<string>();
  const [adopting, setAdopting] = useState<string>();
  const [baselineConflict, setBaselineConflict] = useState<{ checkpointId: string; directory: string; sha256: string }>();
  const [baselinePreview, setBaselinePreview] = useState<{ checkpointId: string; data: string; sha256?: string; baselinePath?: string; note?: string }>();
  const [comparingBaseline, setComparingBaseline] = useState<string>();
  const [baselineHistory, setBaselineHistory] = useState<ScenarioBaselineHistoryEntry[]>([]);
  const [restoringBaseline, setRestoringBaseline] = useState<string>();
  const [baselineNotice, setBaselineNotice] = useState<string>();
  const [baselineError, setBaselineError] = useState<string>();
  const [beforeId, setBeforeId] = useState<string>();
  const [afterId, setAfterId] = useState<string>();

  const refreshBaselineHistory = useCallback(async () => {
    try {
      const result = await request<{ entries: ScenarioBaselineHistoryEntry[] }>(
        `/projects/${encodeURIComponent(projectId)}/scenario-baselines/history`,
      );
      setBaselineHistory(result.entries);
    } catch {
      // A project without baseline history is ordinary; the empty state explains it.
    }
  }, [projectId]);

  useEffect(() => { void refreshBaselineHistory(); }, [refreshBaselineHistory]);

  async function restoreBaseline(entry: ScenarioBaselineHistoryEntry) {
    if (restoringBaseline) return;
    setRestoringBaseline(entry.id);
    setBaselineError(undefined);
    setBaselineNotice(undefined);
    try {
      const restored = await request<ScenarioBaselineRestore>(
        `/projects/${encodeURIComponent(projectId)}/scenario-baselines/history/${encodeURIComponent(entry.id)}/restore`,
        { method: "POST" },
      );
      setBaselineNotice(t(restored.historyRecorded === false ? "engineObservations.scenarioBaselineRestoredNoAudit" : "engineObservations.scenarioBaselineRestored", { path: restored.baselinePath }));
      setBaselinePreview(undefined);
      onChanged();
      void refreshBaselineHistory();
    } catch (cause) {
      setBaselineError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setRestoringBaseline(undefined);
    }
  }

  async function compareWithBaseline(checkpoint: ScenarioCheckpointSummary) {
    if (comparingBaseline) return;
    setComparingBaseline(checkpoint.id);
    setBaselineError(undefined);
    try {
      const query = baselineDirectory.trim() ? `?baselineDirectory=${encodeURIComponent(baselineDirectory.trim())}` : "";
      const preview = await request<ScenarioBaselinePreview>(
        `/projects/${encodeURIComponent(projectId)}/scenario-checkpoints/${encodeURIComponent(checkpoint.id)}/baseline${query}`,
      );
      setBaselinePreview({ checkpointId: checkpoint.id, data: preview.data, sha256: preview.sha256, baselinePath: preview.baselinePath, note: preview.note });
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : String(cause);
      setBaselineError(/404|not found/i.test(message) ? t("engineObservations.scenarioBaselineNone") : message);
      setBaselinePreview(undefined);
    } finally {
      setComparingBaseline(undefined);
    }
  }

  const retained = runs.flatMap((run) => run.checkpoints
    .filter((checkpoint) => checkpoint.retained)
    .map((checkpoint) => ({ run, checkpoint })));
  const retainedKey = retained.map(({ checkpoint }) => checkpoint.id).join("|");
  const latestHistoryId = baselineHistory[0]?.id;
  const newestRunId = runs[0]?.id;

  useEffect(() => {
    if (!retained.length) return;
    const newest = retained[0]!;
    setAfterId(newest.checkpoint.id);
    const match = retained.find((item) => item.run.id !== newest.run.id
      && item.checkpoint.scenario === newest.checkpoint.scenario
      && item.checkpoint.name === newest.checkpoint.name
      && item.checkpoint.mode === newest.checkpoint.mode);
    setBeforeId(match?.checkpoint.id);
  }, [retainedKey, newestRunId]);

  const before = retained.find((item) => item.checkpoint.id === beforeId);
  const after = retained.find((item) => item.checkpoint.id === afterId);
  const reasons: string[] = [];
  if (before && after) {
    if (before.checkpoint.scenario !== after.checkpoint.scenario) reasons.push(t("engineObservations.scenarioReasonScenario"));
    if (before.checkpoint.name !== after.checkpoint.name) reasons.push(t("engineObservations.scenarioReasonName"));
    if (before.checkpoint.mode !== after.checkpoint.mode) reasons.push(t("engineObservations.scenarioReasonMode"));
    if (before.checkpoint.kind === "difference" || after.checkpoint.kind === "difference") reasons.push(t("engineObservations.scenarioReasonKind"));
    if (before.checkpoint.width !== after.checkpoint.width || before.checkpoint.height !== after.checkpoint.height)
      reasons.push(t("engineObservations.scenarioReasonSize"));
  }
  const comparable = Boolean(before && after) && reasons.length === 0;

  async function discoverScenarios() {
    if (discovering) return;
    setDiscovering(true);
    setDiscoverError(undefined);
    try {
      const result = await request<ScenarioDiscovery>(`/projects/${encodeURIComponent(projectId)}/scenarios/discover`, { method: "POST" });
      setDiscovery(result);
      if (result.scenarios.length)
        setScenario((current) => result.scenarios.some((item) => item.name === current)
          ? current
          : result.scenarios.find((item) => item.default)?.name ?? result.scenarios[0]!.name);
    } catch (cause) {
      setDiscoverError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setDiscovering(false);
    }
  }

  async function runScenario() {
    if (running || discovering || !scenario) return;
    setRunning(true);
    setRunError(undefined);
    try {
      await request(`/projects/${encodeURIComponent(projectId)}/scenario-runs`, {
        method: "POST",
        body: JSON.stringify({
          scenario,
          mode,
          ...(mode === "regression" && baselineDirectory.trim() ? { baselineDirectory: baselineDirectory.trim() } : {}),
        }),
      });
      onChanged();
    } catch (cause) {
      setRunError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setRunning(false);
    }
  }

  async function viewCheckpoint(checkpointId: string) {
    if (viewing) return;
    setViewing(checkpointId);
    setImageError(undefined);
    try {
      const image = await request<ScenarioCheckpoint>(`/projects/${encodeURIComponent(projectId)}/scenario-checkpoints/${encodeURIComponent(checkpointId)}`);
      setImages((current) => rememberImage(current, checkpointId, image.data));
    } catch (cause) {
      setImageError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setViewing(undefined);
    }
  }

  async function adoptBaseline(checkpoint: ScenarioCheckpointSummary, confirmOverwrite = false, directory = baselineDirectory, expectedSha256?: string) {
    if (adopting) return;
    setAdopting(checkpoint.id);
    setBaselineError(undefined);
    setBaselineNotice(undefined);
    try {
      const adopted = await request<ScenarioBaselineAdoption>(
        `/projects/${encodeURIComponent(projectId)}/scenario-checkpoints/${encodeURIComponent(checkpoint.id)}/baseline`,
        {
          method: "POST",
          body: JSON.stringify({
            ...(directory.trim() ? { baselineDirectory: directory.trim() } : {}),
            ...(confirmOverwrite ? { confirmOverwrite: true } : {}),
            ...(confirmOverwrite && expectedSha256 ? { expectedSha256 } : {}),
            ...(baselineNote.trim() ? { note: baselineNote.trim() } : {}),
          }),
        },
      );
      setBaselineConflict(undefined);
      setBaselinePreview(undefined);
      setBaselineNote("");
      setBaselineNotice(t(adopted.historyRecorded === false ? "engineObservations.scenarioBaselineSavedNoAudit" : "engineObservations.scenarioBaselineSaved", { path: adopted.baselinePath }));
      onChanged();
      void refreshBaselineHistory();
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : String(cause);
      setBaselineError(message);
      const hash = message.match(/SHA-256 ([0-9a-f]{64})/i)?.[1];
      const conflict = message.toLowerCase().includes("confirm replacing") && hash
        ? { checkpointId: checkpoint.id, directory, sha256: hash }
        : undefined;
      setBaselineConflict(conflict);
      setBaselinePreview(undefined);
      if (conflict) {
        try {
          const query = directory.trim() ? `?baselineDirectory=${encodeURIComponent(directory.trim())}` : "";
          const preview = await request<ScenarioBaselinePreview>(
            `/projects/${encodeURIComponent(projectId)}/scenario-checkpoints/${encodeURIComponent(checkpoint.id)}/baseline${query}`,
          );
          setBaselinePreview({ checkpointId: checkpoint.id, data: preview.data, sha256: preview.sha256, baselinePath: preview.baselinePath, note: preview.note });
        } catch {
          // The conflict remains actionable without a preview.
        }
      }
    } finally {
      setAdopting(undefined);
    }
  }

  return <section data-scenario-playtests="">
    <p><strong>{t("engineObservations.scenarios")}</strong></p>
    <p>{t("engineObservations.scenarioDiscoverHint")}</p>
    <Button size="sm" disabled={discovering} onClick={() => void discoverScenarios()}>
      {discovering ? t("engineObservations.scenarioDiscovering") : t("engineObservations.scenarioDiscover")}
    </Button>
    {discoverError ? <p role="alert">{discoverError}</p> : null}
    {discovery ? <>
      {discovery.status !== "passed" ? <p role="alert">{discovery.failure ?? t("engineObservations.scenarioDiscoveryFailed")}</p> : null}
      {discovery.scenarios.length ? <>
        <label>{t("engineObservations.scenario")}
          <select value={scenario} onChange={(event) => setScenario(event.target.value)}>
            {discovery.scenarios.map((item) => <option key={item.name} value={item.name}>
              {item.name} · {item.kind}{item.file ? ` · ${item.file}${item.line ? `:${item.line}` : ""}` : ""}{item.parameterized ? ` · ${t("engineObservations.scenarioParameterized")}` : ""}
            </option>)}
          </select>
        </label>
        <label>{t("engineObservations.scenarioMode")}
          <select value={mode} onChange={(event) => setMode(event.target.value === "regression" ? "regression" : "exploratory")}>
            <option value="exploratory">{t("engineObservations.scenarioModeExploratory")}</option>
            <option value="regression">{t("engineObservations.scenarioModeRegression")}</option>
          </select>
        </label>
        <Button size="sm" disabled={running || !scenario} onClick={() => void runScenario()}>
          {running ? t("engineObservations.scenarioRunning") : t("engineObservations.scenarioRun")}
        </Button>
        <p>{t("engineObservations.scenarioModeHint")}</p>
      </> : <p>{discovery.truncated ? t("engineObservations.scenarioTruncated") : t("engineObservations.scenarioNone")}</p>}
      {discovery.errors.length ? <details><summary>{t("engineObservations.scenarioEngineOutput")}</summary><pre>{discovery.errors.join("\n")}</pre></details> : null}
    </> : null}
    {runError ? <p role="alert">{runError}</p> : null}
    {imageError ? <p role="alert">{imageError}</p> : null}
    {baselineError ? <p role="alert">{baselineError}</p> : null}
    {baselineNotice ? <p role="status">{baselineNotice}</p> : null}

    <label>{t("engineObservations.scenarioBaselineDirectory")}
      <input value={baselineDirectory} maxLength={300} onChange={(event) => { setBaselineDirectory(event.target.value); setBaselineConflict(undefined); setBaselinePreview(undefined); }} />
      <small>{t("engineObservations.scenarioBaselineHint")}</small>
    </label>
    <label>{t("engineObservations.scenarioBaselineNote")}
      <input value={baselineNote} maxLength={500} placeholder={t("engineObservations.scenarioBaselineNoteHint")} onChange={(event) => setBaselineNote(event.target.value)} />
    </label>

    <p><strong>{t("engineObservations.scenarioBaselineHistory")}</strong></p>
    {baselineHistory.length
      ? <ul data-baseline-history="">{baselineHistory.slice(0, 5).map((entry) => <li key={`${entry.runId}:${entry.at}`}>
          <code>{entry.baselinePath}</code> · {entry.scenario} / {entry.checkpointName} · {entry.bytes} B · <code>{entry.sha256.slice(0, 12)}</code> · {entry.at}
          {entry.note ? <small> — {entry.note}</small> : null}
          {entry.previous && entry.id === latestHistoryId ? <Button size="sm" variant="ghost" disabled={restoringBaseline === entry.id} onClick={() => void restoreBaseline(entry)}>
            {restoringBaseline === entry.id ? t("engineObservations.scenarioBaselineRestoring") : t("engineObservations.scenarioBaselineRestore")}
          </Button> : null}
        </li>)}</ul>
      : <p>{t("engineObservations.scenarioBaselineHistoryEmpty")}</p>}
    {baselineHistory.length > 5 ? <small>{t("engineObservations.scenarioBaselineHistoryCount", { shown: 5, total: baselineHistory.length })}</small> : null}

    <p><strong>{t("engineObservations.scenarioRuns")}</strong></p>
    {runs.length ? runs.map((run) => <details key={run.id} open={runs[0]?.id === run.id}>
      <summary>{run.scenario} · {modeLabel(run.mode)} · {runStatus(run.status)} · {new Date(run.startedAt).toLocaleTimeString()}</summary>
      <p>{t("engineObservations.scenarioRunProvenance", { run: run.engineRunId.slice(0, 8), version: run.pluginVersion })}</p>
      {run.executedSelection ? <p>{t("engineObservations.scenarioExecuted", { selection: run.executedSelection })}</p> : null}
      {run.baselineFiles !== undefined ? <p>{t("engineObservations.scenarioBaselines", { count: run.baselineFiles })}</p> : null}
      {run.baselineDirectory ? <p>{t("engineObservations.scenarioBaselineFolder", { folder: run.baselineDirectory })}</p> : null}
      {run.failure ? <pre>{run.failure}</pre> : null}
      {run.checkpointLimitReached ? <p>{t("engineObservations.scenarioLimitReached")}</p> : null}
      {run.checkpointWarnings.map((warning, index) => <p key={index}>{warning}</p>)}
      {run.diagnostics.map((item, index) => <div key={`diagnostic-${index}`}>
        <p>{severityLabel(item.severity)}{item.path ? ` · ${item.path}${item.line != null ? `:${item.line}` : ""}` : ""}</p>
        <pre>{item.message}</pre>
      </div>)}
      {run.outputExcerpt ? <details>
        <summary>{t("engineObservations.scenarioEngineOutput")}</summary>
        <pre>{run.outputExcerpt}</pre>
        {run.outputOmitted ? <p>{t("engineObservations.scenarioOutputOmitted")}</p> : null}
      </details> : null}
      {run.checkpoints.length ? run.checkpoints.map((checkpoint) => <div key={checkpoint.id}>
        <p>{checkpoint.order + 1}. {checkpoint.name} · {kindLabel(checkpoint.kind)} · {checkpoint.width}×{checkpoint.height}</p>
        {checkpoint.retained
          ? <><Button size="sm" variant="ghost" disabled={viewing === checkpoint.id} onClick={() => void viewCheckpoint(checkpoint.id)}>
              {viewing === checkpoint.id ? t("engineObservations.scenarioViewing") : t("engineObservations.scenarioViewCheckpoint")}
            </Button>
            {checkpoint.kind !== "difference" ? <Button size="sm" variant="ghost" disabled={comparingBaseline === checkpoint.id} onClick={() => void compareWithBaseline(checkpoint)}>
              {comparingBaseline === checkpoint.id ? t("engineObservations.scenarioBaselineComparing") : t("engineObservations.scenarioBaselineCompare")}
            </Button> : null}            {checkpoint.kind !== "difference" ? <Button size="sm" variant="ghost" disabled={adopting === checkpoint.id} onClick={() => void adoptBaseline(checkpoint)}>
              {adopting === checkpoint.id ? t("engineObservations.scenarioBaselineSaving") : t("engineObservations.scenarioBaselineUse")}
            </Button> : null}
            {baselineConflict?.checkpointId === checkpoint.id && checkpoint.kind !== "difference" ? <Button size="sm" onClick={() => void adoptBaseline(checkpoint, true, baselineConflict.directory, baselineConflict.sha256)}>
              {t("engineObservations.scenarioBaselineReplace")}
            </Button> : null}
          </>
          : <small>{t("engineObservations.scenarioEvicted")}</small>}
        {checkpoint.retained && images[checkpoint.id] ? <figure>
          <img src={`data:image/png;base64,${images[checkpoint.id]}`} alt={t("engineObservations.scenarioCheckpointAlt", { name: checkpoint.name })} style={{ maxWidth: "100%", height: "auto" }} />
          <figcaption>{checkpoint.scenario} · {checkpoint.name} · {modeLabel(checkpoint.mode)}</figcaption>
        </figure> : null}
        {baselinePreview?.checkpointId === checkpoint.id ? <figure data-baseline-preview="">
          <figcaption>{t("engineObservations.scenarioBaselineCurrent")}</figcaption>
          {baselinePreview.note ? <small>{t("engineObservations.scenarioBaselineAcceptedIntent")}: {baselinePreview.note}</small> : null}
          <img src={`data:image/png;base64,${baselinePreview.data}`} alt={t("engineObservations.scenarioBaselineCurrent")} style={{ maxWidth: "100%", height: "auto" }} />
        </figure> : null}
      </div>) : <p>{t("engineObservations.scenarioNoCheckpoints")}</p>}
      {onAskAgent ? <Button size="sm" variant="ghost" onClick={() => onAskAgent(`Inspect the retained scenario run with engine_observations runId ${run.id} for this project. Retrieve its retained checkpoints with engine_scenario_checkpoint by exact checkpointId, and use engine_scenario_compare for corresponding checkpoints. Distinguish observed differences, your interpretation, possible causes, and remaining uncertainty. Do not claim improvement from an image difference or a passing assertion alone.`)}>{t("engineObservations.scenarioInspect")}</Button> : null}
    </details>) : <p>{t("engineObservations.scenarioNoRuns")}</p>}

    <p><strong>{t("engineObservations.scenarioCompare")}</strong></p>
    {retained.length >= 2 ? <>
      {!before ? <p>{t("engineObservations.scenarioNeedMatchingRun")}</p> : null}
      <div className="capture-compare-pickers">
        <label>{t("engineObservations.scenarioBefore")}
          <select value={beforeId ?? ""} onChange={(event) => {
            const id = event.target.value;
            if (!id) { setBeforeId(undefined); return; }
            setBeforeId(id);
            void viewCheckpoint(id);
          }}>
            {!beforeId ? <option value="">{t("engineObservations.scenarioChooseCheckpoint")}</option> : null}
            {retained.map(({ run, checkpoint }) => <option key={checkpoint.id} value={checkpoint.id}>
              {run.scenario} · {checkpoint.name} · {new Date(run.startedAt).toLocaleTimeString()}
            </option>)}
          </select>
        </label>
        <label>{t("engineObservations.scenarioAfter")}
          <select value={afterId ?? ""} onChange={(event) => { setAfterId(event.target.value); void viewCheckpoint(event.target.value); }}>
            {retained.map(({ run, checkpoint }) => <option key={checkpoint.id} value={checkpoint.id}>
              {run.scenario} · {checkpoint.name} · {new Date(run.startedAt).toLocaleTimeString()}
            </option>)}
          </select>
        </label>
      </div>
      {before && after ? <p>{comparable ? t("engineObservations.scenarioComparable") : t("engineObservations.scenarioNotComparable", { reason: reasons.join("; ") })}</p> : null}
      <div className="capture-compare-images">
        {[before, after].map((item, index) => item ? <figure key={`${index}:${item.checkpoint.id}`}>
          <figcaption>{index === 0 ? t("engineObservations.scenarioBefore") : t("engineObservations.scenarioAfter")} · {item.checkpoint.name}</figcaption>
          {images[item.checkpoint.id]
            ? <img src={`data:image/png;base64,${images[item.checkpoint.id]}`} alt={t("engineObservations.scenarioCheckpointAlt", { name: item.checkpoint.name })} style={{ maxWidth: "100%", height: "auto" }} />
            : <Button size="sm" variant="ghost" disabled={viewing === item.checkpoint.id} onClick={() => void viewCheckpoint(item.checkpoint.id)}>
                {viewing === item.checkpoint.id ? t("engineObservations.scenarioViewing") : t("engineObservations.scenarioViewCheckpoint")}
              </Button>}
          <small>{item.run.scenario} · {modeLabel(item.checkpoint.mode)} · {kindLabel(item.checkpoint.kind)} · {item.checkpoint.width}×{item.checkpoint.height} · {new Date(item.run.startedAt).toLocaleTimeString()}</small>
        </figure> : null)}
      </div>
      <p>{t("engineObservations.scenarioHint")}</p>
    </> : <p>{t("engineObservations.scenarioNeedTwo")}</p>}
  </section>;
}
