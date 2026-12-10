# Episode 63 — The Hearth That Travels: Pilot Evidence

**Status:** retained prepared/second-region evidence. Clean exact-head local
verification passed at `2a392cd7b0cb370d67ef7de082bb1abaa2c0111b`
(`VERIFY_OK`, `WORKTREE_DIRTY=false`, 87 registered invocations, 0 failed markers);
receipt `docs/assets/ep63-verify/receipt.txt`.

## Verdict

Tideweave Reach now has a legitimate portable Hearth, a second ordinary institution
that genuinely depends on cooperation, and a later Compact consequence that changes
what the institution can do. The same Hearth keeps its identity and Rest service
when the barge moves between two moorings; the Migrant School can teach alone but
needs the renewed Compact to borrow another crew's storm knowledge and carry a
joint lesson with the Hearth.

```
EP63_HEARTH_OK school=true mooring=true rest=true hold_the_line=true compact=true shared_passage=true
EP63_COMPACT_FAULT_OK fail_closed=true retry_once=true
EP63_TIDEWEAVE_HEARTH_OK
EP63_MOSSBELL_OWNER_OK ...
```

## Evidence path

1. **Ordinary travel:** a disposable profile with the Causeway Saga travels from
   the Causeway through the existing `TideweaveTravel` marker into the Reach.
2. **Fresh portable Hearth:** the HUD reads
   `HEARTH-BARGE | sheltered reef | no service | compact: severed`;
   `hearth.tideweave.hearthbarge` has no restored domains; the school board says
   the storm lesson is withheld.
3. **School's own lesson:** the Migrant School teaches its route lesson; Hearth
   Memory is restored; the school remains competent without the Compact.
4. **Mooring change:** the Helm moves the same barge to the deep-channel mooring;
   stage/services are unchanged; no new Hearth is created.
5. **Morning Weave:** the tow restores Hearth People; with Memory, the Hearth is
   `kindled` and the existing Rest/Field Crafting services unlock.
6. **Rest at the moving Hearth:** the player takes damage and is healed by the
   Hearth service at the deep-channel mooring. Rest writes no progression.
7. **Division with Hold the Line:** the player builds Guard through Guard Stance
   and uses the existing Hold the Line major. No scene-granted Guard is used. The
   Compact is written.
8. **Joint lesson / shared passage:** after the Compact, the salvage crew's storm
   lesson becomes available; the teacher and navigator carry the joint lesson onto
   the school skiff, which follows the Hearth-barge. Hearth Connection is restored.
9. **Re-entry:** the same Hearth is `kindled` with Rest/Field Crafting; the school
   is aboard from the durable Connection + Compact; the local mooring resets to the
   reef; Rest still works there; revision does not change on re-entry.
10. **Fault injection:** with the profile lock in place, the Compact save fails;
    the scene remains in `holding`, no History/revision is written, the status still
    says `compact: severed`; unlocking and retrying commits exactly once.

## Captures

Committed at `docs/assets/ep63-tideweave/`:

- `00-arrival-hearth.png` — fresh portable Hearth status, school board, Hearth-barge
  and assembly (SHA-256
  `EF457B1E71E28D4CBFCD87005D8173C8A3E6E23A790FF0626743BCA03FFCECDC`).
- `01-mooring.png` — the same barge at the deep-channel mooring
  (SHA-256 `78063BF74A0646F01644D9977E2CFC0034799D138F2FF288F37B254B8123CB33`).
- `02-hearth-rest.png` — the Rest service on the moved Hearth
  (SHA-256 `2AA57D40A214C258ED4986E0FF3367C3D263CCAD78AB8BD20C2DF3E5EE380FA5`).
- `03-school-aboard.png` — joint school board, compact renewed, Hearth services and
  the school skiff travelling with the Hearth
  (SHA-256 `DAFC9811B3F3423EFC3C2643D37B368C66CC1BB12CBA2E19343A8501517C345E`).

`manifest.json` records the check booleans and capture directory.

## What this establishes

- A Hearth can be portable without becoming a different Hearth per position: the
  id, domains, stage, services and audit history are stable; only the scene mooring
  changes.
- Ordinary civic activity can restore real Hearth domains through the existing
  authority, unlocking an existing service that works at both moorings.
- A second institution can be competent alone and still lose a specific capability
  when cooperation is severed; its later capability depends on the renewed Compact
  and the Hearth Connection domain, not on an extra dialogue line.
- The Guardian pressure is no longer Vanguard-only: Hold the Line remains the
  distinctive no-cost protective solution, while a stamina brace (cheaper with
  Sigrid present) is a legitimate bounded alternative. No unconditional resources
  are granted.
- The Compact save is fail-closed and retryable exactly once under a locked store.
- Mossbell's overlapping interaction areas are corrected with a bounded scene-level
  owner reusing the Larkspur participant contract.

## What this does not establish

- A full regional campaign, a complete Saga, Hearth `connected` stage, a fifth
  Tideweave domain, regional preparation at the Tideweave Hearth, or a general
  mobile-Hearth simulation.
- Human play, balance, readability, presentation polish or release readiness.
- That every scene uses a single interaction owner: Mossbell was migrated; other
  scenes remain out of scope.
- That the pre-existing `smoke_package_16_mossbell_lived_slice` parse failure is
  repaired (it is unregistered and fails before scene load).

## Limits

- The Hearth is `kindled`, not `connected`; only Rest/Field Crafting are
  demonstrated. The existing regional-preparation catalog is Lantern Vale-specific
  and was not broadened.
- The school/shared passage is an authored station state machine, not a generic
  education system.
- Mooring is session-local scene presentation; the Hearth state is durable, the
  coordinates are not.
- The Capture of the Hearth status may show the current mooring label; functional
  assertions are in the focused test, not inferred from the image.
- Automated 1280×720 captures; no human session.
