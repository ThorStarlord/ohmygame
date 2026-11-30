# Cross-genre autonomous game construction v2: The Tide House

**Date:** 2026-11-30
**Status:** Episode 24. A new standalone game, **The Tide House**, was conceived,
constructed, played, reviewed and retained as a complete local candidate at
code `7e51811` / final fix `b01d4e7`, with design/evidence at `d185af3`. It is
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
| `tests/engine.test.mjs` | 12 tests including the complete three-plate journey |
| `serve.mjs` | Dependency-free static launcher |

The house has five levels: Observatory, Library, Kitchen, Cellar and Tide
Engine. The east stair is the only dry vertical route. The sea valve cycles
three tides: low (basement), half (cellar) and high (kitchen). The three plate
puzzles are:

- **Salt Plate, cellar:** push the crate onto the brass pressure plate; the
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
`fd395133-647a-440d-b909-308510d525b0`:

1. Title → Begin.
2. Observatory, low tide.
3. Cellar: push crate, latch the door, collect Salt Plate (1/3).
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
  the cellar with the plate preserved.
- `R` returns to the last plate.
- 740×360 has no page overflow; HUD and prompt remain usable.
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

**Touch controls are gated by width and touch capability.** A browser check
showed the touch pad on a desktop-width headless window; the final UI shows it
only on narrow touch devices. Keyboard remains the primary path.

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
| `lesson:runtime-evidence-is-revision-bound` | **Confirm** | The managed journey and browser checks were recaptured at the final code after crate-lock, water-surface, brightness and touch changes. |
| `lesson:tests-do-not-establish-experiential-fulfillment` | **Confirm** | Eleven engine tests and a full journey establish rules and route completion, not human comprehension, enjoyment or accessibility. |
| `lesson:persistence-validation-needs-cross-field-invariants` | **Adapt** | The new game has checkpoint saves; the validator now rejects out-of-bounds players, wall positions, duplicate crates, finale saves without all plates, and ending saves without an ending. |
| `lesson:culmination-needs-a-decision-not-only-a-check` | **Adapt** | The Tide House's culmination is an authored spatial ascent, not a final provisioning check; the engine set changes the house state and the player must traverse the consequence. |
| `lesson:preparation-gates-need-explicit-consequences` | **Confirm / extend** | The half-tide door and the crate-beside-shelf preparation are explicit, previewed by the object and the note, and change later opportunity. |

The largest actual transfer was **judgment**, not a solution: the prior lessons
helped identify that a second context or a new mechanic is not enough, and that
the game's presentation and rules must be tested against each other. The
engine, all art and all audio were newly developed for this context.

## Independent reviews

_Pending. This section will be completed after the experiential, engineering
and fresh-beneficiary reviews return and are reconciled._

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

_Pending the independent reviews. The current disposition is: retain The Tide
House as a complete local candidate; do not publish; preserve the previous
beneficiaries; human qualification remains outstanding._

## Limits

- One authored solution and one ending; no exhaustive crate/tide state search.
- One managed full journey and one browser save/continue path; not exhaustive
  coverage.
- Agent evidence only: no human playtest, human accessibility audit,
  screen-reader pass or audible verification.
- The game is a static Web preview, not a native package or public release.
- One game, one genre slice; no claim of domain-general design truth.

## Next frontier

_Pending the independent reviews. The strongest subsequent OhMyGame frontier
will be selected from autonomous creative production, integrated creative
development, long-horizon game development, cross-game methodological
development, multi-beneficiary allocation, reusable creative instruments, and
Lantern Keep human qualification._

## Artifacts

- **The Tide House:** `H:\GithubRepositories\the-tide-house`, code
  `7e51811` / final fix `b01d4e7`, docs `d185af3`; local only.
- **Evidence:** `docs/evidence/` in the game repository; managed session
  `fd395133-647a-440d-b909-308510d525b0`; 12/12 tests.
- **OhMyGame:** pilot, knowledge and receipts pending in this episode.
- **Preserved:** Atlas `5aab42d` / PR #96 `4787d53`; Lantern `18cb573`;
  Cinder `b4f0caa` / `episode-23-candidate`; Superhero #355/#363/#364.
