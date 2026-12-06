# Episode 53 — Cooperative Gameplay Realization v1

**Status:** retained local candidate, **COOPERATIVE GAMEPLAY PARTIAL**.

## Executive verdict

The strongest retained relationship is **Sigrid's existing Vanguard Challenge under the player's Protect command**, made spatially consequential by one narrow change: when Sigrid has challenged a hostile while assigned to Protect, she moves toward a destination 2.6 m from the player toward that hostile instead of standing beside the player. On Protect with no hostile yet present she pre-positions 2.6 m forward; the 0.45 m arrival tolerance yields an observed separation of 2.58–2.64 m.

In the prepared A/B:

- **Protect / Acolyte player:** player HP **100→100**; Sigrid HP 90→66; one Challenge. All hostiles target Sigrid by frame 20; the first Bombardier area lands on Sigrid, not the player. The player is 2.58–2.64 m behind Sigrid and takes no damage.
- **Hold / Acolyte player:** player HP **100→76**; Sigrid HP 90; zero Challenges; all three enemies target the player. Same player input: stand, Ward at frame 70, Mend at 85.

The difference is real and player-visible: Sigrid stands 2.6 m ahead of the player, the enemy area lands on her, and the player remains untouched. A gold `CHALLENGE` beam and label mark the redirection.

It is **partial**: the player's executed action is support (Ward/Mend) with no proven barrier/HP contribution, and no offensive exploit is shown. No ordinary-route cooperative capture was completed. The first area now lands on Sigrid, but the relationship is still prepared and small-scale.

## Recovered state

- Atlas `H:\GithubRepositories\atlas-ep53`, from Ep52 `c6d34ab`.
- Ep52 runtime `b5859e6`; full verifier `VERIFY_OK` at `9c6be71`; disposition partial.
- OhMyGame dev `afe10151`; PRs #95/#96 merged; knowledge 161/221, 181/242.
- No canonical adoption.

## Selected relationship and rejected alternatives

**Selected:** Protect command → Sigrid Vanguard challenge → hostile attention redirected → player can withdraw from the threatened line while Sigrid holds it.

- Player switches to **Acolyte**; existing role coverage makes **Sigrid Vanguard** and **Eira Ranger**. This is a legitimate player Job choice.
- `Y Protect` is existing command authority.
- Sigrid's existing `ability.vanguard.challenge` applies real `apply_threat` for 4 s; it is not a new taunt rule.
- The narrow addition is **positioning**: under Protect, Sigrid pre-positions 2.6 m ahead; after a Challenge she holds that separation toward the challenged hostile. Before, she stood beside the player, so the Bombardier area and Bulwark line covered both.

**Rejected:**

- Eira automatic Ward as the primary relationship: it is a numerical barrier triggered by health, not a player-recognized opportunity.
- A new interception/cover rule: existing Challenge + Protect were sufficient once Sigrid's position was made meaningful.
- Source animation or Courtyard VFX redesign: out of scope and not required for this relationship.

## Retained implementation

- `game/scripts/runtime/companion_controller.gd`
  - Tracks `_challenge_target`/`_challenge_remaining` after a successful Challenge.
  - Under `Command.PROTECT`, pre-positions 2.6 m forward with no hostile, and 2.6 m toward the challenged or nearest hostile otherwise; arrival tolerance 0.45 m.
  - Existing Challenge, threat, targeting, damage, cooldowns, commands and ownership unchanged.
- `game/scripts/world/combat_presentation.gd`
  - On `ability.vanguard.challenge`, draws a temporary gold link from the challenger to the hostile and leaves the existing `CHALLENGE` text.
- Tests:
  - `tests/diag_ep53_challenge.gd`: actual Challenge/target redirection diagnostic.
  - `tests/play_ep53_coop.gd`: prepared Protect vs Hold counterfactual with per-frame targets/HP/positions and event records.

No player/companion damage values, radii, stamina, AI decision rules, encounter composition or save data changed.

## Evidence

- `docs/assets/ep53-coop/coop-2026-12-06T13-41-26/` — 100 native frames, clean manifest, `worktree_dirty:false`.
- `docs/assets/ep53-solo/solo-2026-12-06T13-41-50/` — 100 native frames, clean manifest.
- Both: player Acolyte, Sigrid Vanguard, Eira Ranger; prepared courtyard placement; disposable profile.
- Coop: Challenge 1; all targets Sigrid by frame 20; player HP 100; Sigrid HP 66; Eira damages the Bombardier as Ranger; player Ward on Sigrid at frame 70.
- Solo: Challenge 0; all targets Player; player HP 76; Sigrid HP 90. Player input is identical (stand, Ward, Mend); the A/B still differs in companion participation and target availability, not only positioning.
- Gold Challenge link visible in `docs/assets/ep53-coop/coop-2026-12-06T13-41-26/frame-10.png`.
- GIFs are 640×360 derivatives; `frames/` holds native 1280×720 stills.

## Character identity and authority

- Sigrid: INTERCEPT — recognises exposure and moves before danger is decisive. The Challenge + Protect positioning expresses that as actual conduct, not a cosmetic effect.
- Eira: ANTICIPATE — present as Ranger, firing from the party; fresh observation most clearly saw her ranged contribution rather than Sigrid’s protection.
- Player Job choice changes companion role coverage (Acolyte → Sigrid Vanguard, Eira Ranger); this is existing authority, not forced staging.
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
