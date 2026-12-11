# Epoch X — Human Qualification Handoff

**Status:** preparation complete; **no human session has been run**. Verified runtime/tests head: `403e842`. Candidate receipt: `docs/qualification/epoch-x-candidate-receipt.md`. This is the
operator/participant handoff. Do not fill observation fields unless a real person
actually played.

## Candidate

- Verified runtime/tests head: `403e842c01c0bcfca57c95500ad4232e0293d131` (98 checks,
  zero failed markers, `VERIFY_OK`).
- The Epoch X preparation commit is the qualification candidate; the launcher prints
  its exact SHA and writes it into the session manifest.
- Engine: pinned Godot 4.7.2 Windows x86_64, bundled in `.tools`.
- Owner live profile is **not** used by a qualification session; the launcher scopes
  a participant profile under `qualification/<session>/profiles`.

## Start a session

Double-click:

```
Start-Atlas-Qualification.cmd
```

or run:

```powershell
./scripts/start-atlas-qualification.ps1 -Mode exploratory
```

The launcher:

1. requires a clean checkout;
2. checks for an exact-head verifier receipt, otherwise runs the verifier;
3. creates an isolated session directory and participant profile;
4. launches the actual game;
5. prints `QUALIFICATION_SESSION`, `CANDIDATE_SHA`, `EVIDENCE_DIR`.

The participant does not need to operate Git, Godot or development tools.

### Prepared checkpoint

For a targeted Tideweave/Warning/Atlas/Chronos session, prepare a **disclosed**
checkpoint from an existing earned or disposable profile:

```powershell
./scripts/start-atlas-qualification.ps1 `
  -Mode continue `
  -CheckpointSource "C:\path\to\source.profile.json" `
  -CheckpointProfileId "epochx.checkpoint.warning"
```

The launcher copies the profile into the isolated session and labels it
`PREPARED_CHECKPOINT=... (disclosed, not naturally acquired by this participant)`.
Do not describe a prepared checkpoint as the participant's own biography.

## Session sequence

Do not require one participant to complete everything.

| Session | Purpose | Starting point |
| --- | --- | --- |
| X-0 | First reception / natural exploration | fresh participant, no advance explanation |
| X-1 | Continue and orientation | same participant after X-0, or fresh |
| X-2 | Four-Job Causeway matrix (reuse FP-001) | `-Mode counterguard` etc. |
| X-3 | Tideweave ordinary + full Saga | disclosed prepared checkpoint |
| X-4 | Warning public and one other disclosure | disclosed prepared checkpoint |
| X-5 | Atlas and Chronos entry/return | disclosed mastery checkpoint |
| X-6 | Durable identity, retry, abort, reload | checkpoint or naturally earned |

### Recommended first experience

Use `-Mode exploratory` with a fresh participant. Let them play naturally. Do not
explain movement, combat, companions, themes, Tideweave, Atlas or the intended design.
Observe first, ask neutral questions after play (`epoch-x-exploratory-observation-template.md`).

## Stop safely

- Close the game window normally.
- From the title, use **Quit**.
- Retry/title exits are non-destructive by design; do not delete the session profile.
- If the game is stuck, close the window and preserve the session directory. Record
  the failure; do not fabricate a completion.

## Evidence locations

- Session: `artifacts/qualification/<session-id>/`
- Manifest: `session-manifest.json`
- Telemetry: `telemetry_<scenario>.jsonl` when a scenario emits it
- Observation templates: docs/qualification/
- Validation: `./scripts/validate-qualification.ps1 -SessionPath <session>`
- Rehearsal only (no human answers): prepare with `-PrepareOnly`; this does not create
  human evidence.

## What to tell the participant

Freely:

- this is a playtest of a work-in-progress game;
- they may stop at any time;
- there are no right answers;
- their confusion and negative reactions are useful;
- sessions may be recorded/notes taken with consent;
- prepared checkpoints are disclosed before play.

Do **not** tell them:

- the intended themes or conclusions;
- the "correct" use of companions or jobs;
- what the Warning choice "should" mean;
- that a particular mechanic is supposed to demonstrate a design accomplishment;
- what previous participants said;
- that the game must be finished or liked.

## Hypotheses

Use `epoch-x-hypotheses.md` for the retained FP-001 hypotheses and the complementary
Epoch IX hypotheses. None is supported yet; record disconfirming evidence too.

## What to record

Use the neutral exploratory or targeted template. Separate:

- what happened;
- what the participant said;
- what the observer inferred;
- what remains unresolved.

Telemetry can show reachability and combat events. It cannot show readability,
enjoyment, trust, attachment, balance or product-hypothesis support.

## Evidence boundary

If no real participant is available, stop here. Do not substitute an AI agent,
invent answers, fill templates from automated runs, or declare the hypotheses
supported. Automated rehearsal proves instrumentation, not experience.

## Release boundary

No release, publication, external recruitment or deployment is authorized by this
handoff. Epoch X remains in preparation until real evidence exists and is reconciled.
