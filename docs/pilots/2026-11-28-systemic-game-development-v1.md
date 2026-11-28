# Autonomous systemic game development v1: distributed tactical responsibility

**Date:** 2026-11-28
**Status:** Episode 18. Atlas candidate `feat/dev-scenario-entry` (draft PR
#96) stacked on PR #95/#94/#93; not merged into canonical `main`, not
human-qualified. OhMyGame changes merged into `dev`.

**OhMyGame:** `ThorStarlord/ohmygame`, `dev` at
`6feda1e9e7eaf5a33fee56b827e9d9ef44d40bfa` before this episode's docs and
knowledge commit.
**Atlas Midgard:** canonical `main`
`5aab42d03b16cb8467822f195a45daedb33c42cc`; PR #93 `2e8d6e8`; PR #94
`6a150e4`; PR #95 `4ffa931`; PR #96 runtime evidence at `4ece38a`, docs and
evidence at `a4128ba`, cover-feedback cast-name fix at `17808ef`.
**Preserved:** Superhero-Netorare-Parody #355 `e84b6122`, #363 `23b7f084`,
#364 `270150dc`; unchanged.

## Governing intention

Previous episodes established engine-aware instruments, autonomous feature
development, managed gameplay investigation and temporal control. This episode
advanced to **systemic** development: constructing and investigating
relationships among persistent game systems that generate evolving player
experiences.

The selected experiential direction was **distributed tactical responsibility
and persistent build development**: Job identity, build expression, party
composition, companion assistance, counterplay and progression should relate,
not merely coexist.

The question was not "how do we make the Castellan harder or longer?" It was:

> How should different player configurations distribute and fulfill the
> tactical responsibilities presented by the same encounter?

## Inherited evidence and the selected direction

Episode 17 established that the Castellan's tactical experience depended on
party configuration:

- the default party defeated the boss before its second Rupture;
- the Acolyte support configuration lost the player;
- Vanguard + Eira reached the later Rupture but produced no companion cover;
- the first-cast interrupt gave 4 s, while accepting the cast and breaking
  Stability outside gave 2 s;
- the x0.2 guard made the vulnerability window the damage phase; x0.5 could
  become a race.

Three directions were evaluated:

| Direction | Verdict | Reason |
| --- | --- | --- |
| A. Universal counterplay | Reject as reward universalism | Giving every Job an equivalent interrupt/cover would erase the attention-pattern differences the Job corpus requires. The universal **fallback** (accept and reposition, or break Stability) is retained. |
| B. Distributed tactical responsibility | Adopt | Matches the canonical party model and Job Identity Floor. The runtime already distributes Tank/Support/DPS behavior; what was missing was truthful coverage and a persistent laboratory. |
| C. Composition-responsive counterplay | Reject for encounter state | Scaling boss health, damage, targeting or cast timing to the party would make the composition comparison meaningless and hide the uncovered-responsibility lesson. Composition may change the **answer mix**, not the encounter's rules. |

The selected shape was B plus two constraints: a bounded universal survival
fallback, and a read-only coverage derivation that communicates uncovered
responsibilities rather than forbidding them.

An independent systemic architect challenged the initial plan to "fix the
later-cast/cover loop" by scheduling a guaranteed second lesson. The runtime
fact was that the default party never reaches the later Rupture on the
interrupt-first route, so the loop was unobservable before it was unfixable.
But an unheld accept-first run later showed the later cast is reachable at
18.2 s without any pacing change. The pacing change was therefore **not
implemented**: it would have encoded the architect's prediction against newer
evidence. The interrupt-first high-DPS kill remains a legitimate skip.

The architect also found that `can_cover_interrupts()` excludes SUPPORT Jobs,
so the only composition that reached the later cast in Episode 17 (Vanguard +
Eira Acolyte) could not cover by design. The missing cover was an
uncovered-responsibility observation, not broken cover AI. A proposed
emergency Repulse gate was not added; the existing Acolyte kit already has
Repulse, and the supported fix was truthful coverage feedback, not a new
universal cover.

## What was constructed in Atlas

### Party responsibility coverage

`game/scripts/debug_hud.gd` adds a read-only `PartyCoverage` line derived from
the live party seats. It shows:

- composition: for example `You Vanguard | Eira Ranger | Sigrid Vanguard`;
- interrupt seats and companion cover seats;
- cleanse, recovery, Stability pressure and hold/protect coverage;
- the universal fallback: accept the Rupture or break Stability.

Cover is not a role label. A companion counts only when it is AI-controlled,
has an interrupt tool and belongs to a Tank or DPS-Disruption Job. The player is
never listed as companion cover. A Support companion is not listed as cover;
the support control shows only the player under interrupt, which is the
operational truth for autonomous cover.

The later-cast companion notice now names a companion that can actually cover,
or prints `NO COMPANION COVER - interrupt or accept the Rupture`. The 60%
notch remains the encounter's timing cue; the party qualifier comes from the
party.

The surface is advisory: no new bar, hotkey, gate, resource or auto-action.

### Build legibility

`game/scripts/progression/progression_hud.gd` now shows the equipped Core with
its quality band, the selected Job discipline and the contextual imprint by
name. Previously it showed only an imprint count, so an earned build was not
visible as a build.

### Isolated progression laboratory

`game/scripts/dev/dev_scenario_bootstrap.gd` adds persistent-profile
parameters to the existing development scenario:

| Parameter | Meaning |
| --- | --- |
| `profile=<dev-id>` | Stable named profile under `user://dev-scenarios/profiles` |
| `profile_reset=1` | Delete that named profile on first open, then recreate |
| `progression=record` | Permit a real encounter completion to write to the isolated profile |
| `prepare=causeway` | Record the four pre-Castellan milestones through the normal service |
| `core=<hearthsteel\|warden\|wayfinder>` | Equip an owned Core |
| `imprint=riftbound` | Adapt the earned imprint after the first clear |
| `discipline=<id>` | Persist a Job discipline |

The lab reuses `ProgressionService` and `ProfileStore`; there is no second save
system, reward path or schema. Preparation calls `record_encounter_completed`
for `pack.approach`, `pack.bridge`, `pack.courtyard` and `pack.elite`. The
Castellan clear is ordinary encounter completion.

Isolation and reset rules:

- every development scenario opens a disposable `dev-*` profile before the
  Causeway loads; live profiles are restored on failure;
- `progression=record` requires an isolated profile; a dev scene that opted in
  still refuses to write after the live profile is restored;
- `profile_reset` requires an explicit profile id and deletes only that
  profile's primary, backup, temp and lock artifacts;
- F10 combat reset preserves the developmental history; only first-open
  `profile_reset=1` deletes a trajectory;
- `use_isolated_profile` reset is atomic and reloads; a failed delete does not
  leave stale in-memory state;
- `ProfileStore.delete_profile` clears the lock, so a crash-left lock cannot
  make the recreated profile silently non-durable;
- F9 reloads the isolated profile from disk.

### Correctness fixes found by the laboratory

- `EncounterDirector` now requires the last enemy to be defeated before
  recording completion. Scene teardown, F10, retry and death no longer award a
  false Castellan first clear.
- Development progression is suppressed by default and refuses a non-isolated
  profile.
- `_fail` suppresses progression before restoring the live profile.
- Freed strike sources in `line_strike.gd` and `area_strike.gd` are guarded;
  the full journey is console-clean.

## Managed investigation evidence

All runs used the actual OhMyGame desktop, daemon, preview, playtest IPC and
`game_use open visible:true` at 1280x720. Runtime source revision `4ece38a`,
`sourceDirty=false`. Build identity:

- `index.html` `CBC919E4FCE16D6053AC0D176A2EE5FA4AE403D32B94793970187E4FF9A6B57A`
- `index.js` `33C94CB3175F3333B82E2A3BE5E8E86F77986F0AA2042B1631F6367A4E5BB6BA`
- `index.pck` `BA39F538A632635B8B327E59EAA390E60363B4444BC059F11C421C1B2C70BF46`
- `index.wasm` `FC74679E3B97F76878947FCD4FBE1268CBFA6188182A2E33BBC3F5DC9BFA57D0`

### Vanguard direct: `dev-trajectory-a`

Prepared Causeway profile, Wayfinder Core, Counterguard, Riftbound. The player
accepted the first cast, moved out of the strike and returned. Stability broke
outside the cast for 2.0 s. The later Rupture arrived at index 2 with grace 0.60
and `INTERRUPT / STABILITY`; Sigrid's Disrupting Arrow covered it for 4.0 s and
the boss died.

The profile moved from revision 6 (Attuned 7, Rooted 4/5) to revision 7
(Mastered 10, Connected 5/5, History 3, 100 Gold / 5 Ore), then revision 8 with
Riftbound applied to the Wayfinder Core. F9 reload preserved revision 8. F10
began a second run on the same profile and retained the build.

This was the first app-managed run in which a companion actually covered a
later Rupture.

### Acolyte full party: `dev-trajectory-b`

Player Acolyte / Steward, Eira Ranger, Sigrid Vanguard, same preparation. The
first cast was accepted. The party broke Stability at 9.1 s and 15.1 s and
killed the boss before the later Rupture. The profile still earned Mastered 10,
Connected, History 3 and Riftbound (revision 9 after the imprint).

This is a different route through the same encounter: Stability pressure, not
a companion interrupt, resolves the boss. It is not a failed Vanguard run; it
is a composition with a different answer mix.

### Unheld default party: `dev-trajectory-d`

`pause=none`, full Vanguard party, player idle, no cast hold. The first cast
completed and the party broke Stability for 2.0 s. The later Rupture began at
18.2 s; Sigrid interrupted it for 4.0 s and the boss died.

This is the decisive pacing check. The later cast is reachable on the default
route when the player accepts the first cast, without a development pause and
without composition scaling. The earlier "default party always skips the later
cast" claim was an artifact of the interrupt-first, high-damage route.

### Support control: `party=support`

`Party: You Vanguard | Eira Acolyte`; `Cover -`; no cover-capable companion.
This is the intentional uncovered case. The HUD states the missing cover and
the player keeps the interrupt and the fallback.

## Progression findings

- `prepare=causeway` produced the canonical pre-Castellan state through normal
  commands: Attuned 7, Rooted 4/5, Wayfinder owned/equipped, 80 Gold / 4 Ore.
- The Castellan clear produced Mastered 10, Connected 5/5, History 3, one
  contextual unlock, 100 Gold / 5 Ore.
- `adapt_equipped_item` applied Riftbound Mastery to the equipped Wayfinder
  Core. Active modifiers became role-resource gain 1.12, Stability 1.25 and
  interrupt bonus 8.0, while damage and damage taken stayed 1.0.
- Reload preserved the revision, imprint and modifiers. A combat reset did not
  award the encounter. An explicit reset recreated the prepared trajectory
  without touching another profile.
- The managed runs did not isolate the imprint's decision-level effect:
  composition pressure and the player's own Stability tools were not controlled
  separately. The Riftbound build is proven persistent and visible, not proven
  to change a chosen answer.

## Independent review and revisions

- **Systemic architect (pursue, narrowed).** Recommended a scheduled second
  lesson, a truthful cover cue, an optional Acolyte Repulse gate and a coverage
  surface. The scheduling recommendation was rejected by newer evidence (the
  unheld accept-first route reaches the cast). The Repulse gate was not added.
  The truthful cue and coverage surface were implemented.
- **Progression architect (bounded).** Confirmed the lab design but found four
  soundness defects: a false clear on scene teardown, a missing
  `is_isolated_profile()` guard, a non-atomic reset and a lock left behind by
  deletion. All were fixed and tested; the state print was widened, and the
  earned-but-unapplied state is printed before the imprint is applied.
- **Temporal pack reviewer (revise, retain declared).** Found three overclaims
  in `temporal-gameplay-investigation.json`: "cannot" instead of "is not
  reliably investigable", "a hold during the action preserves neither" when
  A/B did observe the real rewards, and "consequences" for a C run whose cover
  branch did not resolve. The pack was revised with narrower claims, corrected
  conditions, a `learned_from` hold relation, a revision constraint and a
  stronger ceiling. It remains `declared`; it was not promoted or merged into
  the reviewed methodology pack.
- **Fresh beneficiary.** Retrieved the reviewed pack and confirmed it contains
  no systemic, composition or progression claims. It distinguished
  investigator-side temporal reachability from player-side route opportunity,
  identified the capability/reachability confound, and proposed the lesson now
  preserved in `systemic-game-development.json`. It also corrected its own
  initial reading of the 60% notch as a cover promise: the shipped HUD notice is
  capability-aware; the unconditional notch is only a timing cue.

## Semantic retrieval and preserved understanding

The fresh beneficiary's retrieval log covered all nine lessons and eight
observations in the reviewed OhMyGame pack, plus six Atlas knowledge packs. It
found no systemic or progression claims to apply directly. Applicability
judgments:

- `lesson:defining-mechanic-needs-opportunity`: applies, adapted per
  composition and beat.
- `lesson:investigation-needs-temporal-opportunity`: applies to method;
  capability from held runs, reachability from unheld runs.
- `lesson:tests-do-not-establish-experiential-fulfillment`: applies strongly;
  the coverage cue is not comprehension.
- `lesson:isolated-mechanic-correctness-is-not-feature-quality`: applies,
  governing.
- `lesson:assistance-preserves-the-decision`: applies to the first cast; the
  later cover is a delegated safety net, not the defining decision.
- `lesson:runtime-evidence-is-revision-bound`: applies; runs span revisions.
- `lesson:godot-evidence-layers` and
  `lesson:separate-engine-findings-from-transferable-responsibility`: apply.

The preserved systemic pack is
`.sensemaking/knowledge/systemic-game-development.json`. Its central
methodological lesson is:

> Reachability and capability are separate variables. A controlled party chosen
> to make a beat reachable can remove the very capability the beat is meant to
> test.

It also preserves the relational-quality lesson, the capability-cue lesson, and
the two Episode 18 observations. All claims are `declared` or `observed`, with
conditions, counterevidence and ceilings. No claim is promoted to reviewed
truth or owner-ratified guidance.

## OhMyGame capability outcome

No new OhMyGame product capability was warranted. The existing
`game_use open visible:true` path, `inspect`, `act`, `capture`, `close` and
`engine_observations` covered scenario entry, real input, console markers,
captures and build identity. The game owns scenario parameters, profile
isolation, reset semantics, state printing and persistence; the app does not
need to understand Atlas Jobs, Sagas or profile schema. This is a deliberate
boundary, not an omitted capability.

The retained OhMyGame outcome is documentation and semantic knowledge: the
consumer-owned scenario contract now includes a persistent-profile laboratory,
and the evidence shows the existing instrument can carry a systemic
investigation across gameplay sessions without new app code.

## Terminal assessment

The bounded mission is satisfied:

1. A coherent systemic relationship exists among Jobs, party composition,
   companion assistance, counterplay and progression: invariant demands,
   derived coverage, Job-specific answers and a universal fallback.
2. Two meaningfully different configurations were investigated: Vanguard
   direct with a companion cover, and Acolyte support with Stability pressure;
   an uncovered support control and an unheld default route bound the claims.
3. Warden–Castellan supports distinguishable routes, not only different
   numbers.
4. The isolated progression laboratory permits authentic persistent
   consequences without touching live saves.
5. Actual mutations, save/reload, combat reset and explicit profile reset were
   exercised.
6. A persistent consequence was investigated: the Riftbound/Wayfinder build is
   applied, visible and reload-stable. Its decision-level effect remains the
   next responsibility.
7. Atlas improvements were constructed as a reviewable candidate.
8. OhMyGame's existing capabilities were exercised; no new app capability was
   materially necessary.
9. Runtime and progression observations carry source, build, profile, scenario
   and action provenance.
10. Prior methodological understanding was retrieved and evaluated by a fresh
    beneficiary.
11. Independent review findings were reconciled, including the rejection of
    the scheduled-second-lesson recommendation.
12. Durable outcomes are preserved in Atlas docs/captures, this pilot, the
    knowledge packs and receipts.

## Limitations

- No human playthrough, motion study or readability measurement. The coverage
  line, `NO COMPANION COVER`, the build panel, `LOCKED` and the 60% notch are
  rendered and tested, not understood by a player.
- The managed trajectories are controlled scenario runs. The unheld run is
  unheld but has an idle player; it is not a natural first-journey sample.
- The Riftbound build's decision-level effect is not separated from composition
  pressure. A build-only comparison is the clean next test.
- The Acolyte full party did not reach the later cast in this run; its route is
  Stability pressure. This is a route difference, not proof that every Acolyte
  party cannot reach the later cast.
- The support party lacks cover by role composition. That is intentional and
  legible, not a viability guarantee.
- The later 2 s cast cancel remains contract-only.
- Companion disciplines are not applied by the runtime; the coverage surface
  must not imply them.
- The full verifier was not completed in the inherited environment; focused
  smokes and the full journey were run directly.
- The official Godot plugin Web export defect remains separate; the consumer
  static preview is the supported development path.

## Next developmental frontier

The strongest next responsibility is **deeper systemic buildcraft**, beginning
with a build-only comparison in the isolated progression laboratory: hold the
composition, encounter and player route constant; exercise the player's
Stability tools with and without Riftbound Mastery; determine whether the
earned build changes the chosen answer rather than only the numbers. That is
the cleanest remaining test of "progression creates new possibilities."

If that comparison shows a decision-level difference, the next frontier is
persistent companion development or multi-Saga developmental progression, where
an earned capability changes a later encounter's answer mix. If it does not,
the next responsibility is the build system's opportunity structure, not more
encounter content.

## Artifacts

- Atlas systemic implementation:
  `docs/implementation/distributed-tactical-responsibility.md`
- Atlas captures and transcript:
  `docs/assets/systemic-investigation/evidence-log.md`
- Atlas Castellan candidate:
  `docs/implementation/castellan-branded-opening.md`
- OhMyGame temporal knowledge:
  `.sensemaking/knowledge/temporal-gameplay-investigation.json`
- OhMyGame systemic knowledge:
  `.sensemaking/knowledge/systemic-game-development.json`
- Receipts:
  `.sensemaking/receipts/2026-11-28-systemic-game-development-v1.session.yaml`,
  `.sensemaking/receipts/2026-11-28-systemic-game-development-v1.query.yaml`
- Atlas PR #96 at `17808ef` (runtime evidence at `4ece38a`; systemic docs and
  captures at `a4128ba`)
