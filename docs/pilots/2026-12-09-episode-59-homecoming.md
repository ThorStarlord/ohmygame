# Episode 59 — Continuous Homecoming: The Cart's One Measure

**Status:** retained and integrated on `feat/episode-59-lantern-vale`; runtime
evidence from the retained tree. The clean exact-head local verifier passed at
`f0e1ff6` (`VERIFY_OK`, `WORKTREE_DIRTY=false`; see
`docs/assets/ep59-verify/receipt.txt`). Not published; canonical adoption remains
a separate authority.

## Executive verdict

The Larkspur homecoming and Mossbell's feeding practice are now one uninterrupted
experience. On an earned all-Saga profile, a working Brambleback in
`Condition.RESTORED` waits at the Hearth beside the loaded cart. The player offers
the cart's one Mossbell measure through the ordinary `world_interact` (L) path at
the Hearth Commons interaction area. The animal approaches, eats the four roots
out of the cart's own measure basket, and settles into a held resting posture; the
cart's state label reads `ONE MEASURE · GIVEN`. The existing steady/refusal
homecoming still works before and after, and no profile revision or profile
dictionary changed.

```
NEGATIVE_WITHOUT_HUNGER animal=false measure=false
NEGATIVE_HUNGER_ONLY animal=false gated=false
BEFORE_FEED steady=true refusal=true camera_target=CompanionCameraTarget rev=15
BEFORE_FEED camera_restored=true fed=true rev=15
HOMECOMING animal=true condition=2 measure_roots=4 rev=15
FEED_DONE fed=true resting=true roots=0 rev=15
HOMECOMING_REFUSAL after_feed=true rev=15
REENTRY animal=true fed=false roots=4 rev=15
EP59_HOMECOMING_BRAMBLEBACK_OK
```

## Player-visible sequence (as run)

1. With `history.saga.ruined_causeway`, `history.saga.silent_archive` and
   `history.saga.infinite_hunger`, the ordinary homecoming cart carries the route
   slip, the Archive request and the Mossbell measure; the state label reads
   `ROUTE · REQUEST · MEASURE`. A restored working Brambleback (ordinary bark,
   moss, harness, one retained luminous scar) waits beside the cart and Hearth.
2. The player walks to the animal inside the ordinary Hearth Commons interaction
   area. The prompt becomes `L — Offer the Mossbell measure`.
3. One L press offers the measure. The station narration says the measure is set
   out; the animal crosses the morning stones (`BRAMBLEBACK · APPROACHING`) and
   eats at the cart (`BRAMBLEBACK · EATING`). The four roots leave the cart's
   measure basket one per dip. The existing cart measure-place sound plays; no
   feeding bell rings because the feeding bell is a Mossbell yard object and
   Larkspur has no bell to ring.
4. The animal settles on a straw mat beside the Hearth (`BRAMBLEBACK · RESTING`)
   with the `BramblebackBody` `set_resting(true)` posture held. The cart now reads
   `ONE MEASURE · GIVEN`; the measure basket stays on the cart, empty.
5. The existing homecoming is intact. Pressing L at the Hearth away from the
   animal steadies the cart (the result text says the one measure is already
   given); if the player steadies *before* feeding, the existing companion table
   vignette may start, and the offering returns the camera to the player so the
   approach, eating and settling stay on screen. The next L enacts the existing
   second-measure refusal, showing the second basket and `ENOUGH · ONE MEASURE`;
   when the second basket is set back the truthful state returns to
   `ONE MEASURE · GIVEN`.
6. Re-entering the scene is deterministic: the animal stands near the Hearth
   unfed, all four roots are back on the cart, and the label reads
   `ROUTE · REQUEST · MEASURE`. Feeding is session-local.

## Authority and persistence

- Presence derives only from existing earned History and derived world
  consequences: `WorldConsequenceCatalog.MEASURED_PROVISION` and
  `SHARED_COORDINATION` (the same gating the homecoming already used) plus the
  explicit `history.saga.infinite_hunger` check. No new profile field, flag,
  counter, affinity, attachment meter or memory is written.
- The feeding is a session-local boolean in `larkspur_homecoming.gd`; it is not
  persisted. A fresh scene instance always starts unfed. The test asserts the
  durable profile `revision` and the full `profile.to_dictionary()` snapshot are
  unchanged before/after, including the refusal.
- The measure the animal eats is the cart's `MossbellMeasure` roots; no second
  measure is fabricated. The existing refusal remains the only "more" semantics.

## Exact commands and results

Headless (correctness assertions, manifest, no images):

```
& .tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --headless --path . --script res://tests/play_ep59_homecoming_brambleback.gd
```

Result: exit 0, `EP59_HOMECOMING_BRAMBLEBACK_OK`, manifest
`user://tests/ep59-homecoming/run-940211/manifest.json`, `CAPTURING=false` (the
manifest records the would-be capture names as `headless-no-image`). This run
also exercised the natural order — steady, refusal, then offering while the
companion table vignette was running — and printed
`camera_target=CompanionCameraTarget` before the offering and
`camera_restored=true` after it.

Windowed (real rendering, before/feeding/settled captures):

```
& .tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --path . --script res://tests/play_ep59_homecoming_brambleback.gd
```

Result: exit 0, `EP59_HOMECOMING_BRAMBLEBACK_OK`, `CAPTURING=true`. Committed
evidence is at `docs/assets/ep59-homecoming/brambleback/` (the original run
remains at the path below).

`C:/Users/Admin/AppData/Roaming/Godot/app_userdata/Atlas- First Journey/tests/ep59-homecoming/run-1498633/`

- `00-homecoming-waiting.png` — the unfed Brambleback beside the loaded cart, the
  full four-root measure, prompt `L — Offer the Mossbell measure`.
- `01-homecoming-approach.png` — the animal crossing toward the cart while the
  station narration describes the offering.
- `02-homecoming-eating.png` — the animal at the cart, head down, label
  `BRAMBLEBACK · EATING`, roots being removed from the cart measure.
- `03-homecoming-settled.png` — held resting posture, `BRAMBLEBACK · RESTING`,
  cart state `ONE MEASURE · GIVEN`.
- `04-homecoming-fresh-reentry.png` — fresh scene: animal waiting, full measure,
  `ROUTE · REQUEST · MEASURE`.
- `manifest.json` — capture paths, the three constructed profiles, and the check
  booleans (`live_profile_root_untouched: true`,
  `automated_profile_root: user://tests/profiles`,
  `profile_root: user://tests/ep59-homecoming`).

All captions are from the actual windowed run above; nothing was staged or
re-rendered separately.

## Disposable profile construction

`user://playthrough_profiles/local-primary` was absent/empty in this environment,
and the present owner profile `user://profiles/local-primary.profile.json`
contained only `history.saga.ruined_causeway` — no
`history.saga.infinite_hunger`. Per the task's fallback, the test constructs
three disposable profiles through the ordinary progression commands
(`record_encounter_completed` for the relevant packs) under
`user://tests/ep59-homecoming/`:

- `all-saga` — 15 packs, all three Sagas, revision 15;
- `without-hunger` — Causeway + Silent Archive only, revision 10;
- `hunger-only` — the five Hunger packs only, revision 5.

The owner profile and the live `user://profiles` folder are never loaded for
writing, migrated or modified; `--script` selects the automated root and the test
asserts the live root is not in use.

## Existing regressions checked in the same working tree

All commands: `& .tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --headless --path . --script res://tests/<file>.gd`

| Test | Exit | Marker |
| --- | --- | --- |
| `smoke_ep32_homecoming.gd` | 0 | `EP32_HOMECOMING_SMOKE_OK` |
| `smoke_ep33_production.gd` | 0 | `EP33_PRODUCTION_SMOKE_OK` |
| `smoke_ep34_brambleback.gd` | 0 | `EP34_BRAMBLEBACK_SMOKE_OK` |
| `smoke_ep30_larkspur_civic.gd` | 0 | `EP30_LARKSPUR_CIVIC_SMOKE_OK visits=6 renewal=repair.teaching_awning` |
| `smoke_package_16_larkspur_lived_expression.gd` | 0 | `PACKAGE_16_LARKSPUR_LIVED_EXPRESSION_SMOKE_OK` |
| `smoke_larkspur_ordinary_life.gd` | 0 | `LARKSPUR_ORDINARY_LIFE_SCENE_SMOKE_OK` |

## Registration lines needed for `scripts/verify.ps1`

Not edited here; the lead applies them. After the Episode 59 tests:

```powershell
    Write-Host "== Episode 59 Larkspur homecoming Brambleback feeding =="
    & $godotPath --headless --path . --script res://tests/play_ep59_homecoming_brambleback.gd
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
```

## What this establishes

- A player returning after the Infinite Hunger restoration meets the same
  recognizable working Brambleback at Larkspur's homecoming, in the same scene
  and the same uninterrupted interaction path as the cart.
- The cart's one measure is the measure the animal receives; the cart visibly
  reflects it as given after the feeding.
- The animal's presence is earned and derived, not a new durable state; feeding
  is session-local; re-entry is deterministic.
- The existing steady/refusal homecoming behavior and the existing Mossbell
  feeding/bell behavior are unchanged (the Mossbell tests still pass). The
  camera is returned to the player when the offering begins even if the existing
  companion table vignette was retargeted by an earlier homecoming press.

## Files changed

- `game/scripts/world/larkspur_homecoming.gd` — earned `Condition.RESTORED`
  Brambleback, local offering detection/prompt, approach/eat/root-removal/settle
  sequence against the cart's own measure, `ONE MEASURE · GIVEN` cart state, and
  the fed-path steady/refusal label truth. No profile writes.
- `game/scripts/world/larkspur_morning_circuit.gd` — routes the Hearth `L`
  offering through the existing station interaction without starting the
  companion table vignette, and hands the prompt back after feeding.
- `tests/play_ep59_homecoming_brambleback.gd` — new focused deterministic test.
- `docs/pilots/2026-12-09-episode-59-homecoming.md` — this record.
- `docs/implementation/episode-32-lantern-vale-homecoming.md` — behavior update in
  the existing homecoming implementation doc.

Not changed: `game/scripts/world/brambleback_body.gd`, `game/larkspur_commons.tscn`,
`game/larkspur_morning.tscn`, Archive/progression/combat/verifier files.

## Unresolved limits

- **No bell at Larkspur.** The feeding bell is Mossbell's Greenward object; no
  bell was invented at the Hearth, so the Larkspur feeding does not ring one. The
  cart's existing measure-place sound is used for the offering.
- **No human playthrough or fresh/human review.** The windowed run is an
  automated real-render capture, not a human play session.
- **Constructed profile, not the natural all-Saga checkpoint.** The earned
  histories were produced by the normal progression commands on a disposable
  profile; this is not a title-to-homecoming natural playthrough.
- **Framing.** The feeding plays in the existing intimate Hearth framing with the
  cart near the right edge; in the approach capture the `BRAMBLEBACK ·
  APPROACHING` label overlaps the cart's route label. The capture and the
  windowed run are real, but presentation polish here is not claimed.
- **Captures are retained in the repository** at
  `docs/assets/ep59-homecoming/brambleback/` (five PNGs and `manifest.json`,
  copied verbatim from the windowed run). They are automated renders, not a
  human play session.
- The working tree also contains unrelated concurrent changes from other
  Episode 59 responsibilities; the evidence above is scoped to the files in
  Files changed.
