# Episode 67 — Release-Shaped Coherence Pass

**Status:** bounded coherence pass begun and verified at clean head `16785fc`
(`VERIFY_OK`, `WORKTREE_DIRTY=false`, 96 registered invocations, 0 failed markers);
receipt `docs/assets/ep67-verify/receipt.txt`. Not a full release qualification. The
independent audit is `docs/analysis/2026-12-11-epoch-ix-coherence-review.md`.

## Findings and dispositions

| Finding | Severity | Disposition |
| --- | --- | --- |
| Atlas action `O` collided with companion major-use `O` | High | **Fixed.** Atlas entry/return is now `I`; companion major-use remains `O`; HUD/presentation/docs/tests updated. |
| Even Hand could be killed while protected (15% chip damage) | High | **Fixed.** Protected damage leaves at least 1 HP; cooperation is the only finish. Regression `EP67_EVEN_HAND_AUTHORITY_OK`. |
| A dead companion satisfied cooperation | High | **Fixed.** Dead companions are ignored; regression pins it. A player with no living companion can still leave/retry via the existing non-destructive context; no new revive system. |
| School tether overlapped Migrant School station; one L did both | Medium | **Fixed.** Tether positions moved off station volumes; station interaction is gated while the Saga is active. |
| Wave 4 said “Hearth tether” but severed the Assembly anchor | Medium | **Fixed.** Text now names the Assembly tether; the Assembly anchor is outside the station. |
| Warning waves used Tideweave Saga packs, which would grant Saga milestones | High (merge gate) | **Fixed.** Separate `pack.warning.*` compositions; `PrototypeEncounterDirector.records_progression=false` for warning waves; test asserts no Saga/Gold. |
| Warning record station usable during Atlas/Chronos | High (merge gate) | **Fixed.** Archive record and Tideweave warning station refuse in another active context. |
| Tideweave HUD advertised `M mute` while M refines Core | Low–Medium | **Fixed.** Stale hint removed. |
| Progression report lists four archived Sagas; Chronos has three rifts | Medium (perception) | **Retained as a truthful distinction.** The report counts archive History; Chronos rifts are authored historical-reactivation content, not every archived Saga. No fake rift or report suppression. |
| `smoke_package_12_second_scene` logs teardown script errors but exits 0 | Medium (evidence integrity) | **Recorded, pre-existing.** Not introduced here; verifier still checks exit codes. Future test-hardening candidate. |

## Verified after corrections

- `EP67_WARNING_TRAVELS_OK`: mature layered and baseline custody interregional
  adventures, actual combat/interaction/travel, one warning History, no Saga/Gold.
- `EP67_EVEN_HAND_AUTHORITY_OK`: protected finisher cannot kill; dead companion
  rejected.
- `play_ep66_waters_divide`, `smoke_ep66_even_hand`, `play_ep65_*`,
  `play_ep64_*`, `smoke_ep59_archive_herald` all pass after key/tether changes.
- Atlas/Chronos isolation remains covered by `EP65_CONTEXT_AUTHORITY_OK`.

## Remaining coherence work

The final Epoch IX product-experience integration addressed the construction-level
items: post-First-Journey title orientation, Warning discovery chain and station HUD,
public-warning exercise, navigator/crew later life, U/X interaction separation,
Job-appropriate Hold the Line, dead-companion brace participation, Chronos wording,
incomplete-Saga recovery and Package 12 fail-closed evidence. Human readability,
balance, production art and release qualification remain field work for the
recommended Epoch X — Field / Release Qualification. No Episode 68.
