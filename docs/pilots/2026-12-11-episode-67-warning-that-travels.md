# Episode 67 — The Warning That Travels: Pilot Evidence

**Status:** clean exact-head verifier passed at
`47be41df15ed4344dfd71c6e1da2f944ea77b93c` (`VERIFY_OK`,
`WORKTREE_DIRTY=false`, 96 registered invocations, 0 failed markers); receipt
`docs/assets/ep67-verify/receipt.txt`. Disposable profiles only; owner save untouched.

## Verdict

The second Epoch IX production proof is a connected companion-centered adventure:
Lantern Vale's archive identifies a hazardous channel pattern; Tideweave's local
knowledge and crew competence turn it into a usable warning. The player travels
between the regions, chooses a disclosure/escort form, protects a traveling crew
through actual transformed encounters, and sets the warning. The result persists as
a practical later-life route marker, not Saga mastery or a new inventory.

```
EP67_RECORD_OK mature=true
EP67_DISCLOSURE_OK mode=layered
EP67_WAVE_OK index=0..2
EP67_WARNING_SET_OK abilities=6 companions=52 damage=542.0
EP67_LATER_LIFE_OK
EP67_RECORD_OK mature=false
EP67_DISCLOSURE_OK mode=custody
EP67_WAVE_OK index=0..2
EP67_WARNING_SET_OK abilities=12 companions=102 damage=1062.0
EP67_BASELINE_OK
EP67_PUBLIC_OK
EP67_WARNING_TRAVELS_OK
```

Lifecycle evidence: `EP67_WARNING_LIFECYCLE_OK profile_isolation=true
title_reset=true locked_fail_closed=true commit_once=true`. Connected journey:
`FIRST_JOURNEY_CONTINUE_OK`.

## Preparation (disclosed)

- Disposable profile under `user://tests/ep67-warning/`.
- Causeway mastery is earned through existing encounter authority; the Tideweave
  Compact is prepared through existing world-event authority (the already-authored
  prerequisite).
- Mature case: Eira's Responsible Disclosure and Sigrid's Shared Authority are
  prepared through existing companion-relationship authority. The actual personal
  story interactions were not replayed.
- Baseline case has no relationship milestones.
- Travel is real: Causeway → Silent Archive → Causeway → Tideweave, and return.
- Prepared positioning moves the player to authored stations/waves; combat,
  interaction and travel are real input/authority.

## Evidence path

1. **Archive:** read the salvage record. Compact is required; no durable state.
2. **Interregional travel:** return to Causeway and travel to Tideweave by the
   existing route marker.
3. **Choice:**
   - Mature: layered warning (Eira) / Sigrid's shelter constraint.
   - Baseline: controlled custody; no layered option.
4. **Escort:** three responsibilities with real enemies, player/companion abilities
   and health loss. The crew raft advances with the warning; no Even Hand tethers.
5. **Warning:** set at the channel with L; exactly one History is written.
6. **No progression inflation:** warning packs set `records_progression=false`;
   test asserts no Tideweave Saga milestones and no Gold added.
7. **Later life:** return to Causeway and re-enter Tideweave; the
   `WarningPassageMarker` persists with mode-specific public/custody/layered
   language. A Warning Navigator can be consulted with L; the later crew then takes
   the marked route.
8. **Public path:** a third disposable profile exercises the four-responsibility
   public warning; it is materially broader/earlier and more exposed than custody
   or layered.

## What this establishes

- A substantial interregional adventure where archive interpretation and local
  knowledge are both necessary.
- Eira and Sigrid have professional, distinct contributions; milestones change the
  organization of the response (layered route/shelter) without being a superior
  reward. Baseline remains viable.
- The journey is consequential: the record in one region changes the practical
  response in another.
- Completion uses one existing world-event History; no Saga mastery, Hearth domain
  grant, Gold, new schema or knowledge inventory.
- The later route marker makes the warning practically useful on return.

## What this does not establish

- Actual earned Eira/Sigrid personal-story completions; those are prepared through
  existing authority and disclosed.
- The Morning Weave/School intro replay; it is retained from Episodes 62–63.
- Human readability, balance, production art or release qualification.
- Epoch IX closure; the release-shaped coherence pass continues.
- A generic adventure/session framework.

## Limits

- Prepared positioning; combat is actual.
- Warning presentation is primitive.
- The `WarningExpedition` autoload is a bounded transient session, not durable state.
- Mid-run abandon leaves only transient session state; no History until the warning
  is actually set.
- No Episode 68/Epoch X.
