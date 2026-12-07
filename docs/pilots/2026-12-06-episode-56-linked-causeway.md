# Episode 56 (continued) — From an Optional Rescue to a Linked Causeway Decision

**Status:** retained local candidate, **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests pending final commit.

## Executive verdict

The rescue is now reliable through actual windowed input, and it leads to a second gameplay situation. The rescued Waykeeper knows the east winch; at the Courtyard the player can hold `world_interact` to drop the terrace portcullis and remove the Bombardier. Players who did not rescue the Waykeeper retain the direct fight against the Bombardier.

This is a real linked relationship between two encounters and a genuine player choice. It is not yet a full chapter progression: the Approach, Elite and Castellan encounters remain the existing fights, and the companion contribution is optional cover rather than a new relationship.

## Rescue input diagnosis and correction

- **Symptom:** windowed prepared capture had `_player_in_range=true`, but polling `Input.is_action_just_pressed("world_interact")` in `_process` did not fire; capture called `_rescue()` directly.
- **Cause:** windowed synthetic input did not produce a just-pressed poll result for that path; the headless smoke did.
- **Correction:** `CausewayRescue` now handles `_unhandled_input(event)` with `event.is_action_pressed("world_interact")` and consumes the event; the capture sends an `InputEventAction` through `Input.parse_input_event`. Windowed capture now records History through the input path, with no direct-call fallback.
- **Hold vs press:** the Bridge rescue is a **press** interaction. The Courtyard winch is a **hold** (1.4 s) interaction, labelled “EAST WINCH — HOLD E”.

## Linked design

- Bridge: rescue the trapped Waykeeper (optional).
- Courtyard: if rescued, a Waykeeper with the same red scarf appears at the east winch; holding `world_interact` drops the terrace portcullis and removes the Bombardier.
- If not rescued: the winch is unavailable; the Bombardier can be fought and killed normally.
- The winch does not create a permanent progression gate or a mandatory rescue requirement.
- The rescue survivor keeps a distinct red scarf on the Bridge, at the Courtyard, and in the restored return traffic.

## Player decisions and consequences

- **Rescue vs fight line:** leaving the line to free the Waykeeper costs exposure/time; the rescue is not required to finish the chapter.
- **Winch vs direct fight:** with rescue knowledge, the player can close the terrace and remove the Bombardier, or ignore the winch and fight it.
- The winch removes the Bombardier; it does not damage or alter the Bulwark/Reaver.
- The return traffic includes the survivor only with the rescue History.

## Companion participation

- Sigrid’s Protect/Challenge and Eira’s Ward/Cleanse can cover the player while moving to the winch; this is an existing capability, not a scripted requirement.
- No new companion behavior, affinity or dialogue was added.
- Companion contribution remains optional and situational.

## Evidence

- `docs/assets/ep56-rescue/2026-12-06T23-42-21/before-rescue.png`, `after-rescue.png`, `return-traffic.png`, `waykeeper-rescue.gif`.
- `docs/assets/ep56-winch/2026-12-06T23-44-08/before-winch.png`, `after-winch.png`, `winch-decision.gif`.
- Manifest records rescue History and winch/Bombardier state.
- Captures are prepared; both use actual input events where applicable and are not ordinary traversal.

## Verification

- `EP56_RESCUE_OK children=7`.
- `EP56_WINCH_OK` for rescue history (Bombardier removed) and non-rescue (winch unavailable, Bombardier present).
- Registered in `scripts/verify.ps1`.
- **Full verifier `VERIFY_OK` at `b9c84bf`, `WORKTREE_DIRTY=false`.**

## Limits

- One linked decision, not a full encounter redesign.
- Approach, Elite and Castellan unchanged.
- No ordinary rescue-inclusive traversal capture.
- Captures are prepared.
- No fresh/human review.
- Winch is a session action; it is not persisted (reload restores the Courtyard pack), while the rescue History is durable.
