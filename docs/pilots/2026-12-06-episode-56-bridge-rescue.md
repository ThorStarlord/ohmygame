# Episode 56 — Integrated Causeway Adventure Production v2: Earn the Crossing

**Status:** retained local candidate, **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests pending final commit.

## Executive verdict

Episode 56 adds one genuine optional adventure objective at the Bridge: a **trapped Waykeeper** whom the player can free with the existing `world_interact` action while the crossing is dangerous. The rescue is recorded in existing durable History, and the restored return traffic includes the survivor (7 traffic actors instead of 6). The player can ignore the rescue and still complete the chapter; the return consequence is then smaller.

This is a materially better encounter-level decision than another warning effect, but it is still **one optional rescue**, not a transformed five-encounter progression. Player combat agency and companion participation remain the existing systems.

## Actual baseline

- Full ordinary First Journey playthrough: Causeway Approach/Bridge/Courtyard/Elite/Boss, then Silent Archive, Larkspur, Mossbell; **3/3, 0 defeats**.
- All five Causeway encounters function; none requires the player to secure a person/object or choose a route.
- Episode 55 added visible restored traffic but no encounter-level objective.

## Selected creative direction

**Earn the crossing by securing the people who use it.**

At the Bridge, a Waykeeper is trapped under a fallen beam. The player can:
- stay on the fight line and clear the enemies; or
- leave the line, enter the rescue radius, and hold `world_interact` to free them.

Freeing the Waykeeper records `history.causeway.waykeeper_rescue` in existing History, and the survivor appears in the restored return traffic. Ignoring the rescue leaves the traffic at the un-rescued count.

No new economy, reputation, currency, combat authority or mandatory obligation was added.

## Retained implementation

- `game/scripts/world/causeway_rescue.gd`: `CausewayRescue` Node3D with a trapped Waykeeper, rubble beam, world label and 2 m interaction area. Uses `world_interact`, records History through `PlayerProfile.add_history`, saves through the existing profile store, animates the freed NPC away.
- `game/ruined_causeway.tscn`: `CausewayRescue` at the Bridge (`x=1.6,z=-14`).
- `CausewayTraffic`: adds one rescued survivor walker when that History record is present.
- `tests/smoke_ep56_rescue.gd`: asserting rescue test — world_interact records History, hides the rescue, completion traffic has 7 children.
- Registered in `scripts/verify.ps1`.

## Player decision and consequence

- **Rescue:** leaves the combat line, spends exposure/time, records History; return traffic includes the survivor.
- **Ignore:** fights normally; return traffic remains 6.
- The rescue does not change enemy damage, health, timing or encounter completion; it is an optional adventure objective.

## Companion participation

- Existing Sigrid Protect/Challenge and Eira Ward/Cleanse can cover the player during the rescue, but the rescue does not require either.
- No new companion behavior or affinity was fabricated.

## Evidence

- `docs/assets/ep56-rescue/2026-12-06T23-32-39/before-rescue.png` — trapped Waykeeper.
- `.../after-rescue.png` — freed NPC leaving; beam gone.
- `.../return-traffic.png` — restored return with survivor; History 4.
- `.../waykeeper-rescue.gif` — three-frame supplement, not continuous.
- `.../manifest.json` — rescue history true, traffic children 7.
- Prepared capture; windowed `world_interact` did not trigger, so the capture invokes the rescue method after attempted input and discloses this. The asserting headless smoke exercises actual `world_interact` successfully.

## Verification

- `EP56_RESCUE_OK children=7`.
- **Full verifier `VERIFY_OK` at `da2de60`, `WORKTREE_DIRTY=false`.**
- Episode 54/55 regression checks retained.

## Limits

- One optional rescue, not a full encounter-progression redesign.
- Player combat agency/companion significance remain existing systems.
- Capture is prepared and used a fallback call after windowed input failed; headless smoke covers actual input.
- No ordinary chapter capture with the rescue.
- No fresh/human review.
- Survivor is visually a recolored/same walker, not a unique character model.
