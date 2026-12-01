# Episode 27 — Autonomous developmental consolidation v1

**Date:** 2026-12-01
**Status:** Episode 27. A bounded Atlas Midgard consolidation. The standing
PartyCoverage line was reproduced as a nominal-composition promise, corrected to
a capability/readiness representation, and verified through a headless contract
and rendered prepared-state captures. The Episode 26 Archive Relay was
investigated for purpose, availability, tactical value and lifecycle; the
current Silent Archive station is rejected from the consolidation and preserved
as the historical candidate. No game is published and no human qualification is
claimed.

**OhMyGame:** `ThorStarlord/ohmygame`, `dev` at
`2ebd213bc142ce52a0596bcb878bad1ddddf627d` at the start of the episode.
**Atlas Midgard:** canonical `main` `5aab42d`; PR #96 at `4787d53`; Episode 26
candidate `94ad1bbd116f65fe648a713cf4735adf210deba6` on
`feat/archive-relay-consequence` (gameplay/test `2fb455c`, evidence content
`a1a10df`), stacked on #96. Episode 27 consolidation
`3acbd12` on `feat/episode-27-consolidation`, based on `4787d53`; code
`ac67858`, docs/evidence `3e52415`, review response `8f6cbd8`, reconciliation correction `3acbd12`.
**Investigation branches (local, not pushed):** `investigate/episode-27-tactics`
at `d6dc553`; `investigate/episode-27-coverage` at `380fc3b`.
**The Tide House:** gameplay `4bfb18b`; docs/tag `ad31296f` /
`episode-25-candidate`; fresh-player evidence `2429582` on
`docs/episode-26-fresh-player`; preserved, not modified.
**Lantern Keep:** `18cb573` / `episode-22-candidate`; preserved.
**The Cinder Coast:** tag `episode-23-candidate` at `b4f0caa`; protocol correction
`6a9cceb`; experimental, adoption deferred.
**Superhero-Netorare-Parody:** PRs #355/#363/#364; preserved.

## Resume boundary

OhMyGame `dev` was `2ebd213b`, the Episode 26 merge. No Episode 27 artifacts
existed. The systemic pack had 52 claims and 124 relations; the Episode 26 query
and session receipts were valid. Atlas canonical `main` was `5aab42d`, PR #96 was
`4787d53`, and the Episode 26 candidate was `94ad1bb` on
`feat/archive-relay-consequence`. The Tide House, Lantern Keep, Cinder Coast and
Superhero candidates were preserved as recorded.

The owner authorized **Autonomous Developmental Consolidation v1** with full
autonomy and full delegation inside a bounded mission: resolve the remaining
Atlas developmental responsibilities, allow the game and its creative intention
to determine what should be constructed, and do not subordinate product value to
methodological demonstration.

## What was actually done

1. Recovered OhMyGame, Atlas, PR #96 and Episode 26 candidate continuity.
2. Read the Episode 26 pilot, methodological critic, prospective analyst,
   engineering review, prospective record and reconciliation.
3. Independently reproduced the standing PartyCoverage defect at `94ad1bb` with
   a read-only harness (downed, recharging, focused, out-of-range, AI-disabled,
   zero-stamina states).
4. Recovered the Atlas preparation/availability chain, the Silent Archive and
   Infinite Hunger encounter structures, Chronos suppression, remembered-place
   consequences, and the First Journey post-ending loop.
5. Ran two independent investigations of the Archive Relay: a read-only design
   analysis of first-run, return-visit and cross-Saga purpose, and a headless
   tactical matrix (70 runs plus follow-ups) of relay targets, companion cover,
   manual preservation and no-cover parties.
6. Confirmed at runtime that the Episode 26 station is visible, ready and
   target-selectable in a Chronos historical context while the Archive Intel
   modifier is suppressed.
7. Built a clean consolidation candidate from `4787d53` containing the
   PartyCoverage correction, its tests and rendered evidence, and the relay
   disposition analyses. The relay station is not in the consolidation.
8. Preserved the Episode 26 branch exactly at `94ad1bb`; preserved canonical
   `main`, PR #96, and every unrelated candidate.
9. Obtained an independent engineering critique of the consolidation and
   preserved its findings.
10. Recorded the pilot, receipts, knowledge changes and proposal validation in
    OhMyGame; no human qualification and no canonical Atlas adoption.

## Responsibility selection

The mission named five candidate responsibilities: readiness-aware
PartyCoverage, Archive Relay creative purpose, strategic applicability,
player-facing recognition, and candidate consolidation. They were verified
against actual repository state rather than implemented as a backlog.

| Candidate | Actual warrant | Selection |
| --- | --- | --- |
| Readiness-aware PartyCoverage | Reproduced false promise in six readiness states; existing predicate authority available | **Selected and executed** |
| Archive Relay creative purpose | Current placement has no first-run purpose; return-visit has no designed motive; cross-Saga unsupported for the relay | **Selected as investigation and disposition; station rejected** |
| Archive Relay strategic applicability | Default party auto-covers every observed cast before the relay; no-cover benefit is small insurance | **Investigated; not a meaningful decision** |
| Player-facing recognition | Station label exists, but the preparation description is dead text and the 0.4 s preserve rule has no cue; no unspoiled player run was possible without new instrumentation | **Investigated; recognition not established** |
| Candidate consolidation | PartyCoverage repair plus a defensible relay disposition | **Selected and executed** |

The selection was responsibility-first: the concrete truthfulness defect and the
repository's own unresolved preparation responsibility determined the work. The
methodological lessons were used as resources, not as selection criteria.

## Responsibility A: readiness-aware PartyCoverage

### The defect

The standing line at `4787d53`/`94ad1bb` printed:

```text
Response: Interrupt You, Sigrid | Cover Sigrid
```

It was built from a seat/job/kit scan and refreshed only on party/loadout/profile
signals. The in-encounter cover notice used
`can_cover_interrupts(hostile): bool`; the standing line did not. The independent
read-only reproduction at `94ad1bb` observed:

| State | Standing line | `can_cover_interrupts(live hostile)` | Displayed promise |
| --- | --- | --- | --- |
| ready | `Cover Sigrid` | true | truthful at that instant |
| Sigrid health 0 | `Cover Sigrid` | false | false |
| Sigrid cooldown 4 s | `Cover Sigrid` | false | false |
| Sigrid FOCUS elsewhere | `Cover Sigrid` | false | false |
| Sigrid 80 m away | `Cover Sigrid` | false | false |
| Sigrid stamina 0 | `Cover Sigrid` | true, but `JobRuntime.can_use` false | predicate over-promise |
| Sigrid AI disabled | stale `Cover Sigrid` | false | false until a party signal |
| support party | `Cover -` | Eira not cover-capable | truthful |

The investigator also showed that a naive substitution of
`can_cover_interrupts(nearest_hostile())` would be untruthful: no hostile means
false, and the predicate omits the stamina/resource cost gate. The predicate is
necessary but not sufficient for a "can execute now" claim.

### The correction

`PrototypeCompanionController` now exposes:

- `interrupt_ability_id()` — the single role-to-cover-ability mapping.
- `interrupt_readiness(hostile = null)` — target-independent readiness (ability
  ownership, AI, alive, tactics, focus command, cooldown, interrupt power, and
  the executor's own `JobRuntime.can_use()` cost gate) plus range applicability
  when a hostile is supplied.
- `can_cover_interrupts(hostile)` delegates to that predicate, so the cover
  notice and the standing line share one authority.

The HUD Response line now reads:

```text
Response: Interrupt-capable You, Sigrid | Cover eligible Sigrid
```

and changes to `Cover unavailable Sigrid: down`, `: recharging N.Ns`,
`: AI off`, `: focused elsewhere`, `: no stamina`, etc. The line is re-derived
every 0.25 s. The capability layer names answers the party can actually use: the
player's manual interrupt or a companion's role-mapped cover ability. Eira's
Acolyte Repulse carries interrupt power but has no AI branch and no player
command, so it is not presented as an interrupt answer. The cover layer names
only role-mapped cover companions and reports target-independent readiness.
Range stays encounter-specific: the standing line reports the readiness it can
evaluate without a hostile, and the existing cast-time notice continues to use
the full predicate including range. The fallback line was also qualified: it now
says "accept the cast, or interrupt / break Stability when the cast allows it",
so it no longer promises Stability for the opening Castellan Rupture
(`INTERRUPT ONLY`).

The correction does not add a new combat authority, ability, signal, resource or
save field. It uses the existing companion runtime, the existing
`JobRuntime.can_use` cost/cooldown gate, and the existing encounter notice.

### Evidence

- `atlas-ep27-consolidation` code `ac67858`, docs/evidence `3e52415`.
- `tests/smoke_party_responsibility_coverage.gd`: ready, downed, recharging,
  zero-stamina, focus-elsewhere, out-of-range-predicate, AI-disabled and support
  states, plus a live forced Castellan Rupture that checks the in-encounter
  notice changes from `NO COMPANION COVER` at zero stamina to
  `can interrupt RUPTURE` when stamina is restored; `PARTY_COVERAGE_OK`.
- `tests/play_party_coverage_states.gd`: four rendered 1280×720 states in the
  ordinary Castellan scene/HUD; captures at
  `docs/assets/party-coverage/00`–`03`; `PARTY_COVERAGE_PLAY_OK`.
- `docs/assets/party-coverage/independent-reproduction.md` preserves the
  independent read-only reproduction.
- `docs/assets/party-coverage/SHA256SUMS` verifies all four committed PNGs from
  the committed blobs (4/4).
- Focused regression subset observed in this session: 16 contracts exit 0,
  including combat, encounters, cast telegraph, party, multi-Saga, telemetry,
  first-playable scene, companion identity, second-scene, Castellan/Warden
  encounters, Riftbound, Guardian build, dev scenarios and Warden protection.
  The independent critic re-ran five of the sixteen and observed the same
  results.
- `smoke_ability_feedback` exits 1 at the consolidation base and at the
  unmodified `4787d53` and `94ad1bb` baselines (`assistance feedback lost the
  companion` / `lost the effect`); it is pre-existing, not introduced by this
  change.

## Responsibility B: the Archive Relay

### What the current design is

With Archive Intel active and effective, the Silent Archive station commits one
charge to the Cantor's Null Chorus or the Herald's Absolute Stillness. The chosen
cast still begins and telegraphs; after 0.4 s the relay cancels it, consumes the
charge and emits `RELAY PRE-EMPT`. A manual interrupt inside the window cancels
the pre-empt and preserves the charge. The other cast keeps its normal answers.
The charge resets per expedition and is retained if the chosen encounter
completes without firing.

### Availability

Archive Intel requires `hearth.skald_archive` at CONNECTED = five restored
domains. The fifth domain is the Herald milestone, and the Cantor is a physical
prerequisite. Both relay targets are therefore already dead before the
preparation is selectable. The first-run player never sees the station; the only
reachable use is re-entering the present Silent Archive and replaying the Saga.
The preparation's `description()` text is not called by any runtime UI, so the
Hearth/Ledger never explains the relay.

### Purpose analysis

The read-only analysis (`docs/analysis/2026-12-01-archive-relay-purpose.md`)
found:

- **First-run preparation: not supported.** The acquisition chain makes it
  impossible in ordinary play.
- **Return-visit mastery: partially supported as a route/presentation, not as
  mastery/development.** Re-entry and re-fighting are possible, but replay awards
  no progression, no objective asks for a Silent Archive return, and the only
  explicit revisit instruction is Chronos, where present-day preparations are
  suppressed.
- **Cross-Saga preparation: partially supported for the modifier, not for the
  relay.** The 1.15 modifier is live across present-day Lantern Vale, including
  Infinite Hunger. The station is hardcoded to the Silent Archive and has no
  hook in another Saga.
- **Preservation or rejection: revise (retarget) or defer/reject the current
  station.** As placed, it does not satisfy Episode 20's "later Saga decision"
  responsibility because the "later" decision is in the same, already-mastered
  Saga.

The analysis's strongest alternative was to retarget the consequence to Infinite
Hunger's Harvest Keeper and Regent casts as a forward cross-Saga payoff. Episode
27 did not execute that retarget: it would be a new construction responsibility,
not a consolidation, and it needs its own prospective record and tactical
evidence.

### Chronos lifecycle

At `94ad1bb`, `_archive_intel_prepared()` never consults `ChronosSession`. A
mastered profile with Archive Intel active shows a visible, ready, target-
selectable station in a Chronos historical context while `Combatant` suppresses
the 1.15 modifier. Episode 27 confirmed this at runtime:

```text
MOD_HISTORICAL stability_damage_multiplier = 1.0
STATION_VISIBLE=true
STATION_READY=true
STATION_TARGET_SELECT={ "ok": true, "target": &"cantor", "spent": false }
```

This contradicts the Package 15 boundary that present-day regional support is
suppressed inside Chronos historical contexts. It is a defect of the preserved
candidate, not of the consolidation, which excludes the station.

### Tactical value

The headless tactical matrix (`docs/analysis/2026-12-01-archive-relay-tactical-verdict.md`,
70 runs plus follow-ups) found a decisive runtime fact: in the actual default
party Sigrid is a **Ranger**, not a Vanguard. `PartyController._ready()` equips
her as `job.ranger`; her interrupt is Disrupting Arrow (16 m, 6 s cooldown, 5
stamina, interrupt 60), not Shield Bash (2.2 m). At cast start she was 6.1-8.5 m
from the caster.

| Observation | Result |
| --- | --- |
| Relay-armed default-party runs | relay spent **0/19**; Sigrid interrupted every observed signature cast in 0.02-0.17 s, before the 0.40 s window |
| Natural Herald, default, with/without relay | Absolute Stillness interrupted by Sigrid; 7.32-7.33 s; Player 100, Eira 68, Sigrid 90; identical |
| Natural Cantor, default | Cantor died 3.07-3.28 s; Null Chorus never fired |
| No Sigrid, Herald, no relay | Absolute Stillness completed 1.88 s; 28 damage + party Hush; Player end 72; 17.12 s |
| No Sigrid, Herald, relay→Herald | pre-empt at 0.40 s; 0 damage from that cast; Player end 76; 16.28-16.30 s; relay spent 3/3 |
| No Sigrid, Cantor, relay→Cantor | pre-empt at 0.38-0.40 s; no Hush; no measured combat effect (Player 100); Cantor target is a no-op in the observed matrix |
| Retarget sequence | Cantor cleared unspent, re-target Herald, Herald pre-empted; charge retained and re-targetable |
| Manual interrupt +0.2 s | legal, cast interrupted 0.22-0.28 s, charge preserved |
| Manual interrupt +0.5 s | relay already fired at 0.40 s; charge spent |

Category: **cosmetic/strictly dominated in the default party; low-value insurance
in a no-cover party; no observed meaningful target commitment.** The intended early-vs-late
trade-off did not materialise in the observed matrix because the Cantor cast was
a no-op there and the unspent charge could be re-targeted. The manual-preserve mechanic is
mechanically real but dominated by Sigrid's automatic cover and has no in-game
cue.

The matrix covers Silent Archive only. A later-Saga retarget was not built or
tested; it remains a separate construction responsibility. Episode 27 did not
establish that it would create a decision, and it could face the same
default-party redundancy if companion cover still answers the cast. The tactical
harnesses live on the local investigation branch `investigate/episode-27-tactics`
at `d6dc553`, not at `94ad1bb`; the verdict document preserves the method and
observed values, and the raw run JSONL was not committed.

### Disposition

**Reject the current Silent Archive station from the Episode 27 consolidation.
Preserve the Episode 26 branch exactly at `94ad1bb`. Defer the forward cross-Saga
retarget as a future responsibility, not as Episode 27 construction.**

The rejection is not based on insufficient investment or unproven strategic
diversity alone. The current placement has no first-run purpose, no designed
return motive, no cross-Saga hook, a Chronos lifecycle contradiction, and no
observed meaningful target decision in the matrix. A return without a progression
reward can still be experientially valid; the rejection rests on the observed
choice not being meaningful (the Cantor target was a no-op in the matrix, the
charge was re-targetable, and the default party's cover answered first), not on
the absence of a reward. Preserving the branch keeps the mechanism and evidence
available; carrying an unresolved, redundant station into the consolidation
would manufacture product surface without a purpose.

## What was constructed

The consolidation candidate `feat/episode-27-consolidation` at `3acbd12`, based
on `4787d53`:

- `game/scripts/runtime/companion_controller.gd` — readiness split and cost gate.
- `game/scripts/debug_hud.gd` — truthful capability/readiness line and refresh.
- `tests/smoke_party_responsibility_coverage.gd` — expanded contract.
- `tests/play_party_coverage_states.gd` — rendered prepared-state harness.
- `docs/assets/party-coverage/` — captures, evidence log, independent
  reproduction, manifest.
- `docs/analysis/2026-12-01-archive-relay-purpose.md` — purpose analysis.
- `docs/analysis/2026-12-01-archive-relay-tactical-verdict.md` — tactical verdict.
- `docs/implementation/episode-27-consolidation.md` — consolidation note.

The candidate does not contain the Archive Relay station, scene node, enemy
hooks, tests or evidence. Canonical `main` `5aab42d` and PR #96 `4787d53` are
preserved. The candidate is stacked on the unmerged draft stack; it is not
canonical product state.

## Independent review

An independent engineering critique reviewed `4787d53..d50c4d4`, the changed
code, the tests, the evidence manifest and the relay disposition. Its findings
and the candidate response are recorded in
`docs/pilots/2026-12-01-episode-27-consolidation-v1.engineering-critic.md`. The
review was read-only; it did not edit or commit. The response `8f6cbd8` (with
the repinned manifest at `7ac1a2b`) removed Eira from the interrupt answer line,
removed the unreachable out-of-range reason from the standing line, added a live
forced-Rupture notice test for the cost gate, qualified the fallback line,
removed the relay-origin HUD helper and priority change, and narrowed the relay
traceability and retarget claims. A separate reconciliation critique then found
stale Eira references in the evidence log, the pre-response knowledge pin, the
session receipt's `end_ref`, and residual probe/retarget claims. Correction
`3acbd12` fixed the log and added the negative Eira assertion; the knowledge and
receipt corrections are in the OhMyGame commits. Remaining acknowledged gaps: no
human readability, no `no_resource`/`tactics_disabled` cases, no player-entry
readiness predicate, and no live-cast assertion that the standing line and
notice agree for every readiness dimension. The engineering verdict was SOUND
WITH CONDITIONS and the reconciliation verdict was RECONCILED WITH CORRECTIONS;
the named corrections were applied.

The archive-purpose analysis and the tactical matrix were independent
investigations. They did not coordinate with each other or with the primary
agent's selection. They agreed that the current station has no first-run purpose
and no meaningful target decision, and that the default party's companion cover
already answered every observed signature cast.

## Methodological understanding

This episode used accumulated understanding without making it the objective.

- **Responsibility-first selection.** The readiness defect and the repository's
  own unresolved preparation responsibility determined the work. The analyst's
  smaller recommendation was selected once it was independently reproduced, not
  because it was smaller, and the relay was rejected once its purpose and
  tactical value failed, not because it was ambitious.
- **Recognition versus nominal capability.** The corrected line distinguishes a
  seat that possesses an interrupt ability from one that is currently eligible
  and from an event that actually occurred. The predicate is necessary but not
  sufficient: the cost gate had to be added, and range remains encounter-specific.
  The first draft also had to drop Eira's Repulse from the answer list: kit
  ownership without an AI or player route is not an answer, and listing it would
  have recreated the nominal-composition defect in a different column.
- **Availability timing.** A preparation unlocked after the relevant content can
  change a replay state but not a first-run decision. The relay's acquisition
  chain made its claimed first-run consequence impossible; the acknowledgement
  must be structural, not a documentation caveat.
- **Insurance versus strategic expression.** A one-use automatic pre-emption can
  be intelligible insurance, but it is not a demonstrated choice. In the default
  party it was strictly dominated by existing companion cover; in a no-cover
  party it prevented one cast and changed end health by 4. Calling that
  "strategic expression" would overstate the evidence.
- **Preparation-led versus execution-led agency.** The relay's preparation-led
  commitment was appropriate in form, but the automatic pre-emption removed the
  tactical response without creating a later decision. The manual-preserve path
  was real in a headless contract and practically timing theatre without a cue.
- **Contextual reuse.** Archive Intel's numeric modifier already crosses Sagas;
  the relay does not. Cross-Saga applicability is not a property of a
  preparation's name; it needs an actual station, cast hook and context.
- **Deliberate rejection.** Rejecting the current station is a successful
  consolidation outcome. The mechanism is preserved; the product does not carry
  an unresolved, redundant feature merely because it was built.

These are bounded observations from one beneficiary, one scene family and one
agent. They do not establish a general method or causal transfer.

## Knowledge preserved

The systemic pack was updated from 52 claims / 124 relations:

- `observation:ep27-atlas-consolidation` — the PartyCoverage reproduction and
  correction, the relay availability/purpose/tactical/Chronos findings, and the
  preservation/rejection disposition, with explicit claim ceilings.
- `observation:ep26-archive-relay-consequence` — provenance metadata repaired
  from the intermediate docs commit `eac49ec` to the actual gameplay/test revision
  `2fb455c` (final candidate `94ad1bb`); the historical statement is not rewritten.
- `lesson:capability-cues-must-match-capability` — the observed correction is
  added to its evidence and its revisit condition is updated; the lesson now has
  an implementation outcome, not only a disclosed gap.
- `lesson:preparation-needs-a-reachable-later-commitment` — the same-Saga
  post-completion condition and the cross-Saga requirement are added from the
  Episode 27 finding; the lesson remains a necessary-condition synthesis, not a
  sufficient-condition law.
- Three relations connect the Episode 27 observation to the capability-cue and
  preparation lessons, and the preparation lesson to the party-cover /
  dominant-answer condition. There is no separate recognition lesson; the
  capability-cue lesson carries that distinction.

The supported semantic proposal check validates the changed pack. The proposal
check validates schema, paths and endpoints; it does not establish semantic
truth. Knowledge-count growth is not a success criterion; the Episode 27
observation is added because it changes the reuse conditions of existing claims,
not because an episode is expected to add claims.

## What this establishes

- The standing PartyCoverage line falsely promised cover for downed, recharging,
  focused, out-of-range and cost-starved companions at `94ad1bb`; an AI-disabled
  companion's line stayed stale until a party signal.
- The corrected line derives capability and target-independent readiness from the
  same readiness predicate as the in-encounter notice, evaluated without a
  hostile; the notice evaluates it with the live cast. It includes the executor's
  cost gate and updates on ordinary readiness changes.
- The four rendered states show the corrected line in the ordinary Castellan HUD.
- The Archive Relay is unavailable before both of its targets are dead; its only
  reachable context is a present-context replay; it has no cross-Saga station;
  and its station is not suppressed in Chronos while the modifier is.
- In the runtime default party, Sigrid's Ranger cover interrupted every observed
  signature cast before the relay fired; the relay was cosmetic there and
  low-value insurance without her.
- The current Silent Archive station is rejected from the consolidation; the
  Episode 26 branch and evidence are preserved.
- Canonical Atlas `origin/main`, PR #96, the Tide House, Lantern Keep, Cinder Coast and
  Superhero candidates are preserved.

## What it does not establish

- No human comprehension, enjoyment, fairness, accessibility, audio or adoption.
- No human readability of the corrected PartyCoverage line; the rendered states
  are prepared-state, and the states other than ready are forced.
- No claim that the standing line is complete: the player entry and the
  Cleanse/Recovery/Stability/Hold entries remain composition potential.
- No claim that "eligible" guarantees range or that the companion AI will always
  choose the interrupt; the notice predicts eligibility and
  `assistance_performed` reports the event outcome.
- No unspoiled player recognition of the Archive Relay station; no human target
  preference; no full ordinary replay; no co-op run.
- No balance or win-rate claim for the relay; the tactical matrix is headless,
  idle-player, fixed-placement, one scene and one party, with constructed
  forced-cast and no-cover cells.
- No claim that a cross-Saga retarget would be fun, legible or non-trivializing;
  it was not built or tested.
- No causal claim that the accumulated understanding produced the correction or
  the rejection; the repository evidence and independent reproductions did.
- No canonical Atlas adoption. The consolidation is a local stacked candidate.

## Limits

- One Atlas scene for the rendered coverage evidence (Castellan); no Silent
  Archive or Mossbell rendered coverage evidence.
- The tactical matrix used natural and forced-cast cells; the Cantor's natural
  cast occurrence is a knife-edge (6.717 s kill vs ~7.2 s scheduled cast), and the
  earlier Episode 26 rendered run observed it with a different walk-in.
- The purpose analysis is source inspection; the Chronos condition was confirmed
  in a pilot-recorded runtime probe, and the probe harness/output is not
  committed.
- A later-Saga retarget was not built or tested. The tactical matrix is Silent
  Archive only; no Infinite Hunger retarget evidence is part of this episode.
- No unspoiled Atlas player investigation was possible without new interactive
  instrumentation; the mission did not authorize a generalized instrumentation
  campaign.
- The engineering critique is read-only and bounded; it did not run the full
  verifier or a full playthrough.
- The `smoke_ability_feedback` failure is pre-existing at the base; it is not
  repaired here.
- The consolidation is stacked on the unmerged PR #96 draft, not canonical
  product state.

## Next frontier

The strongest next developmental frontier is **a forward or return development
design that creates a real decision**, not this station. Two candidate shapes,
to be selected only with their own evidence:

1. **Cross-Saga preparation consequence** in a later Saga whose encounter design
   genuinely pressures party cover, with a preparation that is available before
   the relevant cast, a recognizable commitment, and a non-trivializing
   consequence. The Archive Intel retarget is one hypothesis, not a selected
   design.
2. **Present-day return development** with a motive: a post-completion state in
   which a restored place asks the player to return and the preparation changes
   the possibilities there. Chronos cannot carry present-day preparations under
   the current rule, so this needs a designed present-context loop, not a reuse of
   the historical context.

The controlled methodological transfer study and long-horizon autonomous game
development remain future opportunities, not gates for this construction. Human
qualification remains outstanding where human experience is the claim; it is not
fabricated here.

## Artifacts

- **OhMyGame:** this pilot, the engineering-critic report, the updated systemic
  knowledge pack, the Episode 27 query and session receipts, and the proposal
  check result recorded in the session receipt.
- **Atlas Midgard:** consolidation `feat/episode-27-consolidation` at `3acbd12`
  (code `ac67858`, docs/evidence `3e52415`, review response `8f6cbd8`, manifest
  `7ac1a2b`, reconciliation correction `3acbd12`), based on `4787d53`;
  `docs/implementation/episode-27-consolidation.md`,
  `docs/assets/party-coverage/` (four captures, evidence log, independent
  reproduction, `SHA256SUMS`), `docs/analysis/2026-12-01-archive-relay-purpose.md`,
  `docs/analysis/2026-12-01-archive-relay-tactical-verdict.md`; local
  investigation branches `investigate/episode-27-tactics` at `d6dc553` and
  `investigate/episode-27-coverage` at `380fc3b`.
- **Preserved:** canonical Atlas `origin/main` `5aab42d`; PR #96 `4787d53`; Episode 26
  candidate `94ad1bb` on `feat/archive-relay-consequence` (gameplay/test
  `2fb455c`, evidence `a1a10df`); Tide House gameplay `4bfb18b`, tag
  `ad31296f`, fresh-player evidence `2429582`; Lantern Keep `18cb573`; Cinder
  tag `b4f0caa` / protocol `6a9cceb`; Superhero #355/#363/#364.

## Decision trace

| Decision | Alternatives | Warrant | Authority | Outcome |
| --- | --- | --- | --- | --- |
| Correct PartyCoverage | Leave it; only relabel | Reproduced false promises in six states; existing predicate authority | Full local delegation | Implemented, tested, rendered |
| Use a readiness split with the cost gate | Naive nearest-hostile predicate; capability-only relabel | No target outside a cast; predicate omits cost; need capability/readiness separation | Full local delegation | Readiness + range split; cost gate uses `JobRuntime.can_use` |
| Investigate the relay before changing it | Keep it; change availability first | No first-run purpose known; Episode 26 left purpose unresolved | Full local delegation | Purpose, tactical and Chronos investigations |
| Reject the current station | Retain with Chronos fix; retarget to Infinite Hunger | No first-run purpose; weak return motive; 0/19 default-party spend; no real commitment; the retarget is a separate untested construction | Full local delegation | Excluded from consolidation; branch preserved |
| Build the consolidation from `4787d53` | Revert the relay from `94ad1bb` | Clean candidate without an unresolved feature; preserve historical branch | Full local delegation | `3acbd12` on `feat/episode-27-consolidation` |
| Keep canonical `origin/main` untouched | Merge the stack | #96 is an unmerged draft; mission forbids merging to `main` | Explicit constraint | `5aab42d` preserved |
| No human claim | Inflate prepared-state evidence | No human run; rendered states are prepared/forced | Explicit constraint | Human qualification remains outstanding |

## Stop reason

The terminal conditions were met within the mission's scope: the Atlas
developmental boundary was recovered; the readiness-aware PartyCoverage finding
was independently reproduced, corrected and verified; the Archive Relay's
purpose, availability, tactical value, lifecycle and recognition were
investigated; the current station was explicitly rejected from the consolidation
while the historical candidate was preserved; consequential player-facing and
mechanical findings were reconciled; and all human-dependent and canonical-
adoption claims remain unqualified. The remaining work is a new forward or
return development design, which is not Episode 27 construction.
