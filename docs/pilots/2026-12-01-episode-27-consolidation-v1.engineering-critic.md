# Independent engineering critic report

**Status:** read-only review of the Episode 27 Atlas consolidation candidate at
`d50c4d4` (`feat/episode-27-consolidation`, base `4787d53`). Preserved verbatim
below. The critic did not edit, commit or push. The candidate response is a
separate section at the end; the review itself is not rewritten.

---

## Verdict: SOUND WITH CONDITIONS

No blocking **runtime** defect found: the predicate split is coherent, the cost
gate uses the existing `JobRuntime.can_use()` authority, the HUD refresh works,
and the target test passes. But the candidate's central **truthfulness claim is
not fully earned** as written. The two material claim-level defects are the Eira
"interrupt-capable" entry and the range/"actual readiness" overstatement. The
relay exclusion is sound for the current station; several forward-looking and
evidence claims are overstated.

### Blocking (for the truthfulness claim, not for code execution)

1. **`Interrupt-capable You, Eira, Sigrid` is not defensible for Eira without
   qualification.**
   - The capability scan adds any seat whose kit has an interrupt-power ability:
     `debug_hud.gd:175-199`. Eira's Repulse qualifies
     (`prototype_catalog.gd:231`: range 4 m, stamina 10, interrupt 20).
   - Eira's support AI has no interrupt branch: it only tries Cleanse, Mend,
     Ward and Radiant Bolt (`companion_controller.gd:329-354`).
     `use_major_now()` for SUPPORT picks ability slot 5, Sanctuary, not Repulse
     (`companion_controller.gd:236-243`). The candidate's own tactical document
     says "Eira's Acolyte AI has no interrupt branch"
     (`2026-12-01-archive-relay-tactical-verdict.md:72`).
   - The player cannot command a companion to cast Repulse. In normal play Eira
     will never interrupt, yet the line presents her as an interrupt answer and
     the test locks that in by asserting `Interrupt-capable You, Eira`
     (`smoke_party_responsibility_coverage.gd:144`).
   - The docs define capability as kit ownership and disclose composition
     potential for the player and support columns, but **not** that Eira's
     interrupt tool is AI-unreachable (`episode-27-consolidation.md:74-79`;
     `evidence-log.md:41-47`). This recreates the original nominal-composition
     defect in a different column.
   - Condition: exclude AI-unreachable kits from "Interrupt-capable", or
     rename/qualify the column as kit inventory, e.g.
     `Interrupt kit You, Eira (no auto-cast), Sigrid`, and add a test that Eira
     never emits an interrupt assistance event.

### Major findings

2. **"Actual cover readiness" overstates what the standing line evaluates; "out
   of range" is structurally unreachable there.**
   - The HUD calls `interrupt_readiness()` with no hostile (`debug_hud.gd:205`),
     so range is deliberately not evaluated. That is a defensible design, but
     the claim should be "target-independent cover readiness".
   - `_interrupt_readiness_text()` includes `INTERRUPT_OUT_OF_RANGE`
     (`debug_hud.gd:254-273`), yet the HUD can never produce that reason. The
     consolidation note and evidence log list `out of range` among reasons the
     line reports (`episode-27-consolidation.md:78-79`; `evidence-log.md:45-47`).
     Remove `out of range` from the standing-line reason list or add a live-cast
     path that can evaluate it.
   - The `interrupt_readiness()` comment says `ready` is true "only when the
     companion could actually answer the supplied cast"
     (`companion_controller.gd:396-400`); with no hostile, `ready` is true
     without any cast or range. Clarify the null-hostile contract.

3. **The in-encounter notice now has different behavior, but no test covers
   it.**
   - `can_cover_interrupts()` now delegates to the cost-gated predicate
     (`companion_controller.gd:458-461`); the sole other consumer is the notice
     (`debug_hud.gd:365`). A stamina-starved or role-resource-starved companion
     now produces `NO COMPANION COVER`, whereas before the notice said
     `can interrupt`. That is an improvement, but it is an undisclosed behavior
     change to an existing encounter surface.
   - The test only calls `can_cover_interrupts(probe)` with a bare `Node3D`,
     never a live interruptible cast or the notice. It does not prove the notice
     and standing line agree during a cast, nor that the notice's one-shot
     `_cover_notice_key` behavior remains sensible after the state becomes
     unaffordable.

4. **Relay evidence traceability is incomplete.**
   - The tactical harnesses are **not** at `94ad1bb`; they exist only on
     `investigate/episode-27-tactics` at `d6dc553`
     (`tests/investigate_archive_relay.gd`, `..._retarget.gd`, matrix/summary
     scripts). The consolidation note says the relay's "tests" remain on
     `feat/archive-relay-consequence` at `94ad1bb`
     (`episode-27-consolidation.md:204-206`); that is false for the tactical
     harnesses. The tactical document's reproduction section points to files
     that do not exist in the candidate or in `94ad1bb`
     (`2026-12-01-archive-relay-tactical-verdict.md:287-317`).
   - The **Mossbell probe** claim used to argue that retargeting would repeat
     the redundancy (`episode-27-consolidation.md:169-173`) has no committed
     harness or results in the candidate. The only probe script is on
     `investigate/episode-27-coverage` at `380fc3b`, created after candidate
     HEAD, with no output/evidence document. Remove the claim or commit the
     probe and its results.

5. **A relay-origin HUD helper was carried into the consolidation.**
   - The candidate adds `show_feedback()` (`debug_hud.gd:388-393`) and changes
     the cover-notice priority from 1 to 2. Both changes are invalid at base
     `4787d53` and identical to the relay branch's HUD diff; on `94ad1bb`,
     `show_feedback()` is used by `archive_relay_station.gd:408`. In the
     candidate it has **no caller**.
   - No relay station file, relay test, or relay scene node was carried
     (`game/silent_archive.tscn` is unchanged from base), so the exclusion
     mostly holds. But "does not carry the Archive Relay forward"
     (`episode-27-consolidation.md:27-29`) is not byte-clean. Remove the dead
     helper and revert the unrelated priority change, or disclose them.

6. **Remaining undisclosed HUD false promise: the fallback line.**
   - `Fallback: accept Rupture (3 m, 28) or break Stability`
     (`debug_hud.gd:232`) is unconditional. The opening Castellan Rupture is
     interrupt-only; Stability is explicitly locked and cannot break it
     (`castellan_boss.gd:88-94`, `142-145`, `182-189`). The candidate's limits
     disclose composition potential for Stability generally but not this
     opening-cast exception (`episode-27-consolidation.md:214-220`).
     Pre-existing, but it is on the same HUD line and remains a false promise.

### Minor findings

- **Test cadence claim is slightly overstated.** Downed/recharging/AI/focus
  states wait for the 0.25 s refresh, but the zero-stamina assertion calls
  `hud._refresh_party_coverage()` directly
  (`smoke_party_responsibility_coverage.gd:79`), bypassing the cadence. The
  consolidation note says the test "asserts the line changes at the ordinary
  refresh cadence" broadly (`episode-27-consolidation.md:91-94`).
- **The test produces five engine ERRORs, not warnings.** Restarting the
  scenario without reload reconnects boss signals at
  `dev_scenario_bootstrap.gd:732-736`; the evidence log calls them "warnings"
  (`evidence-log.md:82-84`). Assertions still pass, but the test is noisy and
  brittle.
- **`interrupt_readiness(hostile)` does not validate hostile.**
  `can_cover_interrupts()` does; direct HUD use passes null. A future caller
  passing a freed `Node3D` would hit `global_position` on a freed object. Add an
  `is_instance_valid` guard if the method is public API.
- **Canonical-main wording.** `origin/main` is `5aab42d`; local `main` is stale
  at `19a7c5a`. The note should say `origin/main` if that is the intended
  authority (`episode-27-consolidation.md:4-7`).
- **"Does not add a new predicate authority"**
  (`episode-27-consolidation.md:86-87`) is semantically wrong:
  `interrupt_readiness()` is a new predicate function, even though it reuses
  runtime/data authority. Say "no new gameplay/progression authority."
- **`INTERRUPT_NO_ROLE` and `INTERRUPT_OUT_OF_RANGE`** are effectively
  unreachable from the only production HUD path; the test exercises neither.

### Relay exclusion: evidence vs rationalization

- **Exclusion of the current station follows from the evidence.** Archive Intel
  requires 5/5 domains; the fifth is Herald, and Cantor is a physical
  prerequisite, so both targets are dead before the preparation is selectable.
  The tactical matrix supports default-party redundancy (0/19 relay spends) and
  only 28 HP + Hush of benefit in the constructed no-cover party, with no real
  target commitment. The Chronos visibility defect is confirmed by source
  inspection (`archive_relay_station.gd` at `94ad1bb`,
  `_archive_intel_prepared()` has no Chronos check).
- **Preservation is true.** `94ad1bb` exists and is pointed to by both
  `feat/archive-relay-consequence` and
  `experiment/episode-27-relay-retained`; `4787d53` is its merge-base and
  ancestor. `git diff 4787d53..94ad1bb` is 21 files, +2163/−4, matching the
  purpose document.
- **But the forward conclusion is overclaimed.** The purpose document's primary
  recommendation is "revise/retarget", with reject/defer as fallback
  (`2026-12-01-archive-relay-purpose.md:119-150`). The candidate chooses the
  bounded reject/defer, which is legitimate for a consolidation, but "retarget
  would reproduce the same redundancy" rests on the uncommitted Mossbell probe
  and is not tested against the actual Infinite Hunger scene. The purpose
  document's counterargument — that an experiential return without progression
  reward can be valid (`purpose.md:152-181`) — is not addressed. Narrow the
  claim to: the current station is excluded; a retarget remains a separate,
  untested construction responsibility.

### What I ran and observed

```text
git rev-parse HEAD                          -> d50c4d4
git merge-base 4787d53 94ad1bb              -> 4787d53
git merge-base --is-ancestor 4787d53 94ad1bb -> 0
git diff --shortstat 4787d53..94ad1bb       -> 21 files, 2163 insertions, 4 deletions
git for-each-ref --points-at 94ad1bb        -> feat/archive-relay-consequence, experiment/episode-27-relay-retained
git diff --name-status 4787d53..d50c4d4     -> 15 files (2 code, 2 tests, docs/assets)
git diff 4787d53..d50c4d4 -- game/silent_archive.tscn scripts/verify.* relay paths -> empty
git status --porcelain                      -> clean
```

Headless tests (Godot 4.7.2, `--headless --path . --script ...`):

| Test | Result |
|---|---|
| `smoke_party_responsibility_coverage.gd` | `PARTY_COVERAGE_OK`, exit 0; five `ERROR: Signal ... already connected` from `dev_scenario_bootstrap.gd:732-736` |
| `smoke_ability_feedback.gd` | exit 1; `assistance feedback lost the companion`, `lost the effect` — matches candidate's documented pre-existing failure |
| `smoke_party.gd` | `PARTY_SMOKE_OK`, exit 0 |
| `smoke_combat_runtime.gd` | `COMBAT_RUNTIME_SMOKE_OK`, exit 0; "2 resources still in use at exit" |
| `smoke_multi_saga_context.gd` | `MULTI_SAGA_CONTEXT_OK`, exit 0 |
| `smoke_dev_scenario_default_later.gd` | `DEV_SCENARIO_DEFAULT_LATER_OK`, exit 0 |

Evidence artifacts:

- All four PNGs exist; SHA-256 hashes match `SHA256SUMS` exactly; worktree is
  clean, so these are the committed blobs. I viewed all four: `00` ready / `01`
  down / `02` recharging 7.8s / `03` AI off, and the text matches the
  evidence-log table.
- The manifest contains only the four PNGs as claimed.
- The tactical matrix raw results are not committed; only the verdict document
  is, and the harness is on another branch.

### Test coverage gaps that matter

- No live-cast test of `can_cover_interrupts()` or the cover notice after the
  cost-gate change.
- No test that the notice and standing line agree during a real
  Castellan/Warden cast, including the one-shot notice key.
- No test for `tactics.focus_interruptible_casts = false`, `no_ability`, or
  `no_resource`; the test covers down, cooldown, stamina, focus, AI off, and
  range only.
- No test for Eira's AI-unreachable Repulse or the "Stability Eira" claim.
- No test for the opening-Rupture fallback falsehood.
- The zero-stamina/cadence claim is one direct-call assertion, not an ordinary-
  refresh assertion.

### Claims to narrow or remove

1. **"Reports actual cover readiness"** → "reports target-independent companion
   cover readiness; range is evaluated only by the existing cast-time notice."
2. **"Cover notice and standing line share one authority"** → true for the
   cover/readiness predicate, but the capability column and the notice's
   one-shot/keyed evaluation remain separate.
3. **"Reports … out of range"** in the HUD reason list → remove; unreachable in
   the standing line.
4. **"Interrupt-capable Eira"** → exclude or mark "kit only, no auto-cast"; the
   current test should not assert an unusable answer.
5. **"Relay tests remain at 94ad1bb"** → tactical harnesses are on `d6dc553`;
   relay play/smoke tests are at `94ad1bb`.
6. **Mossbell probe** → remove or commit harness/results; currently unsupported.
7. **"Does not carry the Archive Relay forward"** → qualify: no station
   files/tests/scene nodes, but the unused relay HUD helper and notice-priority
   change are present.
8. **"All 16 subset tests exit 0"** → I verified 5 of the 16; the statement is
   unverified as a whole, and `scripts/verify.ps1` still includes the
   known-failing `smoke_ability_feedback`.

### Limits

- I did not check out or execute the baseline `4787d53` or `94ad1bb`; baseline
  claims were checked by source inspection plus the current-run failure. The
  worktree was kept clean.
- I did not run the windowed capture harness; I verified the committed PNGs by
  hash and visual inspection.
- I did not run the tactical matrix or the Hunger probe; the harnesses are
  absent from the candidate, and running them would require another
  branch/worktree.
- I did not run the full 16-test subset or `scripts/verify.ps1`.
- I spot-checked the purpose document's key gating and Chronos claims against
  source, not every citation.
- No human readability, comprehension, balance, or adoption claim.

---

## Candidate response

The candidate is a new commit after `d50c4d4`; the critic reviewed the earlier
tip. The response addresses the truthfulness conditions and the material
findings:

- **Eira removed from the response line.** The capability layer now lists only
  answers the party can actually use: the player's manual interrupt or a
  companion's role-mapped cover ability. Eira's Repulse remains a kit fact but is
  not presented as an interrupt answer. The test no longer asserts her.
- **Out-of-range removed from the standing-line reason list.** The helper no
  longer has an `OUT_OF_RANGE` case; the docs say range is evaluated only by the
  cast-time notice.
- **Notice behavior covered.** The test forces a later Castellan Rupture and
  asserts the notice changes from `NO COMPANION COVER` at zero stamina to
  `can interrupt RUPTURE` when stamina is restored.
- **Tests and docs now state target-independent readiness**; the null-hostile
  contract is documented, and `interrupt_readiness()` guards an invalid hostile.
- **Relay traceability narrowed.** The tactical harness location (`d6dc553`) is
  stated in the note and the verdict; the Mossbell probe claim is removed; the
  retarget is described as untested, not as a known reproduction of the
  redundancy.
- **Relay HUD helper and priority reverted.** The consolidation diff no longer
  carries `show_feedback()` or the priority change.
- **Fallback line qualified.** It now says "accept the cast, or interrupt /
  break Stability when the cast allows it", removing the unconditional Stability
  promise and the scene-specific 3 m / 28 numbers.
- **Cadence wording and error wording corrected.** The evidence log says
  engine errors, not warnings, and distinguishes the ordinary-cadence states
  from the direct-call zero-stamina/range assertions.
- **Canonical-main wording corrected** to `origin/main`, and "no new predicate
  authority" corrected to "no new gameplay/progression authority".
- **Test-subset provenance stated**: the 16-test subset was observed in this
  session; the critic independently re-ran five. The known-failing
  `smoke_ability_feedback` is pre-existing at both `4787d53` and `94ad1bb`.

Remaining acknowledged gaps: no live-cast assertion that the standing line and
notice agree for a non-stamina dimension, no `no_resource`/`tactics_disabled`
cases, no player-entry readiness predicate, and no human readability. The
fallback line is generic rather than enemy-specific. The relay retarget remains
untested and is deferred.
