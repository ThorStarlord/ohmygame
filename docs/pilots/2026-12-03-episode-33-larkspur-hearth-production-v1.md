# Episode 33 Pilot — Autonomous Creative Production v1: The Hearth Made Perceptible

**Code:** Atlas `feat/episode-33-larkspur-production`, branched from Episode 32 documentation pin `d3cff75` (code `6d5e50d`). Episode 33 code `5830cd4`, final docs `2712ed5`.
**Status:** local candidate; not canonical, not published, not pushed. Full verifier `VERIFY_OK` at `22d4d15` with `WORKTREE_DIRTY=false`; the code head is `5830cd4`, and the later commits are documentation/evidence only.

## Mission

Can an autonomous game-development agent coordinate artistic production, animation, environmental composition, interface design, sound, and interaction feedback to make an existing coherent game experience meaningfully more perceptible, expressive, and convincing?

## Recovered foundation

Episode 32's natural title-to-ending journey, the optional Larkspur homecoming, the truthful cart (route slip, Archive request, Mossbell measure), the second-measure refusal, and the existing completion/travel/History authorities were intact. The Episode 32 full verifier passed at `6d5e50d`. Nothing in Episode 33 adds completion authority or a new Saga.

## Actual production limitation

At the shipped 1280×720 camera the Hearth was legible mainly through a full-width bottom card. The card covered roughly a third of the frame, the cart and near citizens were partly behind it, the fixed camera kept the work small, the inhabitants were static capsule bodies, and there was no sound. The Hearth read as a text card beside a diorama.

Baseline: `docs/assets/ep33-before/00-hearth-baseline.png` (the byte-identical Episode 32 Larkspur homecoming capture). It shows the full-width card, no production details, no focus framing, and no audio.

## Selected target and artistic direction

One concentrated place: **Larkspur's Hearth Commons and post-completion homecoming**. The direction is warm, practical, local and quietly magical: stone underfoot, timber, herbs, roots, cloth, working light, and small creatures at the edge of the table. It reuses the established Atlas low-poly vocabulary rather than introducing a generic fantasy look. The governing rule was: **the interface should reveal the experience rather than obscure it**.

## What was actually constructed

### Camera and interface

- A bounded **Hearth focus** in the shared `FixedIsometricCamera`: offset `8.9, 11.1, 8.9` and FOV 66 within 6.5 m of `(0,0,10)`, returning to the normal `10,12,10` / 75. The isometric orientation and `look_at` target are unchanged; only Larkspur enables it.
- The station card moved from full width (20–1260, 430–654) to a **left reading column** (20–540, 440–716): 520×276, about 14% of the rendered frame. The world, player, table and cart remain visible to the right. Body 120 px, companion 82 px, prompt 23 px; a station-iterating smoke checks all six variants do not overlap.
- Original **AudioStatus** line (`SOUND ON · M mute` / `SOUND MUTED · M unmute`), so M has visible feedback. `M` also toggles the Master bus; leaving the scene restores it.

### Environment and ordinary activity

- Stone paving, herb rail and drying bundles, woodpile, root baskets, water barrel, stools, a child sideboard, warm string lights, and a Hearth sign post.
- Three established Hearth species: two **Chimewings** on the light line, a **Mallowtail** under the table edge, and a **Lumenhart** at the garden edge. They breathe, flap and shift; none is a new species.
- The cook's spoon and steam (existing) now sit in a denser working composition. The child carries a bowl between table and sideboard; the elder's needle works the mending frame; the porter's sack rises and falls at the cart; the cart's wheels and load are enlarged enough to identify at native resolution.
- The homecoming now has a slower, readable **porter lift**: he leans into the cart, the Mossbell measure rises, the cart dips, and the second basket is physically on the cart before it is set back. The action lasts about 1.5 s; the refusal holds for 2.2 s.

### Original sound

All audio is synthesized from seeded code in `tools/generate_ep33_audio.py`; there are no sampled or licensed recordings.

- 20 s Hearth ambience (wind, fire texture, distant birds, a quiet chime), 23.6 s understated D-major music with a trimmed loop seam, 8 s fire loop.
- Cart creak, measure placement and measure return one-shots.
- 2D ambience/music and 3D fire/cart positioned at their visible sources; source distances and `max_distance` were corrected after the independent engineering review. `M` mutes/restores; exit clears streams and mutes. The unused Mossbell bell and its dead asset were removed.

### Truthfulness

The route slip remains a route message, the Archive item remains a request (copies stay at the Causeway), and the Mossbell measure remains a session-local authored practice. No profile, completion, History, travel or Chronology authority changed. The cart action writes only presentation state.

## Before and after

- Before: `docs/assets/ep33-before/00-hearth-baseline.png`
- After: `docs/assets/ep33-after/00-approach.png`, `01-hearth.png`, `02-steady.png`, `03-enough.png`
- Motion: `docs/assets/ep33-after/hearth-motion.gif` (idle working life), `steady-motion.gif` (the porter lift and measure)

The after captures use the naturally completed profile in `user://ep32_completed`, not a synthetic pack-only profile. They carry the true 3/3 footer and the original Sigrid/Eira homecoming voices. The card no longer covers the player, table or cart; the Hearth is closer; the cart's wheels/load and the citizens' props are visible.

## What the fresh investigators actually saw

Two independent agent investigators used the repaired post-completion bridge; neither read source, docs, or prior reports. Both were screenshot-only, so **no auditory experience is claimed**.

- **fresh-player-33** (earlier full-width card build): saw the table, board, produce cart, route slips and porter; called the companion voices the strongest relationship cue; found the panel about 28% and the cart load ambiguous; saw ambient NPC motion by pixel diff but no readable working action; V from the open plaza was inert; M had no visible feedback.
- **fresh-player-33b** (left card, before the final audio status/cart scale): found the card helped place and companion text, but it buried the south-west approach and the cart remained hard to identify; saw no readable porter action; M still had no visible feedback.
- **fresh-player-33c** (final left card, audio status, enlarged cart): **identified the wheeled cart, spoked wheels and load**; measured the panel at about 514×255 (14%) with no clipping; saw `SOUND ON → SOUND MUTED` on M; found the crowd read as activity and the cart identifiable, but the porter's lift still read as a held pose at normal distance; noted one camera position where the panel edge partially covered `V | MOSSBELL`.

The final porter lean and measure lift were added after 33c and are preserved in `steady-motion.gif`; they have not yet been independently observed by a fresh player. Selected 33c stills: `docs/assets/ep33-fresh-player/`.

## Independent criticism and repairs

- **Creative critic — PARTLY.** The Hearth was warmer and better framed, but the homecoming was still card-led, the cart partly obstructed, the action too fast, and the audio 3D path likely silent. Repairs: left reading column, 90-frame porter lift, second basket placed on the cart, corrected 3D sources/distances, visible M status, original companion copy restored, natural-profile captures.
- **Engineering critic — SOUND WITH CONDITIONS.** Found station-variant HUD overlap, the Ep32 companion-copy rewrite, mute desync across scenes, a missing AudioStatus node, music-loop seam, masked fire, and a shallow smoke. Repairs: 716 px card with station iteration, original copy and tests restored, bus-derived audibility plus exit restore and re-entry test, AudioStatus added, music trimmed to 23.6 s, fire raised and repositioned, smoke extended. Remaining minor: ~6 shutdown ObjectDB warnings from the audio test, ~+341 production draw calls, and headless playback state is not human audibility.

## Verification

- `smoke_ep33_production.gd` covers: HUD bands at the Hearth and every station, production nodes, camera focus/reset, cart audio and mute, second-measure state, profile no-write, mute → scene exit → re-entry.
- `smoke_ep30_larkspur_civic`, `smoke_ep32_homecoming`, first-journey completion, Chronos, Package 16/19 and the full title-to-ending playthrough pass.
- Full verifier: `VERIFY_OK` at `3ae1d48` and again at `22d4d15`, both with `WORKTREE_DIRTY=false`. The final run includes the porter lift, original companion copy, station iteration, mute re-entry and fresh-player evidence.

## Human qualification

**Outstanding.** No human participant was available. A human can:

1. Launch the clean game: `cd H:\GithubRepositories\atlas-ep33; .\.tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --path .` and choose Begin.
2. Inspect the completed homecoming: run the local bridge script (`--path . --script res://tests/ep32_larkspur_bridge.gd`), which loads `user://ep32_completed` and opens Larkspur; WASD move, L interact, K board, M mute, V at a marked route. The bridge also serves commands to the agent; a human may ignore them.
3. Use a separate profile / delete the test profile to reset; the homecoming itself writes nothing.

Ask only: what reads as work, what reads as a cart, what reads as a living morning, what is hidden, and whether you would stay. Do not reveal the intended interpretation.

## Remaining limits

- No human visual, auditory, mix or comfort evidence.
- The porter lift is now a real staged action but is still small at the shipped camera; 33c saw the pre-lift pose.
- The Hearth card is legible but still occupies the lower-left 14%; the rest of the Hearth remains a fixed-camera diorama.
- The player, citizens and creatures are still low-poly primitives, not skeletal characters.
- The `M` key is `item_refine_quality` in another context; Larkspur has no Hearth service area, so there is no current conflict, but this should be resolved before reusing the binding.
- No Mossbell production extension was attempted; the primary target already produced the strongest retained value, and a creature/settle pass would need a separate bounded target.
- Atlas is local only: not pushed, not merged, canonical `main` unchanged.

## Disposition

**PARTLY to RECOGNIZABLE, with the balance still on PARTLY.** The Hearth is now a warmer, denser, better-framed working place with original sound, a visible cart, a slower homecoming action, truthful state and a legible interface. It is not yet an embodied experience: the porter action is small, the inhabitants remain primitive, and no human has heard or played it. The next responsibility is **creature and Concept-transformation production at Mossbell**, composed with a human qualification attempt, rather than another Larkspur decoration pass.
