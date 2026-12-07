# Episode 56 (final) — Ordinary Traversal Implementation

Status: **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests `088990c`; docs `300d0e5`.

## `tests/play_ep56_ordinary.gd`

- Windowed SceneTree test; disposable profile.
- Actual Input actions for movement, attacks, rescue (`InputEventAction`), interactions.
- Walks through Approach, Bridge, rescue, Courtyard, Elite, Castellan and back to the crossing.
- Captures 1280×720 stills and a manifest.
- Not registered in `verify.ps1` (evidence tooling).

## Result

`EP56_ORDINARY_OK rescued=true winched=false hp=76`; rescue History true, road relit true, gatehouse open. The Bombardier was killed by the party before the winch hold completed; the winch was not used.

## Retained gameplay

- Bridge rescue input event, durable History, red scarf.
- Nonlethal winch isolation and damage-interruptible hold (prepared smoke).
- Gatehouse closes/opens around the Castellan.
- Restored traffic and survivor.
- Castellan artillery support reverted; `CausewayRunState` removed.

## Limits

No ordinary winch/companion-cover observation; prepared winch evidence only.
