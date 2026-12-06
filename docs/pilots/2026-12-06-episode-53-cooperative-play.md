# Episode 53 — Cooperative Gameplay Realization v1

**Status:** retained local candidate, **COOPERATIVE GAMEPLAY PARTIAL**.

## Executive verdict

The strongest retained relationship is **Sigrid's existing Vanguard Challenge under the player's Protect command**, made spatially consequential by one narrow change: when Sigrid has challenged a hostile while assigned to Protect, she moves toward a destination 2.6 m from the player toward that hostile instead of standing beside the player. The 1.8 m arrival tolerance means the observed stand-off is closer to ~1.3 m; the destination, not the actual separation, is 2.6 m.

In the prepared A/B:

- **Protect / Ranger player:** player HP 100→84; Sigrid HP 90→70; one Challenge; only the Bombardier is directly threat-forced. Bulwark and Reaver later target Sigrid because she becomes the nearest party actor. Player can retreat from the line and survive.
- **Hold / Ranger player:** player HP 100→52; Sigrid HP 90; zero Challenges; all three enemies target the player.

The difference is real and player-visible: the enemy telegraph and attention move to Sigrid, and the player can leave the danger line while she holds it. A gold `CHALLENGE` beam and label make the redirection perceptible.

It is **partial**: the first Bombardier area is already launched at the player before Sigrid can challenge, so it still damages the player; the player's meaningful action in the retained run is **retreat/reposition**, not an attack on a created opening. No ordinary-route cooperative capture was completed. This is not full cooperative gameplay.

## Recovered state

- Atlas `H:\GithubRepositories\atlas-ep53`, from Ep52 `c6d34ab`.
- Ep52 runtime `b5859e6`; full verifier `VERIFY_OK` at `9c6be71`; disposition partial.
- OhMyGame dev `afe10151`; PRs #95/#96 merged; knowledge 161/221, 181/242.
- No canonical adoption.

## Selected relationship and rejected alternatives

**Selected:** Protect command → Sigrid Vanguard challenge → hostile attention redirected → player can withdraw from the threatened line while Sigrid holds it.

- Player switches to **Ranger**; existing role coverage makes **Sigrid Vanguard** and **Eira Acolyte**. This is a legitimate player Job choice.
- `Y Protect` is existing command authority.
- Sigrid's existing `ability.vanguard.challenge` applies real `apply_threat` for 4 s; it is not a new taunt rule.
- The narrow addition is **positioning**: under Protect, after a successful Challenge, Sigrid moves to 2.6 m from the protected player toward the challenged hostile. Before, she stood beside the player, so the Bombardier area and Bulwark line still covered both.

**Rejected:**

- Eira automatic Ward as the primary relationship: it is a numerical barrier triggered by health, not a player-recognized opportunity.
- A new interception/cover rule: existing Challenge + Protect were sufficient once Sigrid's position was made meaningful.
- Source animation or Courtyard VFX redesign: out of scope and not required for this relationship.

## Retained implementation

- `game/scripts/runtime/companion_controller.gd`
  - Tracks `_challenge_target`/`_challenge_remaining` after a successful Challenge.
  - Under `Command.PROTECT`, moves to a point 2.6 m from the protected actor toward the challenged hostile while the challenge is active.
  - Existing Challenge, threat, targeting, damage, cooldowns, commands and ownership unchanged.
- `game/scripts/world/combat_presentation.gd`
  - On `ability.vanguard.challenge`, draws a temporary gold link from the challenger to the hostile and leaves the existing `CHALLENGE` text.
- Tests:
  - `tests/diag_ep53_challenge.gd`: actual Challenge/target redirection diagnostic.
  - `tests/play_ep53_coop.gd`: prepared Protect vs Hold counterfactual with per-frame targets/HP/positions and event records.

No player/companion damage values, radii, stamina, AI decision rules, encounter composition or save data changed.

## Evidence

- `docs/assets/ep53-coop/coop-2026-12-06T13-27-24/` — 100 native frames, clean manifest, `worktree_dirty:false`.
- `docs/assets/ep53-solo/solo-2026-12-06T13-27-47/` — 100 native frames, clean manifest.
- Both: player Ranger, Sigrid Vanguard, Eira Acolyte; prepared courtyard placement; disposable profile.
- Coop: Challenge 1; all targets Sigrid by frame 30; player HP 84; Sigrid HP 70.
- Solo: Challenge 0; all targets Player; player HP 52; Sigrid HP 90. The A/B is party-vs-solo, not a single-variable positioning test: player movement and Eira participation also differ.
- Gold Challenge link visible in `docs/assets/ep53-coop/coop-2026-12-06T13-27-24/frame-10.png`.
- GIFs are 640×360 derivatives; `frames/` holds native 1280×720 stills.

## Character identity and authority

- Sigrid: INTERCEPT — recognises exposure and moves before danger is decisive. The Challenge + Protect positioning expresses that as actual conduct, not a cosmetic effect.
- Eira: ANTICIPATE — present as Acolyte but not the primary relationship in this pass.
- Player Job choice changes companion role coverage (Ranger → Sigrid Vanguard, Eira Acolyte); this is existing authority, not forced staging.
- No human-controlled companion was staged.

## Player agency and ordinary gameplay

- Player issued actual `Protect`/`Hold`, moved, and chose a retreat while Sigrid held attention.
- Prepared timing means the player did not attack a created opening; `player_attacks=0` in the retained run.
- Ordinary-route cooperative capture was not completed; this is a qualification ceiling.

## Engineering and remaining work

- Full verifier pending at final retained revision.
- Ep52 carryovers (asserting diagnostics, verifier registration, line cancel, timer/label refinements) were not all repaired; they were not required for this relationship.
- First Bombardier area still hits the player before Challenge can redirect it.
- Player offensive exploit of the window is unproven.
- Prepared placement only; no ordinary co-op traversal.
- No performance measurement.

## Repositories

- Runtime/test `d5553ba` plus later test commits; evidence `docs/assets/ep53-*`.
- Not pushed, no Atlas PR, not merged.
