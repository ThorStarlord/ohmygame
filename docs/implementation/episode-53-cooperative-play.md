# Episode 53 — Cooperative Gameplay Implementation

Status: **COOPERATIVE GAMEPLAY PARTIAL**. Runtime `f13cf41`; evidence/docs `8b50313`.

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
- Coop: 1 Challenge (target not recorded; likely Bulwark); Sigrid pre-positions 2.6 m ahead; all hostiles target nearest Sigrid; Eira kills the Bombardier, cancelling its area before impact; player HP 100; Sigrid 66; player Ward executes on Sigrid (Mend unaffordable).
- Hold: 0 Challenges; all hostiles target Player; player 100→76; Sigrid 90. A/B is party-vs-solo, not single-variable.

## Limits

- The first area is aimed at Sigrid but is cancelled when Eira kills the Bombardier; it does not land.
- Player did not successfully execute an offensive ability in the retained run; agency is retreat/reposition.
- Prepared placement only; ordinary-route cooperative play not captured.
- Ep52 carryovers not all repaired.
