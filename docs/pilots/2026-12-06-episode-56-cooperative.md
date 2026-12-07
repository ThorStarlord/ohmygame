# Episode 56 (final) — Make the Courtyard Decision Playable

**Status:** retained local candidate, **INTEGRATED ADVENTURE PARTIAL/SUBSTANTIAL**. Runtime/tests pending final commit.

## Executive verdict

The Courtyard decision is now playable through ordinary windowed input.

A rescue-informed player can **pre-arm the gate winch** before committing to the Courtyard. The winch is visible at the bridge gate after the rescue; holding it before the encounter sets the mechanism. When the Courtyard pack spawns, the armed winch immediately isolates the Bombardier behind the terrace gate. The player can then fight the remaining Bulwark and Reaver with the party.

This removes the losing race against companion damage without weakening companions, increasing enemy health or disabling their behavior. It converts the winch into a **pre-engagement commitment**: the player chooses to spend time preparing the gate instead of entering the courtyard immediately.

## Diagnosis

- The earlier failure was staging, not a universal mechanic defect.
- The winch was deep in the Courtyard; companions engaged immediately and killed the Bombardier before the player could walk to the winch and complete the 1.4 s hold.
- Holding companions back did not reliably stop ranged damage; moving the winch closer still left the same race.
- The hold was interruptible, but the dominant failure was target death before the hold completed.

## Selected staging

- `CausewayWinch` moved to the **bridge gate** at `(2.0, 0.9, -16.0)`, labeled **GATE WINCH — HOLD E**.
- Visible after the rescue History, even before the Courtyard pack.
- Holding 1.4 s with no Bombardier present **arms** the winch.
- When `pack.courtyard` starts and the Bombardier appears, the armed winch immediately isolates it nonlethally.
- If the player enters without arming, the winch becomes available during the fight as before; the direct combat route remains legitimate.
- No enemy health/damage change, no companion suppression, no forced Protect/Ward.

## Ordinary cooperative route

Windowed run: `EP56_ORDINARY_OK rescued=true winched=true hp=100`.

Manifest:
```json
{
  "ordinary": true,
  "prepared": false,
  "rescued": true,
  "rescue_history": true,
  "winched": true,
  "bombardier_isolated": true,
  "road_relit": true,
  "gatehouse_open": true,
  "player_health": 100
}
```

Route: Approach → Bridge → rescue → gate winch pre-arm → Courtyard (Bombardier isolated on spawn; remaining enemies fought) → Elite → Castellan → gatehouse reopened → return to restored traffic.

Evidence: `docs/assets/ep56-ordinary/2026-12-07T02-46-24/` — approach through return, rescue, Courtyard win, gatehouse, manifest, `cooperative-causeway.gif`.

## Companion participation

- In the ordinary route, Sigrid and Eira fight the remaining Courtyard enemies, Elite and Castellan.
- The winch itself is a **pre-engagement solo preparation**; the prepared Acolyte/Sigrid/Ward cover evidence remains valid for the during-combat route but is **not** what this ordinary run demonstrates.
- No claim that Ward is necessary or that companion cover was observed in the ordinary run.

## Alternatives

- **Rescue + pre-armed winch:** ordinary route above.
- **Rescue + direct combat:** legitimate; Bombardier killed normally.
- **No rescue + direct combat:** legitimate; no winch; six return actors.
- All preserve encounter completion, gatehouse, Castellan and Saga travel.

## Verification

- `EP56_WINCH_OK` and `EP56_GATEHOUSE_OK`; prior rescue/traffic/Protect/outcome checks retained.
- **Full verifier `VERIFY_OK` at `0c7f944`, `WORKTREE_DIRTY=false`.**
- Ordinary First Journey 3/3, 0 defeats.

## Limits

- Ordinary companion-cover during the hold is not demonstrated; the ordinary winch is pre-armed.
- Castellan/Elite bodies unchanged.
- Prepared winch/cover evidence predates the gate-winch position and is retained as historical/diagnostic, not as the current ordinary route.
- No fresh/human review.
