# Episode 56 (continued) — From Linked Decisions to a Meaningful Culmination

**Status:** retained local candidate, **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests pending final commit.

## Executive verdict

The Causeway now has a linked progression that matters:

1. **Bridge rescue** — optional, actual input; durable History; red-scarf survivor.
2. **Courtyard east winch** — available from the rescue knowledge; a 1.4 s hold that **isolates** the Bombardier behind the terrace portcullis rather than killing it.
3. **Companion cover** — an Acolyte player wards Sigrid 28 and commands Protect; all three Courtyard hostiles target Sigrid, the player remains at 100 HP, and the winch completes. Without cover the winch is interrupted by damage.
4. **Castellan** — if the terrace was sealed, the Bombardier does not reinforce the boss; if it was not, the artillery survivor joins the Castellan fight.
5. **Return** — restored traffic includes the red-scarf survivor.

This is a substantially stronger adventure than Episode 55. It remains **partial** because no ordinary full traversal performs the rescue/winch, and the capture evidence is prepared.

## Winch authority correction

The previous `queue_free()` did not represent isolation correctly: it removed the Bombardier as if gone and left the authored event ambiguous.

Correction:
- `PrototypeEncounterDirector.remove_enemy_nonlethal(enemy)` removes the enemy from encounter resolution **without** treating it as defeated and without changing progression.
- `CausewayWinch._isolate` removes the Bombardier from `hostile`, disables process/physics/collision, cancels its authored area/line strikes, moves it behind the portcullis, and tells the director to stop tracking it nonlethally.
- The Bombardier remains alive. The pack completes when the remaining Bulwark and Reaver are defeated.
- No kill, loot, History, or encounter-progression credit is fabricated for the isolated Bombardier.
- `tests/smoke_ep56_winch.gd` asserts the Bombardier is valid, not hostile, director count 2, and pack completion after the remaining enemies.

## Windowed winch input

- The winch now reads a held `world_interact` state; damage interrupts the hold and resets progress.
- The prepared windowed capture uses actual `Input.action_press("world_interact")` for 1.8 s and captures the result; it no longer invokes `_use()`.
- The hold is 1.4 s; release or leaving range resets progress.

## Companion cooperation

Actual observed prepared sequence:
- Player equips Acolyte.
- Sigrid is positioned near the winch, set to Protect, and commanded with actual `command_protect`.
- Player casts Ward on Sigrid (barrier 28).
- Courtyard pack starts.
- All three hostiles target Sigrid; player HP remains 100.
- Player holds the winch; the Bombardier is isolated.
- Without Protect/cover, the player is hit and the winch is interrupted (instrumented run: HP 92, `interrupted=true`).

This is a real gameplay relationship: Sigrid’s protection and the player’s Ward sustain the hold. It is not a scripted companion animation, and it does not require a particular Job beyond the tested Acolyte support route.

## Castellan culmination — attempted, reverted

A session-local `CausewayBossSupport` was implemented to add a Bombardier reinforcement to the Castellan fight when the terrace was unsealed. The full ordinary playthrough then **timed out at SagaTravel**: the reinforcement could remain in the boss arena and interfere with completion/travel. The implementation was also narratively incoherent for the direct route, where the Bombardier is already killed in the Courtyard.

The reinforcement node and its verifier entry were removed. The Castellan body remains unchanged. The session-local `CausewayRunState` remains as the place where a future, coherent culmination condition can be recorded, but it currently has no boss effect.

This is an honest limitation: the Courtyard decision changes the Courtyard fight and the return survivor, but **not the Castellan confrontation**.

## Evidence

- `docs/assets/ep56-winch/2026-12-07T00-02-21/before-winch.png` — Acolyte, Sigrid barrier 28, all threats on Sigrid, winch hold.
- `.../after-winch.png` — player HP 100, Bombardier gone from threats, terrace sealed.
- `docs/assets/ep56-rescue/2026-12-06T23-42-21/` — actual input rescue and red-scarf return.
- Prepared captures; no ordinary full traversal.

## Verification

- `EP56_WINCH_OK`.
- `EP55_TRAFFIC_OK`, `EP56_RESCUE_OK`, `EP54_PROTECT_OK`, six outcome assertions.
- **Full verifier `VERIFY_OK` at `91cdb5e`, `WORKTREE_DIRTY=false`; ordinary First Journey 3/3, 0 defeats.**

## Limits

- No ordinary full traversal performs the rescue/winch.
- Castellan is unchanged; the attempted reinforcement was reverted because it regressed Saga travel and was incoherent with the direct route.
- The winch is session-local; reload restores the Courtyard pack.
- No fresh/human review.
- Prepared captures.
