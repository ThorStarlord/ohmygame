# Episode 54 — Companion Command and Encounter Realization v1

**Status:** retained local candidate, **MECHANICALLY USEFUL, EXPERIENTIALLY PARTIAL**. Not canonical.

## Executive verdict

**Responsibility A — positioning value: COMPLETED.**

Matched old-vs-new, same Acolyte player, same pack, same actual `command_protect` input, same 100-frame capture:

| Runtime | Player HP | Sigrid HP | Separation at frame 20 | Targets at frame 20 |
|---|---|---|---|---|
| Old Protect (Ep52, `b5859e6`) | 76 | 58 | 0.73 m | all Player |
| New Protect (Ep53+, `d7c301b`) | 100 | 66 | 2.58 m | all Sigrid |

The old behavior puts Sigrid beside the player; the new pre-position puts her 2.58–2.64 m ahead, changes nearest-target selection, and prevents the player's 24 damage. This is a real gameplay benefit.

**Responsibility B — playable encounter: PARTIAL.**

The player issues Protect through the actual input action; Sigrid advances; all enemies target her; the player ends at 100 HP versus 76 without Protect. The player's only executed support is Ward on Sigrid; Mend is unaffordable. Eira kills the Bombardier, cancelling its area before impact. No ordinary-route run was captured, no attack/offensive exploit was executed, and the player remains a near-bystander.

**Responsibility C — regression: PARTIAL/SUBSTANTIAL.**

The six Episode 52 outcome scenarios are now asserting and registered in `verify.ps1`; a Protect/Challenge smoke asserts 2.2–3.2 m separation, all hostiles targeting Sigrid, and a Challenge event. Challenge expiry, human-controlled companion ownership, line cancellation and misleading label/timer semantics are not covered.

## Matched positioning comparison

- Old runtime: `b5859e6` in an isolated detached worktree.
- New runtime: `d7c301b`.
- Conditions: courtyard, player Acolyte, Sigrid Vanguard, Eira Ranger, same initial positions, same `command_protect` input, 100 frames at ~30 fps.
- Old: separation 0.73 m; all three enemies target the player; player HP 100→76; Sigrid 90→58; Bombardier area on player.
- New: separation 2.58 m; all three enemies target Sigrid; player HP 100; Sigrid 90→66; Bombardier area aimed at Sigrid and cancelled when Eira kills the Bombardier.
- The old/new manifests are **dirty diagnostic runs** from uncommitted test scripts; runtime identities are pinned (`b5859e6` / `d7c301b`). They are diagnostic evidence, not clean release evidence.

## Actual command and exploitation

- Player input: actual `command_protect` action through the PartyController; manifest `command_events=["protect"]`.
- Player Job: Acolyte, so Sigrid=Vanguard, Eira=Ranger.
- Sigrid pre-positions 2.58–2.64 m ahead and holds enemy attention.
- Player action: **Ward** at frame 70 lands on Sigrid; Mend attempt at 85 is unaffordable at 18/20 Spirit.
- Ward contributes at least 8 barrier absorption on Sigrid; no offensive action.
- The player does **not** exploit an opening; the meaningful result is survival and continued support.

## Ordinary gameplay

- Not completed. Both current captures are prepared (`prepared:true`, `ordinary:false`).
- The player command is actual input, but traversal is not ordinary.
- This is the principal qualification boundary.

## Regression and carryover

Added:
- `tests/smoke_ep54_protect.gd`: asserting Protect separation, nearest-target, Challenge.
- `tests/diag_ep52_scenarios.gd`: now asserts area hit/miss/barrier/cancel and line hit/miss.
- `scripts/verify.ps1`: registers both.

Not completed:
- Challenge expiry assertion.
- Human-controlled companion Protect ownership.
- Line cancellation presentation.
- Timer boundary and zero-damage label fixes.
- Ordinary-route integration.

## Review and limits

- Previous engineering review (same context) established that the first area is cancelled, Eira’s kill confounds the HP difference, only Ward executes, and Challenge target is not recorded.
- No new independent fresh observation of this final regression-focused candidate; the last fresh observation remains Ep53’s partial reading.
- No human qualification, performance measurement, or external CI.

## Repositories

- Atlas `H:\GithubRepositories\atlas-ep54`, branch `feat/episode-54-protect-playable`.
- Runtime `d7c301b`; tests `aef7ead`; full verifier pending.
- No Atlas push/merge.
