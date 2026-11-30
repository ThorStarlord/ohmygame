# Cross-genre autonomous game construction v2: The Tide House

**Date:** 2026-11-30
**Status:** Episode 24. A new standalone game, **The Tide House**, was conceived,
constructed, played, reviewed and retained as a complete local candidate at
code `52e4293`, with design/evidence at `05370e01` and the final capture
not published and has not been human-qualified. The previous beneficiaries —
Atlas Midgard, Lantern Keep, The Cinder Coast and Superhero-Netorare-Parody —
remain preserved.

**OhMyGame:** `ThorStarlord/ohmygame`, `dev` at
`09f201be879a55f03cd7590f5f7925d7e1972770` (Episode 23 merged, PR #47).
**New game:** `H:\GithubRepositories\the-tide-house`, local standalone project;
no remote and no public release.
**Lantern Keep:** `18cb573` / `episode-22-candidate`; Cinder `b4f0caa` /
`episode-23-candidate`; both preserved.
**Atlas Midgard:** `5aab42d`; PR #96 draft `4787d53`; preserved.
**Superhero-Netorare-Parody:** #355/#363/#364; preserved.

## Resume point and owner decision

The latest repository boundary was the merged Episode 23 documentation at
`09f201be` (PR #47). The Cinder Coast was retained as an experimental second
watch with definitive adoption deferred; its human qualification remained
outstanding. No Episode 24 artifacts existed.

The owner then authorized **Cross-Genre Autonomous Game Construction v2**: an
original game whose gameplay grammar differs materially from Atlas Midgard and
Lantern Keep. The owner explicitly separated this mission from Lantern Keep's
adoption decision: the Cinder's human gate remains in force, but it is not a
repository-wide prohibition on constructing a different game.

The owner's preferred exploratory direction was a spatial puzzle adventure,
with the concept and engine still to be selected. Full autonomy was granted
for ordinary reversible creative, design, architectural and engineering
decisions, including one new standalone local game project.

## Concept exploration and selection

Three credible directions were compared:

| Direction | Experiential proposition | Why not selected |
| --- | --- | --- |
| **Narrative strategy** | Character, interpretation and consequence | Closest to the existing decision-and-consequence grammar; easier to reproduce Lantern Keep's choice shape |
| **Compact real-time simulation** | Pressure, adaptation and systems | Higher risk of becoming an action game or a UI simulation; harder to keep a 15–25 minute authored journey coherent |
| **Spatial puzzle adventure** | Direct movement, environmental understanding and transformation | **Selected** |

The selected concept is **The Tide House**: a side-view cutaway of a
half-drowned house. The player is the last tide-reader, recovering three brass
plates and setting the tide engine before the survey boat reaches the reef.

The choice was warranted by the difference in the player's central
responsibility. Lantern Keep asks the player to allocate three workers across
six authored nights and manage resource totals. Atlas asks the player to make
combat/protection decisions. The Tide House asks the player to read a place:
where the water is, where the crate is, which door is slung to which tide, and
how one room's state changes another. The game has no workers, no daily
assignment, no resource counter, no combat, no damage, no build, and no
procedural levels.

## Experiential identity

- **Role:** a tide-reader; a caretaker of a measuring house, not a hero.
- **Register:** quiet, salt-weathered, curious, elegiac.
- **Central enjoyment:** recognizing the house's relationships and using them.
- **Rhythm:** enter, observe, make one change, watch the house respond, find the
  new route.
- **Theme/mechanics:** water is memory and pressure; raising it opens the high
  shelf and closes the dry path; lowering it reveals the floor and strands the
  crate.
- **Development:** traverse → understand → manipulate → reinterpret →
  synthesize.
- **Culmination:** set the engine, open the sea gate, climb through the
  flooding house, and leave on the survey boat.
- **Avoided:** combat, health, resource counters, worker assignment,
  procedural content, inventory management, dialogue trees, timers, fail
  states, metagame progression and a generalized campaign framework.

## Construction

The game is a zero-dependency static Web project:

| Path | Purpose |
| --- | --- |
| `index.html`, `styles.css` | Entry, HUD, dialogs, responsive and reduced-motion rules |
| `src/engine.mjs` | Level, movement, water, crates, latches, plates, save validation, ending |
| `src/render.mjs` | Canvas cutaway, water, objects, player, rain, dust, title/ending art |
| `src/main.mjs` | Input, view loop, dialogs, checkpoints, audio wiring |
| `src/audio.mjs` | Synthesized WebAudio ambience and interaction sounds |
| `tests/engine.test.mjs` | 16 tests including the complete three-plate journey |
| `serve.mjs` | Dependency-free static launcher |

The house has five levels: Observatory, Library, Kitchen, Cellar and Tide
Engine. The east stair is the only dry vertical route. The sea valve cycles
three tides: low (basement), half (cellar) and high (kitchen). The three plate
puzzles are:

- **Salt Plate, Salt Cellar:** push the crate onto the brass pressure plate; the
  counterweight latches the cellar door; the crate settles into the recess and
  the player climbs over it to the plate.
- **Kitchen Plate:** push the kitchen crate beside the high shelf; leave; set
  high tide; return; swim to the crate; climb it; step onto the shelf.
- **Library Plate:** set the half tide; the library door is slung to the middle
  reading; walk through to the plate.
- **Finale:** set the three-socket engine in the basement; the sea gate opens;
  the house floods; climb to the observatory and board the survey boat.

The game also includes checkpoint saves after each plate (`R` restores the last
checkpoint; the title offers Continue), a non-leading human evaluation
protocol, keyboard-complete dialogs with inert backgrounds, a mute control,
reduced-motion support, and a 740×360 layout check.

## Evidence exercised

**Managed journey** through OhMyGame `game_use` at 1280×800, session
`06f741b2-5ca8-4e70-ac91-b22b1924a8f5` (reopened from the bridge startup
session `7344240a-2dbf-40f2-a7af-173f715fd004`):

1. Title → Begin.
2. Observatory, low tide.
3. Salt Cellar: push crate, latch the door, collect Salt Plate (1/3).
4. Kitchen: position the crate beside the shelf.
5. Tide Engine: turn the valve to high tide.
6. Kitchen: swim to the crate, climb it, collect Kitchen Plate (2/3).
7. Tide Engine: turn the valve to half tide.
8. Library: walk through the half-tide door, collect Library Plate (3/3).
9. Tide Engine: set the engine; the sea gate opens; the house floods.
10. Observatory: board the survey boat; **The House Lets Go**.

The managed journey reached the ending with all three plates and high tide.
The evidence captures are in `H:\GithubRepositories\the-tide-house\docs\evidence/`.

**Browser checks** on the same final code:

- Note dialog opens, is focusable, and closes with Escape.
- Pause dialog opens and resumes.
- The Salt Plate checkpoint saves; reload offers Continue; Continue resumes in
  the Salt Cellar with the plate preserved.
- `R` returns to the last plate.
- Ending removes the save; Return to title has no Continue and no stale prompt.
- 740×360 has no page overflow; HUD and prompt remain usable.
- 1024×768 touch emulation shows the pad and pause button; 320×568 portrait
  shows the landscape hint.
- Arrival shows the east-stair hint and ladder bracket; the Salt Cellar door
  renders across both blocking tiles with the latch conduit; the library
  partition and open/closed HALF TIDE door are visible; plates are named.
- No browser runtime errors were recorded.

## Consequential reconsiderations

**The water surface is not a floor.** An early playable allowed the player to
float at the surface and step directly onto the kitchen shelf, bypassing the
floating crate. The final rule keeps the player in the water volume; the crate
is the only way to climb out beside the shelf. This turned the kitchen from a
tide switch into a spatial preparation puzzle.

**The cellar crate locks into its recess.** The latched crate originally could
be pushed down the corridor, moving the cause-and-effect object to the stair.
The final crate settles onto the plate and cannot be pushed farther; the player
climbs over it. This keeps the cellar readable and makes the return route use
the climb affordance.

**The engine is in the basement, not the observatory.** The final task is an
ascent through the flooding house, not a dial in the room where the player
arrived. This gives the finale a spatial shape and makes the early descent pay
off.

**The rooms were brightened after the first playable.** The initial cutaway was
too dark to read the furniture and the player. Room-specific temperature,
sconces, a larger player silhouette, and a brighter interior made the house
legible without losing the storm.

**Touch controls are gated by actual touch capability.** A browser check showed
the touch pad on a desktop-width headless window. The final UI gates on
touch/coarse input, works on wide tablets, includes pause, and shows a landscape
hint instead of a cramped pad in portrait. Keyboard remains the primary path.

**First-player legibility pass.** The partial experiential report exposed
affordance problems that the mechanical tests could not: the library's blocking
surface did not read as the visible arched window, the Salt Cellar's two-tile
door was drawn as one tile, room subtitles repeated a global tide line, plates
read as decoration, and pushing a crate was not taught. The final build draws a
library partition with a framed HALF TIDE door, draws the cellar door across
both blocking tiles with a latch conduit, names the plates, gives rooms their
own subtitles, highlights the east stair, teaches the push in help and in the
contextual prompt, adds dashed proximity rings, raises HUD contrast, and adds a
polite live region for room/tide/plates/door state. These corrections were
checked in the browser and the managed journey was recaptured at `52e4293`; they
are not a fresh experiential validation.

**No timer, no death, no fail state.** The house is a puzzle, not a survival
test. R restores the last plate; the player can always retry a crate placement.

## Methodological transfer

The supported semantic retrieval at OhMyGame `09f201be` returned the prior
authored-journey, mastery, capability-context, choice-consequence, presentation
and persistence claims. The applicability judgments for The Tide House are:

| Prior claim | Judgment | Reason |
| --- | --- | --- |
| `lesson:finite-authored-games-can-value-mastery-without-replay-diversity` | **Adapt** | The Tide House is a single authored puzzle; it does not promise replay diversity. The distinction between a complete journey and a replayable systems game applies, but there is no second-watch claim to test. |
| `lesson:strategic-expression-needs-contextual-alternatives` | **Reject for this game** | The Tide House is not a strategic-expression game; it has one authored solution. Importing choices or builds would weaken it. |
| `lesson:capability-value-is-context-relative` | **Adapt** | The crate's value changes with water level and position; the concept transfers as a spatial affordance, not as a build capability. |
| `lesson:contextual-stewardship-needs-choice-consequences` | **Not applicable** | There are no stewardship choices or resource alternatives. |
| `lesson:presentation-constraints-are-gameplay-constraints` | **Confirm** | The water surface, shelf height, player silhouette, room temperature and HUD readability are gameplay constraints. The first playable's dark scene and water-surface bypass were real presentation/rule defects. |
| `lesson:runtime-evidence-is-revision-bound` | **Confirm** | The managed journey and browser checks were recaptured at `52e4293` after crate-lock, water-surface, brightness, touch and first-player legibility changes. |
| `lesson:tests-do-not-establish-experiential-fulfillment` | **Confirm** | Sixteen engine tests and a full journey establish rules and route completion, not human comprehension, enjoyment or accessibility. |
| `lesson:persistence-validation-needs-cross-field-invariants` | **Adapt** | The new game has checkpoint saves; the validator now rejects out-of-bounds players, wall positions, duplicate crates, finale saves without all plates, and ending saves without an ending. |
| `lesson:culmination-needs-a-decision-not-only-a-check` | **Reinterpreted; experiential effect unassessed** | The Tide House's culmination is an authored spatial ascent, not a final provisioning check; the engine set changes the house state and the player must traverse the consequence. It is consequence-bearing, not decision-bearing; whether it satisfies is a human question. |
| `lesson:preparation-gates-need-explicit-consequences` | **Adapt** | The half-tide door is a spatial state condition, not a chosen watch; the crate-beside-shelf setup is spatial preparation. The lesson transfers as a state dependency, not as a confirmation of the watch mechanism. |

The largest actual transfer was **judgment**, not a solution: the prior lessons
helped identify that a second context or a new mechanic is not enough, and that
the game's presentation and rules must be tested against each other. The
engine, all art and all audio were newly developed for this context.

## Independent reviews

**Engineering critic — retain with named fixes; fixes reconciled.** The critic
inspected the candidate around `b8f4464`, ran the 12-test suite and syntax
checks, and independently found a blocker and several consequential issues:

- **Ending save contract:** the ending path removed the save and then
  `saveNow()` wrote the finale checkpoint back. Fixed: ending skips/removes
  persistence; browser final check shows `localStorage` null and Return to title
  with no Continue.
- **High-tide cellar bypass:** the pressure door was one tile at y=16; at high
  tide the player could swim over it at y=15 and collect the Salt Plate without
  the latch. Fixed: the door spans y=15–16; a regression test blocks the
  swim-over until the latch.
- **Finale valve:** the valve still cycled tide after the sea gate opened.
  Fixed: the finale locks the valve and `cycleTide`/`setTide`; test added.
- **Touch/small screens:** wide touch devices lacked controls; 320×568 clipped
  the title and overlapped controls. Fixed: touch is gated by actual
  touch/coarse pointer, includes pause, and is tested at 1024×768; the compact
  title is scrollable and a landscape hint replaces the cramped portrait pad.
- **Stale prompt/toast and mute focus:** hidden screens kept stale text, and the
  mute re-render moved focus. Fixed: prompt/toast are cleared on hidden screens;
  mute labels update in place without re-focusing.
- **Rules/API edges:** `roomAt` floor rows, `setTide` upper-room teleport,
  pre-rail kitchen saves, ending HTML injection and malformed URL handling were
  fixed; the cellar/rail/water invariants now have tests. The one-way kitchen
  rail is drawn as a brass strip.

The critic also noted the evidence package was stale and lacked an action log;
the final evidence is now pinned to `52e4293`, includes the managed action
script, browser journey and save logs, legibility captures and capture hashes.
Residual limits: no automated browser test suite, no human evidence, and the
portrait phone is a fallback notice rather than a supported orientation. The
engineering critic's full source and browser coverage was on `b8f4464`; the
review fixes at `3ef8d3c` and the first-player legibility fixes at `52e4293`
were checked by the final tests, browser runs and managed journey, not by a
second exhaustive engineering review.

**Fresh Sensemaking beneficiary — bounded yes; retain, do not overclaim.** The
beneficiary read the pilot, knowledge pack, game source and evidence and ran
the semantic query; it could not complete a fresh playthrough because the shared
managed bridge and app failed, and it had already read the source, so it
explicitly did not claim blind-player evidence. Its judgment:

- The gameplay grammar is **materially different**: spatial state, water as a
  volume, crate positioning, pressure/tide doors, traversal and an ascent
  finale; not a Lantern worker/resource reskin or an Atlas combat game.
- The difference is **portfolio-relative**, not genre invention; the game is a
  conventional small spatial puzzle in game-history terms.
- The journey is **functionally complete but experientially thin**: one route,
  one ending, three puzzles, one strong “aha” (the floating crate), a fixed
  ending and no human qualification. “15–25 minutes” and “satisfying” are design
  intentions, not measured claims.
- The strongest transfers were **methods and judgment** (revision-bound
  evidence, full-journey tests, corrupt-save validation, presentation-as-
  gameplay, reachability vs capability, rejecting combat/economy/build
  imports); transfer was not causally measured.
- Its recommendation: retain as a complete local cross-genre candidate, do not
  publish, and put **human qualification first**—Cinder/Lantern and The Tide
  House—then choose **cross-game methodological development**, not autonomous
  production, long-horizon development or multi-beneficiary allocation.

**Experiential review — partial, not closed.** An independent critic played
through the managed window until the bridge failed in the Tide Engine, then
continued on the static build. It did not complete the game: no plates were
collected, the tide stayed low, and it did not reach the ending. While
recovering the dead bridge it opened a temporary route script, so some intended
sequencing was spoiled. Its report is therefore onboarding and legibility
evidence, not a full experiential verdict. It praised the cutaway identity, the
water-as-place conceit and the note writing, and found: the library's actual
blocker did not read as the visible arched window; the Salt Cellar latch and
its two-tile door were hard to confirm; pushing a crate was not taught; plate
symbols read as decoration; room subtitles repeated a global tide line; the HUD
"Salt" label did not map to "The Cellar"; interaction radii felt small; the
east stair was easy to fumble; and some text and plates were low-contrast. It
could not assess the ending, audio, pacing or human accessibility.

The final build responds to those concrete findings: a visible library
partition with a framed HALF TIDE door; a two-tile Salt Cellar door with a brass
conduit from the pressure plate; named plates; room-specific subtitles; an
east-stair arrival hint and bracket; a push prompt and help line; dashed
proximity rings for nearby interactables; higher HUD contrast; and a polite live
region describing room, tide, plate count and cellar-door state. These were
checked in the browser and the managed journey was recaptured at `52e4293`.
They are targeted corrections, not a fresh experiential validation. No human or
independent full-playthrough claim is made.

## OhMyGame capabilities and limitations

**Used:** project registration, General Web preview, managed `game_use` open /
inspect / act / press / capture, visible playtest window, and the existing
external MCP bridge. The game was exercised in the ordinary managed window.

**Not used:** Design/Asset Canvas, paid media generation, publishing, plugin
releases, remote repositories, cloud services. The art direction is fully
procedural; no paid generation or new credentials were used.

**Limitations observed:**

- The running OhMyGame app did not pick up a manually registered project record
  until it was restarted. The project record, `.ohmygame/settings.json`, and
  `ohmygame.json` were prepared before the restart; after restart `list_projects`
  and `open_project` worked. This is a headless project-registration workflow
  limitation, not a game defect.
- A shared managed bridge is one session. Concurrent reviewers need separate
  playtest sessions; the evidence journey was moved to its own session.
- The managed session captures are agent evidence; they do not establish human
  readability, enjoyment, accessibility or audio quality.

No OhMyGame product-code change was warranted by this game; the existing
preview and `game_use` path were sufficient.

## Final creative disposition

**Retain The Tide House as a complete local cross-genre candidate; do not
publish; preserve the previous beneficiaries; defer definitive adoption and
human-qualified claims.** The game is a complete short authored journey with a
materially different gameplay grammar, a working managed path, a clean final
save contract and an evidence package. It is not a validated product,
human-qualified experience, genre invention or standing production program.
The Episode 22 and Episode 23 candidates remain untouched; the Cinder human gate
remains outstanding.

## Limits

- One authored solution and one ending; no exhaustive crate/tide state search.
  The plate order has some freedom, and solution tolerance was not exhaustively
  bounded.
- One managed full journey at `52e4293` and one browser save/continue/ending
  path; not exhaustive coverage.
- Agent evidence only: no human playtest, human accessibility audit,
  screen-reader pass or audible verification. The independent experiential
  review was partial, did not reach the ending, and was partly spoiled by a
  route script; it is onboarding evidence, not a full experiential verdict.
- The game is a static Web preview, not a native package or public release.
- One game, one genre slice; no claim of domain-general design truth, repeatable
  autonomous production or causal transfer.
- 320×568 portrait is a fallback notice; the game is landscape-first.

## Next frontier

**Human qualification first.** Run the existing non-leading protocols for the
retained Lantern Keep/Cinder watches and for The Tide House, then record
first-minute understanding, route, confusion, time, device/input, keyboard
operation, 1280×800 and 740×360, reduced motion, mute and ending response.
Human qualification is the gate for adoption and for any claim that the games
are experientially complete.

**After that gate, cross-game methodological development is the strongest
construction frontier.** The portfolio now spans Atlas combat/build,
Lantern/Cinder worker/resource/choice and Tide House spatial puzzle. A bounded
comparison can test what transferred, what was re-derived, what was rejected and
whether the method improved decisions. Do not choose autonomous creative
production, long-horizon game development or multi-beneficiary allocation on the
strength of one small game; do not start a standing production program.

## Artifacts

- **The Tide House:** `H:\GithubRepositories\the-tide-house`, code
  `52e4293`, docs/evidence `05370e01`, tag `episode-24-candidate`; local only.
- **Evidence:** `docs/evidence/` in the game repository; managed session
  `06f741b2-5ca8-4e70-ac91-b22b1924a8f5`; 16/16 tests; action log, browser
  journey/save logs and capture hashes included.
- **OhMyGame:** pilot, knowledge and query/session receipts committed.
- **Preserved:** Atlas `5aab42d` / PR #96 `4787d53`; Lantern `18cb573`;
  Cinder `b4f0caa` / `episode-23-candidate`; Superhero #355/#363/#364.
