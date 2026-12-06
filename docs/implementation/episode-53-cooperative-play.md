# Episode 53 — Cooperative Gameplay Implementation

Status: **COOPERATIVE GAMEPLAY PARTIAL**. Runtime `d5553ba`; tests/docs later.

## Change

`PrototypeCompanionController` now remembers the last successful Challenge target (`_challenge_target`, 4 s). While `command == PROTECT`, if that target is valid, the movement destination is 2.6 m from `protect_target` toward the challenged hostile, or forward when no hostile is present. A 0.45 m arrival tolerance yields observed separation 2.58–2.64 m. Previously it was `protect_target + formation_offset * 0.5`, which put Sigrid beside the player and allowed the same area/line to cover both.

This is a companion positioning change only. Challenge itself still calls `apply_threat(actor, 4.0)`. Enemy targeting, damage, radii, timing, AI decisions, commands, roster/Job ownership and encounter composition are unchanged.

## Presentation

`CombatPresentation` draws a temporary gold link from a party actor to the hostile target after `ability.vanguard.challenge`, in addition to the existing `CHALLENGE` text. This makes the actual target redirection visible without claiming a new protection rule.

## Counterfactual test

`tests/play_ep53_coop.gd`:
- Player Acolyte; Sigrid Vanguard; Eira Ranger.
- Protect: companions near, `command_protect_player()`.
- Hold: companions far at z=-8, `command_hold()`.
- 100 frames at 30 fps; per-frame HP/targets/positions; Challenge and player ability events.
- Coop: 1 Challenge; Sigrid pre-positions 2.6 m ahead; the first area lands on Sigrid; player HP 100; Sigrid 66; Eira damages the Bombardier; player Ward executes.
- Hold: 0 Challenges; all hostiles target Player; player 100→76; Sigrid 90. A/B is party-vs-solo, not single-variable.

## Limits

- First Bombardier area is already created at the player before Challenge; it still hits.
- Player did not successfully execute an offensive ability in the retained run; agency is retreat/reposition.
- Prepared placement only; ordinary-route cooperative play not captured.
- Ep52 carryovers not all repaired.
