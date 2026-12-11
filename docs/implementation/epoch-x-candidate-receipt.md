# Epoch X — Qualification Candidate Receipt

**Status:** prepared local candidate; no human qualification run. This is not a
release candidate approval.

## Identity

| Field | Value |
| --- | --- |
| Foundation (Epoch IX verified) | `565879fcf46f0e855d28d6869c82041c2f5da7fe` |
| Qualification candidate | `403e842c01c0bcfca57c95500ad4232e0293d131` |
| Verified runtime/tests | `403e842c01c0bcfca57c95500ad4232e0293d131` |
| Engine | Godot 4.7.2 stable, Windows x86_64 |
| Verification | `VERIFY_OK`, `WORKTREE_DIRTY=false`, 98 registered invocations, 0 failed markers |
| Receipt | [epoch-x-verify/receipt.txt](../assets/epoch-x-verify/receipt.txt) |
| Owner save | untouched |

## Local launch

- Double-click `Start-Atlas-Qualification.cmd`, or run
  `scripts/start-atlas-qualification.ps1 -Mode exploratory`.
- Participant profile root is isolated under
  `user://qualification/<session-id>/profiles`.
- The launcher requires a clean checkout and an exact-head receipt; otherwise it
  runs the full verifier before launch.
- The participant does not operate Git, Godot or development tools.

## Existing qualification authority retained

- FP-001 / Package 8 receipt: `docs/qualification/first-playable-001.md`.
- Four-Job matrix launcher: `scripts/run-qualification.ps1`.
- Observation capture: `scripts/record-qualification-observation.ps1`.
- Machine summary: `scripts/summarize-qualification.ps1`.
- Evidence validation: `scripts/validate-qualification.ps1` (now rejects empty
  telemetry/observations).
- Reconciliation preparation: `scripts/prepare-qualification-reconciliation.ps1`.
- Telemetry: `TelemetryRecorder` via `ATLAS_QUALIFICATION_*` environment.
- Windows export script exists (`scripts/export-first-journey.ps1`) but the matching
  Godot 4.7.2 export templates are absent on this machine; no exported binary/zip was
  produced or published. The local launcher is the current playable distribution.

## Instrument rehearsal

Clearly labeled automated rehearsal; no human answers supplied.

- `-PrepareOnly` created a session manifest and isolated profile path; validation
  correctly returned `QUALIFICATION_EVIDENCE_INCOMPLETE` (exit 2).
- A windowed title launch used the isolated participant profile; the participant
  profile file was created and the owner save mtime was unchanged.
- A normal scene-exit rehearsal selected Counterguard through
  `QualificationBootstrap`, created `telemetry_counterguard.jsonl`, and contained
  `run_started` and `run_ended`.
  `EPOCH_X_QUALIFICATION_REHEARSAL_OK scenario=counterguard telemetry=created
  profile=isolated`.
- A disclosed checkpoint rehearsal copied an existing disposable Tideweave profile
  into the session root and emitted
  `PREPARED_CHECKPOINT=epochx.checkpoint.tideweave (disclosed, not naturally acquired
  by this participant)`. The session remained `human_evidence=NOT_COLLECTED`.
- Validation of prepare-only/checkpoint sessions correctly returned
  `QUALIFICATION_EVIDENCE_INCOMPLETE` and `-Strict` exited 2.
- The launcher accepted the exact verified runtime receipt for a later docs-only
  head rather than silently rerunning or treating docs as runtime.
- Telemetry and validation are plumbing evidence only. No human observations and no
  product-hypothesis support are claimed.

## Export status

`scripts/export-first-journey.ps1` and `export_presets.cfg` exist, but the matching
Godot 4.7.2 Windows export templates are absent on this machine. No exported EXE/zip
was produced, published or deployed. The local source launcher is the prepared
playable distribution for qualification.

## Human evidence

**Not collected.** No participant was available in this increment. No observation
field was populated with synthetic answers.

## Release boundary

Not release-ready, not release-authorized, not published. Epoch X remains in
preparation until real human evidence is obtained and reconciled.
