# Episode 59 — Live Protect in Infinite Hunger

**Status:** retained live diagnostic, **HEROIC-DEVELOPMENT PARTIAL**. Runtime/tests `8407b40`; full verifier passed.

## Executive verdict

Protect was exercised in a live Harvest Keeper encounter on the trained profile.

```
BEFORE sigrid=90.0 eira=90.0 player=100.0
PROTECT sigrid_barrier=20.0 eira_barrier=20.0
AFTER sigrid_hp=90.0 sigrid_barrier=0.0 eira_barrier=0.0 player_hp=81.0
EP59_LIVE_PROTECT_OK
```

- Both companions received a 20 barrier from one Protect command.
- The player took 19 damage during the window.
- Both companions remained at 90 health.
- Both barriers reached 0 after ~6 seconds.
- Hostile and companion processing were active; no damage was injected.

## What this establishes

- Protect can be issued in live Infinite Hunger.
- The barriers apply and expire under real encounter processing.
- The player remained active and took damage; this was not a frozen encounter.
- Companions remained healthy through the window.

## What it does not establish

- That either barrier actually absorbed a hit, rather than expiring unused.
- That a companion contribution depended on the barrier.
- That Protect was better than Focus or direct combat.
- That one companion, rather than both, should receive the barrier.
- Any real reduction in recovery burden.
- Authorized travel; this was a diagnostic scene entry.

## Observed scope issue

One command grants the barrier to both Sigrid and Eira because `_waykeeper_gift_used` is per companion. The intended scope — one protected companion, the party, or one command — remains undecided. This is a modest ancillary capability, not a build-defining one.

## Limits

Diagnostic entry, fixed profile, no alternative comparison, no ordinary travel, no Archive/homecoming work. Full verifier unchanged at `8407b40`.
