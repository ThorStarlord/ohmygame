# Episode 59 — Closure Disposition

**Status:** Episode 59 closed. Runtime/tests `f0e1ff6` plus the closure correction
`815e9c1`; reconciliation documentation verified at
`440d8bd5ad7b4c12b4488c861037947b7326d0b6` (`VERIFY_OK`,
`WORKTREE_DIRTY=false`, 80 registered invocations). A later docs-only commit
updates this note and the receipt; it changes no runtime or tests.

## Retained production

| Responsibility | Retained outcome | Evidence |
| --- | --- | --- |
| Wayfinder + Cadence protective economy | Four successful Guard Stance casts + Hold the Line leave **30.8208** Guard, versus **16.5000** on Hearthsteel; Intercept then executes only on the developed build (28.985 left) | `docs/pilots/2026-12-09-episode-59-guardian-chain.md`, `docs/assets/ep59-guard-chain/` |
| Silent Archive consolidation | Unbroken Silence is a real visible zero-damage barrier with exact prior-multiplier restoration; interrupt authority is the declared `interrupt` tag; durable Cantor knowledge seeds re-entry; read and no-read ordinary routes both completed | `docs/pilots/2026-12-09-episode-59-archive-consolidation.md`, `docs/assets/ep59-archive/` |
| Continuous homecoming | Earned Brambleback feeds on the cart's one measure and holds a resting posture; cart reads `ONE MEASURE · GIVEN`; no durable write; re-entry unfed | `docs/pilots/2026-12-09-episode-59-homecoming.md`, `docs/assets/ep59-homecoming/brambleback/` |
| Durable discipline authority | One durable selection path; explicit reused command ids cannot silently discard a selection; schema-6 → 8 migration lossless and non-fabricating | `docs/pilots/2026-12-09-episode-59-discipline-training.md`, `tests/smoke_ep59_discipline_integrity.gd` |
| Exact-head verification | `VERIFY_OK`, `WORKTREE_DIRTY=false`, 80 registered invocations at `f0e1ff6` | `docs/assets/ep59-verify/receipt.txt` |

## Claim boundaries

- **Guard chain:** establishes additional affordability, successful ability
  execution, and a real protected-actor state (Eira protected after Intercept).
  It does **not** establish measured damage prevention. The prepared boss died
  before the Hold window produced a hostile hit; no damage-reduction value was
  observed. The work is also prepared-encounter evidence, not ordinary play.
- **Homecoming:** establishes an integrated scene on a **constructed** all-Saga
  profile with automated renders. It does **not** establish a natural complete
  journey, human recognition, or production framing. The feeding is session-local
  and no bell is added at Larkspur.
- **Archive:** the read and no-read routes are real ordinary-input windowed runs;
  re-entry is a store reload inside one process, not a fresh OS process. The
  ordinary read-route break was performed by Sigrid, not by player input.
- **Discipline:** Vanguard is the only executable variant identity; other Jobs
  are catalog-modifier plus durable selection. Evidence is headless synthesized
  input, not a human session.

## Training revision 6 → 8: two different things

The retained record contains two unrelated facts that were previously conflated
by the Episode 59 discipline pilot's title:

1. **The original anomaly is a *transaction revision* jump.** In the bounded
   intentional-acquisition run, one interaction advanced the profile
   `revision` 6 → 8 even after Hearth processing was disabled; the exact second
   command was never identified (`docs/pilots/2026-12-08-episode-59-intentional-acquisition.md`).
   The ordinary acquisition run advanced 6 → 7 as expected
   (`docs/pilots/2026-12-08-episode-59-ordinary-training.md`). This is an
   **interaction-ownership** anomaly in the training transaction, not a schema
   issue.
2. **The schema migration 6 → 8 is a different axis and is verified.** A real
   serialized schema-6 profile migrates through 6 → 7 → 8 with origin, trained
   Job, History, selections and inventory preserved, no fabricated experience,
   and no data loss (`tests/smoke_ep59_discipline_integrity.gd`).

The schema investigation therefore does **not** resolve the transaction anomaly.
The anomaly remains open as a bounded interaction-ownership investigation, not a
migration defect. No broad repair cycle was launched.

## Command-ID retry semantics: review and one bounded correction

An independent read-only audit reviewed commit `7fea324` and every other durable
command that accepts a command id.

- **No shipped-path replay defect exists in other commands.** All `game/` call
  sites omit explicit ids; the state-dependent pattern is latent, visible only to
  tests/diagnostics that pass ids.
- **One established gap existed inside the new discipline guard.** The early gate
  requires explicit storage **and** experience; the post-commit retry compared
  only the derived selection. On a migrated v6 profile with a stored Bastion
  selection and empty experience, a reused applied id returned
  `ok, idempotent` while the experience that gates mastery was never recorded.
- **Correction (this closure):** any idempotent `_commit` result now retries once
  with an ephemeral id. Reaching that point proves the pre-state gate was false,
  and an idempotent `_commit` mutates nothing, so the requested state is
  necessarily still missing. No revision jump, duplicate audit event, or id
  collision is introduced; the CAS save is still against the same in-memory
  revision.
- **The test is now fail-closed.** The discipline smoke previously used bare
  `assert()` inside sub-functions while printing `EP59_DISCIPLINE_INTEGRITY_OK`
  unconditionally; a failed assertion logged and still exited zero. The smoke now
  marks each completed stage and prints
  `EP59_DISCIPLINE_INTEGRITY_FAILED: incomplete stage …` with exit 1 if a stage
  did not finish. The pre-fix defect was demonstrated to fail this test
  (`PRE_FIX_EXIT=1`); the corrected code passes.

## Retained bounded corrective responsibilities

1. **Legacy Archive folio save path.** `archive_folio.gd` mutates the live
   profile and calls `store.save(..., -1)` while ignoring the result, so a
   `LOCKED`/`IO_ERROR`/non-durable failure can show “CANTOR'S ACCOUNT RECOVERED”
   without a durable write, and a retry is impossible until re-entry. The bounded
   fix is one durable world-event helper built on the existing `_commit` (or the
   lectern's transactional block), applied to the folio (and optionally the
   lectern), proven by extending `tests/smoke_ep59_archive_herald.gd` with the
   existing profile-lock harness. It is **not** a persistence refactor:
   `ProfileStore`, the envelope, locks, migration and `_commit` do not change.
   Out of scope: `causeway_rescue.gd`'s identical legacy shape, stale-lock
   recovery, and the store-wide `-1` CAS bypass.
2. **Training transaction revision anomaly.** Identify the second command fired
   during the guarded Waykeeper interaction (interaction ownership), then either
   fix the dispatch or record it as intended. Bounded to the Larkspur teaching
   and Hearth Commons interaction surfaces.
3. **Archive folio / mid-scene knowledge re-seed** (adjacent): `ArchiveRunState`
   seeds only at `_ready`; a profile swapped mid-scene is not re-seeded. No
   defect has been established in ordinary play; retain as a note, not a task.

## Verification

- Clean exact-head local verifier: `VERIFY_OK`, `WORKTREE_DIRTY=false`, 80
  registered invocations at `440d8bd5ad7b4c12b4488c861037947b7326d0b6`; receipt
  `docs/assets/ep59-verify/receipt.txt`.
- Focused after the correction: `EP59_DISCIPLINE_INTEGRITY_OK` (fail-closed
  stages; `POST_MIGRATION_EXPLICIT_SELECTION_OK` with the reused `legacy:v6:seed`
  id), `PACKAGE_22_JOB_TRAINING_ORIGIN_SMOKE_OK`,
  `PACKAGE_23_EIGHT_JOB_DISCIPLINES_SMOKE_OK`,
  `PACKAGE_24_LEGACY_TECHNIQUE_SMOKE_OK`, `EP59_VANGUARD_BUILDS_OK`.
- Pre-fix demonstration: the old guard fails the corrected smoke with
  `EP59_DISCIPLINE_INTEGRITY_FAILED: incomplete stage serialized schema-6
  migration` and exit 1.
- The earlier Episode 59 production head `f0e1ff6` was independently verified
  clean (`VERIFY_OK`, 80 invocations) before this closure correction.

## Not claimed

- No human play, readability, feel, balance, attachment, or release claim.
- No ordinary-play Guardian demonstration and no Hold-window damage reduction.
- No full co-op Saga playthrough; the co-op session evidence is bounded
  running-session evidence (see the Epoch V reconciliation).
- No claim that the two retained corrective responsibilities are fixed.
