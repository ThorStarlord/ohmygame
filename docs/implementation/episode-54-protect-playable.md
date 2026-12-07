# Episode 54 — Implementation

Status: **MECHANICALLY USEFUL, EXPERIENTIALLY PARTIAL**. Runtime `d7c301b`; tests `aef7ead`.

## Positioning

No new runtime behavior was added in Episode 54. The retained `PrototypeCompanionController` Protect branch:
- pre-positions 2.6 m forward with no hostile;
- moves 2.6 m from the protected actor toward the challenged/nearest hostile;
- uses a 0.45 m arrival tolerance in this branch;
- keeps the old formation fallback otherwise.

Matched comparison against `b5859e6` (old formation slot) shows separation 0.73 m → 2.58 m, targets all Player → all Sigrid, player HP 76 → 100.

## Tests

- `tests/smoke_ep54_protect.gd`: asserting Protect/Challenge regression. It disables the courtyard trigger, pre-positions Sigrid, issues Protect, asserts 2.2–3.2 m separation and all hostiles target Sigrid, then adds a Bombardier, applies threat, and asserts a Challenge.
- `tests/diag_ep52_scenarios.gd`: six outcome scenarios now assert hit/miss/barrier/cancel and line outcomes, exit non-zero on mismatch.
- `scripts/verify.ps1`: registers the Protect smoke and six outcome scenarios.

## Evidence

- `docs/assets/ep54-positioning/old/` and `new/`: 100 native frames each, plus 640×360 GIF derivatives.
- Old/new manifests are dirty diagnostic captures; runtime pins are b5859e6 and d7c301b.
- No ordinary-route capture.

## Limits

- Player remains a near-bystander; no offense.
- Eira kills the Bombardier, cancelling the area; the HP difference is not solely positioning.
- Only Ward executes; Mend is unaffordable.
- Challenge expiry/ownership/line-cancellation coverage incomplete.
