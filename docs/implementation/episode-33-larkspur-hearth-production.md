# Episode 33 — Larkspur Hearth Production Pass

**Status:** local candidate on `feat/episode-33-larkspur-production`, branched from Episode 32 documentation pin `d3cff75` (code `6d5e50d`). Episode 33 code `5830cd4`; final verifier `VERIFY_OK` at `22d4d15` with `WORKTREE_DIRTY=false`. Not canonical, not pushed, not merged; canonical Atlas `main` remains `6aa20c8e`.

## Scope

A concentrated presentation production pass for the already-working First Journey. It changes how Larkspur's Hearth Commons and the optional post-completion homecoming are seen, heard and understood. It does not add a Saga, settlement system, economy, persistence layer, completion flag, reward or general camera architecture.

The retained creative intent is Episode 32's: the Causeway route slip, Archive request and Mossbell measure meet at the morning cart; the player steadies one measure; the porter refuses a second; enough is a decision, not a shortage.

## Files

- `game/larkspur_commons.tscn` — left reading column, AudioStatus, focused camera exports, production/audio nodes.
- `game/scripts/fixed_isometric_camera.gd` — optional focus exports, default off; no change for other scenes.
- `game/scripts/world/hearth_production.gd` — new: paving, working props, sideboard, string lights, three creatures, child bowl/elder needle/porter sack motion.
- `game/scripts/world/hearth_commons_morning.gd` — child/porter placement, steward label suppression, slightly larger working bodies.
- `game/scripts/world/larkspur_hearth_audio.gd` — new: original ambience/music/fire, cart one-shots, M mute, status text, exit restore.
- `game/scripts/world/larkspur_homecoming.gd` — 90-frame porter lift and measure lift; second basket placed on the cart; audio hooks.
- `game/scripts/world/larkspur_morning_circuit.gd` — removed runtime HUD offsets (scene is authoritative); Episode 32 companion copy preserved.
- `game/assets/audio/` — six original mono 16-bit/44.1 kHz WAVs and their import sidecars.
- `tools/generate_ep33_audio.py` — deterministic original synthesis, no samples.
- `tests/smoke_ep33_production.gd` — production contract.
- `tests/play_ep33_larkspur_production.gd` — rendered natural-profile evidence and motion capture.
- `scripts/verify.ps1` / `.sh` — registered Episode 33 smoke.
- `docs/assets/ep33-before/`, `docs/assets/ep33-after/` — baseline, after stills and GIFs.
- `tests/smoke_ep32_homecoming.gd` — restored original Episode 32 companion assertions; no behavioral test was weakened.

## Camera

`FixedIsometricCamera` gains:

```gdscript
@export var focus_enabled := false
@export var focus_center := Vector3.ZERO
@export var focus_radius := 7.0
@export var focus_offset := Vector3(8.2, 10.8, 8.2)
@export var focus_fov := 62.0
```

Only `larkspur_commons.tscn` enables it: center `(0,0,10)`, radius 6.5, offset `(8.9,11.1,8.9)`, FOV 66. The offset remains x=z and `look_at(target)` is unchanged, so the isometric orientation and player framing are preserved. Leaving the radius returns to `(10,12,10)` / 75. Smoke asserts Hearth fov <72 and outside >71; Mossbell and the main scene remain at normal offset/FOV.

## Interface

The Hearth card is now a left reading column: panel `(20,440)–(540,716)`, title `(36,446)–(524,476)`, body `(36,480)–(524,600)` (120 px, font 14), companion `(36,604)–(524,686)` (font 12), prompt `(36,690)–(524,712)`. The player, table and cart remain to the right.

The panel is about 14% of the 1280×720 frame, compared with the Episode 32 full-width card at roughly 28–30%. The body is large enough for the road board's four lines and the longest station summary; the companion band is sized for the original long Sigrid/Eira homecoming lines. A station-iterating assertion moves the player to every `OrdinaryLifeStation` and checks the three bands do not overlap and the prompt stays inside 714 px.

`AudioStatus` is a first-class HUD line at `(20,168)–(500,192)`. `M` toggles Master and updates it to `SOUND MUTED · M unmute`; the audio node derives audibility from the bus rather than its own flag and restores the bus on exit, so a muted Larkspur cannot silently mute the next scene.

## Environment and activity

`HearthProduction` is a presentation-only `Node3D` with **no collision objects** and no profile writes. It adds:

- seven rows of worn patio stone; threshold stones;
- chopping block and firewood; herb rail and four bundles; root baskets, water barrel, two stools;
- a child sideboard with a second bowl; warm string lights with small bulbs and an Omni fill;
- two Chimewings (body/head/beak/wings), one Mallowtail (body/head/ears/tail) and one Lumenhart (body/head/antlers/light). These reuse the established Hearth species; no new species or labels were added. The previous Chimewing/Mallowtail/Lumenhart world labels and the duplicate empty Hearth sign were removed after the first fresh review.
- child bowl toggles between hand and sideboard; elder needle rises and falls over the mending frame; porter's loaded sack moves at the cart.

The cart is scaled to 1.18 so its two spoked wheels and mixed load read at native resolution. The Hearth camera focus brings the table and working bodies closer. The porter stays beside the cart.

## Homecoming action

`steady_cart()` now runs 90 frames:

- the cart dips and rolls;
- the porter leans into it (`rotation.x -0.20` at maximum);
- the Mossbell measure rises 0.15 m;
- the cart returns and the measure settles;
- `play_cart_creak()` at the start and `play_measure_place()` at the settle.

`refuse_second_measure()` creates the second basket **on the cart bed** at the same local coordinates as the first, plays `play_measure_return()`, shows `ENOUGH · ONE MEASURE` for 2.2 s, then hides it. The second basket is no longer placed behind the cart.

No new completion or shipment state is written. `PrototypeJourneyStatus`, History, consequences, travel eligibility, companions, Chronos and profile ownership are untouched.

## Original audio

`tools/generate_ep33_audio.py` produces, deterministically:

- `ep33_hearth_ambience.wav` — 20 s: filtered wind, sparse fire, distant birds, two quiet chimes;
- `ep33_hearth_music.wav` — 23.6 s: D-major pad and slow plucked figure, trimmed at the crossfade so the loop does not tick;
- `ep33_fire_loop.wav` — 8 s: irregular low crackles;
- `ep33_cart_creak.wav`, `ep33_measure_place.wav`, `ep33_measure_return.wav`.

No sampled or licensed recordings are used. `LarkspurHearthAudio`:

- 2D ambience at −21 dB and music at −26 dB, looping;
- 3D fire at `(-2.75, 0.8, 10.55)` at −6 dB, unit size 10, `max_distance` 30;
- 3D cart at `(5.3, 1.0, 9.0)`, unit size 6, `max_distance` 24;
- one-shots reuse the cart voice;
- `M` toggles Master; `_exit_tree` stops players, clears streams, and restores an unmuted bus.

Rendered probe: `AUDIO_NODE=true PLAYING=true`, ambience position advanced 1.25 s, music and fire playing, cart bus active, M observed true then false. This establishes playback and state, **not** human audibility, mix quality or spatial comfort. The rendered probe does not provide listening evidence.

## Evidence

- Baseline: `docs/assets/ep33-before/00-hearth-baseline.png` (byte-identical to Episode 32's Larkspur homecoming).
- After: `docs/assets/ep33-after/00-approach.png`, `01-hearth.png`, `02-steady.png`, `03-enough.png`.
- Motion: `hearth-motion.gif` (18 idle frames) and `steady-motion.gif` (14 frames during the porter lift).
- The after captures use `user://ep32_completed`, the naturally completed profile used by the bridge, so the 3/3 footer and the original companion voices are present. They are not a synthetic pack-only profile.
- Captures are 1280×720 at the shipped camera; GIFs are 800×450 for review.

## Tests

`smoke_ep33_production.gd`:

- loads the Hearth with a full legitimate profile;
- asserts body/companion/prompt separation at the Hearth and every station;
- asserts production nodes and all four audio streams;
- Hearth focus fov <72; outside >71;
- cart creak/place playing;
- first steady, `MossbellMeasure` present, `HomecomingState` visible;
- second L body contains the refusal, second basket;
- M mute/unmute and visible status; mute → free scene → re-enter and assert bus restored and audio audible;
- profile JSON unchanged.

`play_ep33_larkspur_production.gd` is rendered-only evidence: it loads the natural completed profile, captures approach/Hearth/steady/enough, 18 idle motion frames, 14 action frames, prints audio positions and M state.

## Verification

- **Full verifier at `3ae1d48` and at `22d4d15`: `VERIFY_OK`, `WORKTREE_DIRTY=false`.** The final run includes the left column, station iteration, restored copy, mute re-entry, audio status, trimmed music, porter lift, second-basket placement and fresh-player evidence.
- `smoke_ep30_larkspur_civic`, `smoke_ep32_homecoming`, first-journey completion/retry/topology, Chronos, World Consequences, Package 15/16/19/20 and the full title-to-ending playthrough (3/3, 0 defeats) pass in the same run.
- The verifier registers the new smoke in both PowerShell and shell.
- Known residual: the Episode 33 smoke logs ~6 ObjectDB/3 resource warnings at process exit; three-cycle load/free showed no per-scene accumulation. The production adds ~341 draw calls in GL compatibility (1361 vs 1020) with no measured frame-time regression on this machine.

## Authority and limits

- Atlas local only. No push, no merge, no PR, no publication, no canonical `main` change.
- No new persistence, completion authority, economy, Saga, NPC scheduler or generalized presentation framework.
- Human qualification is outstanding: no human saw or heard the candidate. Agent evidence is visual only; audio is playback-state evidence.
- The porter lift is a staged lean/basket rise, not a skeletal animation; at normal camera distance its reading is improved but still small.
- The Hearth remains a fixed-camera diorama with primitive characters. Mossbell's creature/Concept transformation was not extended in this pass.

## Receipt

- Branch: `feat/episode-33-larkspur-production`
- Worktree: `H:\GithubRepositories\atlas-ep33`
- Code: `5830cd4`
- Parent: Episode 32 docs pin `d3cff75` / code `6d5e50d`
- Full verifier: `VERIFY_OK` at `22d4d15`, `WORKTREE_DIRTY=false`.
