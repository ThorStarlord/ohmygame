# Epoch X — Qualification Readiness Recovery

**Status:** preparation complete; no human evidence. This is a readiness report, not
a qualification result. Automated rehearsal establishes plumbing only. Verified
runtime/tests head: `403e842c01c0bcfca57c95500ad4232e0293d131` (98 registered
invocations, zero failed markers, `VERIFY_OK`).

## 1 — Recovered qualification authority

| Capability | Current state |
| --- | --- |
| FP-001 / Package 8 receipt | present, historical; `docs/qualification/first-playable-001.md` |
| Four-Job launcher | `scripts/run-qualification.ps1`; executable, requires pinned Godot; now profile-isolated |
| Telemetry | `PrototypeTelemetryRecorder` with `ATLAS_QUALIFICATION_*`; writes `telemetry_<scenario>.jsonl` on normal scene exit |
| Observation capture | `scripts/record-qualification-observation.ps1`; human-interactive; four FP-001 scenarios |
| Machine summary | `scripts/summarize-qualification.ps1`; executable |
| Evidence validation | `scripts/validate-qualification.ps1`; hardened to reject empty telemetry/observations |
| Reconciliation input | `scripts/prepare-qualification-reconciliation.ps1`; executable |
| Windows export | `scripts/export-first-journey.ps1` / `export_presets.cfg`; executable in principle, but matching Godot 4.7.2 export templates are absent |
| Local launch | `Start-Atlas-Qualification.cmd` / `scripts/start-atlas-qualification.ps1`; executable and participant-friendly |
| Epoch X plan | adopted; `docs/qualification/epoch-x-field-release-qualification-plan.md` |

## 2 — Defects corrected in preparation

1. **Owner-save exposure.** Windowed qualification previously used the live
   `user://profiles` root. `ProgressionService` now detects
   `ATLAS_QUALIFICATION_SESSION_ID` and scopes the participant profile under
   `user://qualification/<session>/profiles`; optional
   `ATLAS_QUALIFICATION_PROFILE_ID` supports disclosed checkpoints. Regression:
   `EPOCH_X_PROFILE_ISOLATION_OK owner_mtime_unchanged=true`.
2. **Empty evidence could pass validation.** Validation now requires non-empty
   telemetry and at least one meaningful human answer in each observation JSON;
   otherwise `ready_for_reconciliation=false` and `-Strict` exits 2.
3. **Convenience gap.** A local participant launcher now creates the session,
   checks the candidate identity/receipt, isolates the profile, prints the evidence
   path and launches the actual game. Participants do not operate Git/Godot.
4. **Existing qualification launcher isolation.** `run-qualification.ps1` sets the
   session id before launching, so the same isolation applies to the four-Job matrix.

## 3 — Automated readiness rehearsal

Clearly labeled as rehearsal; no human answers were supplied.

- `-PrepareOnly` created a session manifest and isolated profile root; validation
  correctly reported `QUALIFICATION_EVIDENCE_INCOMPLETE` (exit 2).
- Windowed title launch used the isolated participant profile; the owner profile
  mtime was unchanged; the participant profile file was created.
- Headless scenario rehearsal selected Counterguard through
  `QualificationBootstrap`, created `telemetry_counterguard.jsonl`, and contained
  both `run_started` and `run_ended` after normal scene exit.
  `EPOCH_X_QUALIFICATION_REHEARSAL_OK scenario=counterguard telemetry=created
  profile=isolated`.
- A disclosed checkpoint rehearsal copied a disposable Tideweave profile into an
  isolated session and labeled it `PREPARED_CHECKPOINT=... (disclosed)`; no History
  was treated as the participant's own.
- The launcher accepts the exact verified runtime receipt when the current head is
  docs-only, instead of pretending docs are a new runtime or forcing an unnecessary
  rerun.
- All retained construction checks remain green at the verified runtime head.

## 4 — Not established by rehearsal

- Human readability, confusion, enjoyment, trust, attachment or responsibility
  interpretation.
- Product-hypothesis support for tactical combat, Job responsibility, companion
  trust, geographic mastery, dual-speed play, Living Restoration, biographical
  continuity, regional civilizational identity, veteran development or Guardian
  heroic fulfillment.
- Balance, accessibility, aesthetic quality or release readiness.
- A full four-Job human matrix or any Tideweave/Warning human session.
- An exported Windows binary; export templates are absent, so no package was built
  or published.

## 5 — Remaining readiness concerns

- **Chronos guidance:** HUD now says `B Chronos (mastered Sagas only)`; actual
  authored reactivations remain three while archived Saga histories are four. Human
  sessions must test whether the distinction is understandable.
- **Incomplete Tideweave Saga:** the invitation reports remembered responsibilities
  and offers `L — Continue the crossing`; no separate automated leave/retry test was
  added in this increment.
- **Warning abandonment/defeat:** profile/title/lock lifecycle is tested; a real
  in-game defeat/retry warning run remains a human-session observation.
- **Launcher:** source-based; export templates absent. No participant should be told
  this is a packaged commercial build.
- **Telemetry/observation integrity:** telemetry plumbing is verified; observation
  capture requires a human and was not executed.

## 6 — Human evidence boundary

No participant is available in this increment. No observation field was filled. The
next action is a real human session using
`docs/qualification/epoch-x-human-handoff.md`, then preservation and reconciliation
of the evidence. Do not substitute an AI agent for the participant.

## 7 — Release boundary

Construction is complete; qualification preparation is complete; human evidence,
product-hypothesis support, release readiness and release authorization are **not**
established. Epoch X remains active/in preparation. No release or publication.
