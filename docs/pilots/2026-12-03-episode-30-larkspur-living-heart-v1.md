# Episode 30 — Larkspur: The Living Heart of Lantern Vale

**Pilot type:** beneficiary episode; Long-Horizon Autonomous Game Development v2.  
**Atlas candidate:** `feat/episode-30-larkspur-civic` at code tip `20ebefa`,
docs pin `e71ec5c`, based on Episode 29 `0b6a66b`/code `71e03bb` and canonical
`main@6aa20c8e`. Local only; not pushed, merged, published or adopted.  
**OhMyGame:** starts at `dev` `74f4e183` (Episode 29 merged); this pilot and its
knowledge/receipts are merged through a reviewed PR.

## Working foundation

Episode 29 ended with one coherent Atlas candidate: the Causeway return visit,
the Silent Archive reading room, and the four fair copies arriving at the
Causeway. Its final code `71e03bb` passed the full exact-head verifier. Episode
30 branches from the docs pin `0b6a66b`.

The older draft stack, `integration/first-journey-development` (`869f755`), the
remembered-road branch, Episode 26 `94ad1bb`, Episode 27 `3acbd12`, Episode 28
`ada60b2`/`49cb02d`, PR #93–#96, and the Tide House, Lantern Keep, Cinder Coast
and Superhero candidates are preserved. The older Larkspur worktree at
`3e549e3` was inspected but not merged; it is not the Episode 29/30 foundation.

## Why the Morning Circuit appeared broken

The six stations were real `Area3D` areas. Native input and the rendered
harness showed L/K working through proximity: the full six-station circuit can
be walked with WASD key events and completed 6/6, with the Renewal Yard choice
reversible and revisits not double-counting.

The failure was in the managed Episode 29 player bridge. Its `key` command sent
an `InputEventKey` with `pressed = true` and never sent a release. The first L
worked; the key then stayed down; every later L/P/F1 press had no new
`just_pressed` edge. `tests/probe_ep30_stuck_key.gd` reproduces it exactly:

```text
OLD_HEARTH count=1 pressed=true
OLD_RENEWAL count=1 pressed=true
AFTER_RELEASE_TAP count=2
```

The Episode 30 bridge uses a real tap (press, three frames, release), rejects a
new action while one is active, and releases on disconnect. Both fresh players
pressed L repeatedly without a stall. The game also had genuine presentation
defects: a default "Larkspur Hearth Commons" title outside the Hearth, a clipped
fixed card, a loaded 0/6 counter, and (found by the second fresh player) an outer
station sign just outside the 8×7 trigger plus a stale card after leaving a
station. The final code fixes those: 9×9 station triggers include the signs, the
card resets on leaving, a visited station gets a small "noticed" mark, and the
counter is visible only at the Hearth.

## What the existing place was

The first fresh player (agent, prepared save) reached four of six: Hearth
Commons, Creature Yard, Wayhouse Gate, Teaching Terrace. The second reached five
of six, adding Renewal Yard; the Vale Overlook sign did not trigger until the
final sign-area fix. Both found:

- **Hearth Commons** felt lived: the second loaf held for the night watch, the
  child with bowls, the steward's three requests, and Sigrid's "They are already
  working. We do not have to authorize the morning."
- **Teaching Terrace** was the strongest existing writing: Roadwarden and
  Archive accounts of the same flood disagree about credit and the signal team
  while agreeing about survival. The disagreement is the content.
- **Creature Yard** made the Brambleback's six-foot check and unsynchronized
  Chimewing calls concrete.
- **Wayhouse Gate** tied a Causeway closure to medicine, fittings, copies and
  feed.
- **Renewal Yard** offered a real axle/awning priority; the second player used
  and reversed it.
- The loop still read as walk into a radius → L → read a fixed bottom card; the
  other spaces remained mats with a sign and capsules; the camera/card often hid
  the avatar and lower ground; F1/P/V and the capability-choice line remained
  limited.

These are agent observations, not human evidence.

## The development selected

One coherent civic-development set, selected from the actual place:

1. **Hearth Commons as a working morning hub.** A table with bread, bowls and
   kettle; a fire and pot with steam to the table's left; a cook, a child with
   bowls, an elder mending, a porter with a route cart, and the existing steward
   at the board; a board with notices; a Causeway route slip and an Archive
   request that appear only when those Histories exist; two repair tags that
   reflect the Renewal priority.
2. **Renewal Yard as visible work.** A neutral front bench and back queue rack
   before a choice (`FRONT BENCH: OPEN`, `QUEUE: BOTH REPAIRS`), then the chosen
   axle or awning under the work lamp while the other waits; a mender, an
   apprentice, a tool rack and state-linked signs. The choice stays
   session-local and reversible.
3. **Wayfinding and voluntary framing.** Stone paths from a central plaza; six
   readable station signs; a central morning directory; lamps, stalls and
   crates; a Hearth-only counter; "Larkspur — Morning" default; "places
   noticed"; and a small "noticed" title suffix after a visit.

The Hearth board, the Renewal bench and the paths/signs are inseparable: the
Hearth names the Menders' queue, the Renewal bench embodies the priority, and the
wayfinding makes both discoverable.

## Relationship to Episodes 28 and 29

- The Causeway route slip and road-board entry appear only when
  `CAUSEWAY_ROAD_RELIT` is active. The slip is a message; the road account itself
  remains one of the four copies delivered at the crossing in Episode 29.
- The Archive request appears when `ARCHIVE_READERS_RETURN` is active; the
  crossing-copies wording additionally requires `SHARED_COORDINATION`. With only
  the Archive, the Hearth says the crossing route is not open yet. It never
  claims the four copies arrived at Larkspur.
- The Renewal priority is the session-local circuit choice; it changes the
  workshop, Hearth tags and Hearth dialogue, then resets on reload.
- Companion lines, History, Hearth and world-consequence authorities are read,
  not duplicated. No profile field, service, currency, quest, reward, settlement
  XP or shipment inventory was added.

## Evidence

- `PACKAGE_16_LARKSPUR_LIVED_EXPRESSION_SMOKE_OK`.
- `EP30_LARKSPUR_CIVIC_SMOKE_OK`: prepared History, actual L/K key events, six
  stations, Renewal reversibility, Hearth route/Archive text, outer Overlook sign
  inside the trigger, card reset, no double-count, no profile write.
- `EP30_LARKSPUR_INPUT_CIRCUIT_OK visits=6 renewal=repair.teaching_awning`:
  rendered prepared-state traversal with WASD/L/K; eleven selected captures.
- `EP30_LARKSPUR_TRAVEL_OK`: legitimate V travel Causeway → Larkspur → Causeway;
  three captures.
- Two fresh-player sessions: eight captures at four-of-six (pre-final HUD) and
  eight captures at five-of-six (pre-final sign/card); the second exposed the
  Overlook sign/trigger and stale-card defects. Both agent evidence. The final
  code enlarges the six station triggers to 9×9 so the outer signs are inside,
  resets the card on leaving, and adds a small "noticed" marker; neither fresh
  session was rerun on that revision.
- Full exact-head verifier at final code tip `20ebefa`: `VERIFY_OK`, clean
  worktree, including Package 16 and the Episode 30 civic input smoke.
- Manifests verify against committed blobs.

## Criticism and revision

- **Creative critic:** PARTLY LIVED. The Hearth and Renewal are authored and
  stateful, but the other four stations remain mats/panels and the frame remains
  HUD-first. Blocking issues: stale companion lines on station arrival and
  "road account received"/single-saga overclaim. Both fixed; the final re-check
  at `9eea192` closed them. The critic accepted the other four mats and the large
  card as Episode 30 scope limits and recommended no new increment.
- **Engineering critic:** SOUND WITH CONDITIONS after fixing the Package 16
  regression and the neutral Renewal bench. It also found the fire split, the
  floating child/porter, and the bridge's missing busy/disconnect guard; all
  fixed. It noted the Archive-only branch and rendered fit are covered by
  inspection/captures rather than a fully separate test.
- **Second fresh player** found the Overlook sign trigger and stale title; the
  final 9×9 trigger, card reset and "noticed" suffix fix those. This was a real
  game defect, not an instrument defect. The creative critic's final re-check at
  `20ebefa` closed both UX fixes; the engineering critic's final pre-fix verdict
  was SOUND WITH CONDITIONS, and the final code additionally passes the full
  verifier.

## What remains limited

The scene is still a low-poly blockout with capsule citizens and primitive
props. Only Hearth Commons and Renewal Yard received material work; Teaching,
Creature, Wayhouse and Overlook remain existing dialogue panels over mats. The
card is large, though it fits and the counter is no longer persistent. The fresh
sessions are prepared-state agent evidence and predate the final sign/card
revision; no human, audio, accessibility, ordinary-play recognition or canonical
adoption claim is made. F1/P/V and the capability-choice line remain limited in
this scene (V travel itself is harness-verified).

## Next frontier

The strongest next developmental responsibility is **Mossbell — sustenance,
stewardship and the living region**, after recovering its actual ordinary-life
and Infinite Hunger authorities. Larkspur now has a working civic hub and a
visible repair practice; Mossbell should not become a food producer for a
regional economy. Human qualification and canonical adoption remain separate.
No Mossbell construction was performed in Episode 30.

## Launching the candidate

Open `H:\GithubRepositories\atlas-ep30` in Godot 4.7.2 and run
`res://game/larkspur_commons.tscn`. For the prepared civic state and captures:

```text
H:\GithubRepositories\atlas-midgard\.tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --path . --script res://tests/play_ep30_larkspur_circuit.gd
```

For the six-station contract:

```text
... --headless --path . --script res://tests/smoke_ep30_larkspur_civic.gd
```

The captures are under `docs/assets/ep30-larkspur-civic/`,
`ep30-larkspur-travel/`, `ep30-fresh-player/` and `ep30-fresh-player-2/`.

## Provenance

| Artifact | Revision |
| --- | --- |
| OhMyGame start | `74f4e183` (Episode 29 merged) |
| Atlas Episode 29 | code `71e03bb`, docs `0b6a66b` |
| Atlas Episode 30 code | `20ebefa` (`feat/episode-30-larkspur-civic`) |
| Atlas Episode 30 docs | `e71ec5c` |
| Episode 30 pilot | `ba192e09` (this branch before knowledge/receipts) |
| Final verification | `VERIFY_OK` at `20ebefa`, clean worktree |
| Civic captures | `atlas-ep30/docs/assets/ep30-larkspur-civic/` (11) |
| Travel captures | `atlas-ep30/docs/assets/ep30-larkspur-travel/` (3) |
| Fresh sessions | `atlas-ep30/docs/assets/ep30-fresh-player/` (8) and `ep30-fresh-player-2/` (8) |
| Headless contracts | `smoke_ep30_larkspur_civic.gd`; Package 16 |
| Input/travel harnesses | `play_ep30_larkspur_circuit.gd`; `play_ep30_larkspur_travel.gd` |
| Instrument diagnosis | `probe_ep30_stuck_key.gd`; `ep30_player_bridge.gd` |

The Atlas branch is local and unpushed. OhMyGame `dev` receives this pilot,
the two new knowledge claims/relations and the two receipts through PR #58.

## Decision trace

| Decision | Alternatives | Warrant | Outcome |
| --- | --- | --- | --- |
| Branch from Episode 29 | Older Larkspur worktree; draft combat stack | Episode 29 is canonical-main-based and has the evolving region; older work is preserved but incompatible | Selected |
| Treat the interaction failure as instrument first | Rebuild station input | Native/rendered path works; old bridge never releases L | Fixed bridge + actual-input tests |
| Build Hearth Commons first | Every station; Overlook first | Hearth is the arrival and the existing coordination point; six mats needed a center | Selected |
| Renewal bench second | Another building; another dialogue panel | Existing reversible choice lacked visible work; Hearth already names the Menders' queue | Selected |
| Add paths/signs/directory | Leave discovery to the HUD | Fresh players walked past stations; the sign/trigger mismatch was real | Selected |
| Hearth-only counter | Persistent 0/6; remove entirely | Preserves verification without making the walk a checklist | Selected |
| No new persistence | Settlement XP/shipment inventory | The relationships are the value; existing authorities suffice | Selected |
| Fix Overlook sign/card after fresh evidence | Accept as instrument friction | The sign was outside the trigger; the stale title was real | Fixed |

## Stop reason

The bounded mission is complete. The Episode 29 foundation was recovered and
preserved; the interaction cause was separated into instrument (press-only
bridge) and real presentation/trigger defects; the six stations were exercised
through actual input; one coherent civic development was selected and
constructed; two fresh sessions and independent criticism drove revisions; the
final candidate is reproducible and the remaining human limits are explicit. A
third Larkspur increment was not warranted: the other four stations and the
larger panel are accepted scope limits, and the next responsibility is Mossbell.

**Claim ceiling:** one local Atlas candidate; one civic-development set; eleven
civic captures, three travel captures and two eight-capture fresh sessions;
actual-input and headless contracts; `VERIFY_OK` at final code tip `20ebefa`;
no human, audio, production-animation, ordinary-play recognition or canonical
adoption. The 9×9 trigger now reaches the spawn, so the game opens on the Hearth
card; the other four stations remain panels over mats.
