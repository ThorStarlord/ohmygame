# Autonomous game construction v1: Lantern Keep

**Date:** 2026-11-29
**Status:** Episode 21. Lantern Keep gameplay candidate `20bb7a3`; evidence
commit `99a840e`. Locally playable, managed-playable, not published and not
human-qualified. OhMyGame changes merged into `dev`. Atlas PR #96 remains a
draft; preserved PRs are unchanged.

**OhMyGame:** `ThorStarlord/ohmygame`, `dev` at
`fa79b1a0942c13fbd7fc9925582278fa972c542b`.
**Lantern Keep:** `H:\GithubRepositories\lantern-keep`, gameplay commit
`20bb7a33f68ae7255fb242907208ae0e6f75da7d`, evidence commit
`99a840e00b26ad20a223847f60e9c43ad427fd42`; a later delivery commit adds the
zero-dependency launcher and a storage-failure guard without changing gameplay.
**Atlas Midgard:** canonical `main`
`5aab42d03b16cb8467822f195a45daedb33c42cc`; PR #96 draft
`4787d53f58d0a08ed4fc20ba2d10c2c4c7ce97`, stacked on #95/#94/#93; not
merged.
**Preserved:** Superhero-Netorare-Parody #355 `e84b6122`, #363 `23b7f084`,
#364 `270150dc`; unchanged.

## The governing question

Episode 20 ended with a multi-Saga continuity and context-relative value
result, and with a next responsibility that was still inside Atlas. Episode 21
changes the unit of responsibility:

> Can OhMyGame and Sensemaking autonomously conceive, construct, investigate
> and complete an original game as a coherent creative whole, rather than
> another feature or subsystem?

The game is the primary outcome. OhMyGame capability development is warranted
only where construction exposes a genuine limitation.

## Concept search and selection

The starting genre preferences were tactical expedition, strategic roguelite,
deckbuilding strategy, compact settlement management, narrative strategy and
tactical puzzle adventure. Five materially distinct directions were considered:

| Direction | Promise | Why it was not selected first |
| --- | --- | --- |
| Tactical expedition | Route planning, party risk, authored encounters | Needs a large encounter and map content budget, and tends to become Atlas with a different skin |
| Deckbuilder | Card synergies and escalating combos | Content production and balance surface grow faster than the first complete journey |
| Settlement management | Interlocking production and survival | Attractive, but a first version easily becomes a spreadsheet or an unfinished systems demo |
| Narrative strategy | Choices, characters and consequence | Strong identity, but the decision surface can collapse into dialogue selection |
| Lighthouse survival | One clear image, a small cast, a visible cost | Small enough to finish, and the theme directly generates the resource loop |

**Lantern Keep** was selected: a turn-based, six-night lighthouse survival
game. The player is the keeper of a cliffside light while a relief fleet is six
nights out. Three survivors must be assigned to the keep's work each day;
oil, stores, timber, hope and the sea wall are all under pressure. A lit beacon
is not a one-time unlock but an ongoing cost in oil and attention.

The concept combines the settlement direction's worker/resource grammar with
the lighthouse's single readable image and a finite authored clock. It avoids
Atlas's combat, Sagas, Stability, protection and companion vocabulary.

## Experiential identity

- **Role:** a keeper, not a hero. The fantasy is stewardship under scarcity.
- **Tension:** every pair of hands is needed somewhere; the light is both a
  resource and a moral claim.
- **Rhythm:** read the night, assign three keepers, commit the day, read the
  consequences, choose an improvement, repeat.
- **Theme and mechanics:** light costs oil and attention; hope comes from
  witnessing and being witnessed; walls are built from what the sea leaves;
  the final fleet needs both a light and a meal.
- **Culmination:** the relief fleet arrives only if the final beacon burns,
  and it needs fourteen stores of provisions. The best ending also needs eight
  hope, two wall and three ships. The last night asks what the keep is willing
  to give away.

The game deliberately avoids real-time execution, combat numbers, procedural
content, large inventories, a universal correct build, and meta-progression.
It is complete at six authored nights.

## Scope and finish line

**Core experience:** six authored nights, three keepers, five tasks, six
threats, five improvements and three endings.

**Necessary support:** title/continue, How to Play, resource and threat
readability, night resolution, improvement choice, ending, restart, local save,
mute, responsive layout.

**Deliberately deferred:** procedural maps, multiple lighthouses, keeper
relationships, crafting trees, combat, cross-run progression, online services,
external art/audio pipelines.

**Finish line:** a fresh player can start a watch, complete six nights, reach a
light and a dark ending, leave and continue, restart, and recover into a new
watch, all through the ordinary player-facing UI.

## Architecture and launch

Lantern Keep is a zero-dependency static Web project:

| Path | Purpose |
| --- | --- |
| `index.html` | Entry page |
| `styles.css` | Visual identity and responsive layout |
| `src/engine.mjs` | Pure rules, state transitions, endings, save validation |
| `src/ui.mjs` | Rendering, input, local save, audio wiring |
| `src/audio.mjs` | Optional synthesized WebAudio ambience and chimes |
| `tests/engine.test.mjs` | Rules, balance, endings and save tests |
| `docs/evidence/` | Managed captures and provenance |

`src/engine.mjs` is the single rules authority. The UI renders state and sends
input; it does not own rules. Audio is optional and generated locally. There
are no external fonts, images, audio files, analytics or network requests.

Launch:

```sh
cd lantern-keep
node serve.mjs
# open http://127.0.0.1:8080
```

`serve.mjs` is a small dependency-free launcher; any static server works. No
build step or package installation is required. OhMyGame serves the same
folder as a General Web preview; `index.html` is the static entry.

## First managed playable and what it exposed

Registering the project exposed a real contract detail. The app reads project
records from `%APPDATA%\ohmygame\data\projects\<uuid>\project.json`, not from a
repository-local `.data` folder. A manually written record without
`.ohmygame/settings.json` was rewritten with `webPreviewEnabled` absent/false,
so `game_use` was refused. Writing the folder settings with
`webPreviewEnabled: true` and the matching project record made the static
preview and the Web runtime available. This is a headless-registration
workflow limitation, not a game defect; the app's ordinary project creation
path owns this state.

The first managed title, day and night captures showed that the rules worked
but the experience did not yet hold together:

1. **The day action fell below the viewport.** At 1280x800 the commit button
   was cut off. The layout was compacted and a short-height rule hides flavour
   notes; the commit action now fits.
2. **Deliberate costs read as damage.** Tending the wick and spending timber
   were rendered with the same bad tone as a threat loss. They are now neutral;
   only the night's actual losses are red.
3. **Tooltips became accessible names.** Header and task buttons had their
   `title` text as the accessible name, so a player/agent asking for "Leave the
   watch" did not find it. Explicit `aria-label`s and `aria-pressed` states were
   added to the header and task buttons.
4. **There was no way to leave and resume.** The local save existed, but a
   player could only see Continue after a page load. A **Leave the watch**
   action now returns to the title, rereads the save from local storage, and
   Continue restores the same night.
5. **The native restart confirm was out of place.** It is now an in-game
   confirmation overlay with **Keep playing** and **Begin again**.
6. **The beam gradient ran backwards.** The two cones faded away from the lamp
   in opposite directions. A radial gradient centred on the lamp and a small
   blur now read as one light.
7. **The first complete watch had a decorative final action.** The first
   six-night journey ended with twelve stores and a final-night `mend` that had
   no later consequence, while the ending prose called the stores thin. This
   became the first design reconsideration below. Independent review then found
   that the revised fleet check was still absorbable by a constant
   salvage/forage/tend loop, which led to the second reconsideration.

## The complete watch

The final candidate was played through the ordinary UI at 1280x800 in managed
session `6c654c29-ee06-4ecd-b7f3-a5bf01e9b684`. The path used Brass Lens at
Night 2 and Spare Cask at Night 4:

| Night | Work | Oil | Stores | Timber | Hope | Wall | Ships |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Mara salvage, Ivo forage, Sena tend | 6 | 9 | 6 | 6 | 1 | 0 |
| 2 | Mara mend, Ivo tend, Sena watch | 5 | 8 | 4 | 8 | 3 | 0 |
| 3 | Mara salvage, Ivo forage, Sena tend | 4 | 11 | 7 | 7 | 3 | 0 |
| 4 | Mara mend, Ivo tend, Sena watch | 3 | 11 | 5 | 10 | 4 | 2 |
| 5 | Mara salvage, Ivo forage, Sena tend | 4 | 12 | 8 | 10 | 3 | 2 |
| 6 | Mara forage, Ivo tend, Sena watch | 3 | 0 | 8 | 12 | 3 | 5 |

The fleet consumed fourteen stores. The watch ended in **The Light Holds** with
five ships saved, twelve hope, **zero stores**, three wall and three oil. The
keep gave everything it had to feed the fleet; the ending's "stores are thin"
is literal. The ending is captured in Lantern Keep's
`docs/evidence/ending-light.jpg`.

The constant loop the experiential critic identified — Mara salvage, Ivo
forage, Sena tend every night, Brass Lens then Spare Cask — now reaches **A Dim
Mercy** with five ships, six hope and no wall. It cannot satisfy the eight-hope
and two-wall requirements. The revised plan's final forage is required; without
it the fleet is short and the ending drops to dim.

A second managed session (`e0a3d427-a2dc-4531-92da-9f713fd08681`) kept the same
path through Night 5 and then assigned forage, salvage and watch on Night 6,
leaving the beacon cold. The fleet passed in the dark: **The Long Dark** with
two ships, nine hope, fourteen stores, three wall and five oil. The ending now
names the dark beacon and says the keep still stands, matching the stat strip.
After the ending, **Keep another watch** returned to a fresh Night 1, and the
recovery run completed a lit Night 1 and reached Night 2 with six oil, nine
stores, six timber, six hope and one wall.

The engine tests pass **11/11** at the gameplay candidate, including the fleet
shortfall and the storm's lit/unlit hope trade.

## Consequential reconsiderations

### First: the fleet needs provisions

The first complete managed watch finished with twelve stores, four wall,
twelve hope and three oil. Its final-night third keeper was assigned to `mend`,
although no later night could use the wall, and the ending said "the stores are
thin" while the state showed twelve. The final night was a check, not a
decision.

The first revision made the fleet consume eight stores; a shortfall cost two
hope. The same winning path ended with six stores, and Root Cellar became a
real alternative. That revision was implemented and re-exercised through the
complete winning and failure journeys. It is recorded in `DESIGN.md`.

### Second: the keep must be balanced, and the fleet must actually bite

The independent experiential review and the fresh beneficiary then tested the
revised game and found the first revision insufficient:

- a constant salvage/forage/tend plan still reached The Light Holds with five
  hope and no wall;
- the fleet's eight-store need was covered by the constant loop's income;
- lighting the long storm was strictly worse than leaving it dark;
- the day screen revealed tomorrow's threat while a keeper was merely
  *assigned* to watch, so assigning and reassigning watch gave free forecast.

This was a dominant-strategy failure, not a missing feature. The second
revision:

- requires **eight hope, two wall and three ships** for the light ending;
- makes the fleet consume **fourteen stores** and a shortfall cost **five hope
  and two ships**;
- makes an unlit long storm cost **two hope** (lighting it costs oil);
- removes the live forecast; the night report still reveals tomorrow's threat
  after the watch is committed;
- makes the naive loop reach **A Dim Mercy** and the balanced plan reach
  **The Light Holds** with zero stores left.

The second revision was re-exercised through the complete winning journey, the
dark ending and recovery, and the title/help/save/continue journey. The
counterexample is encoded in `DESIGN.md` and the balance tests.

## Save, failure, restart and recovery

- **Leave and continue.** After Night 1, **Leave the watch** returned to the
  title with **Continue** as the primary action and **New watch** secondary.
  Continue restored Night 2 with oil 6, stores 9, timber 6, hope 6, wall 1 and
  no assignments. Session
  `0f12da20-f56a-4e32-b06f-2a195b255de9`; captures `continue-title.jpg`,
  `help.jpg` and `continue-night-2.jpg`.
- **Restart.** The in-game **New watch** and the title **New watch** both open
  the abandon overlay. **Keep playing** returned to the current state; **Begin
  again** started a fresh Night 1 with the initial state. Captures
  `restart-confirm.jpg` and `title-new-watch.jpg`.
- **Failure and recovery.** The dark ending offered **Keep another watch**; the
  new watch started at Night 1 and reached Night 2 after a lit Night 1.
  Capture `recovery-night-2.jpg`.
- **Limit.** A separate managed playtest window opened the title without
  Continue. Playtest windows use isolated browser storage, so cross-process
  local-storage persistence was not established by these sessions. F5 did not
  reload the page in the managed window. Continuation evidence is the in-window
  leave/continue path, not a process restart. The managed `press` action also
  did not establish Tab/Enter keyboard activation; the UI uses native buttons
  and visible focus styles, but this remains unverified through `game_use`.

## Independent review and reconciliation

Three independent agent reviews were run: an experiential critic, an
engineering critic, and a fresh Sensemaking beneficiary. They did not author
the implementation. Their reports are agent evidence, not human playtesting.

### Experiential critic

The critic praised the title, visual identity, immediate cold-to-lit feedback
and the night/ending presentation. The decisive findings were:

1. **The obvious loop won the best ending.** A constant salvage/forage/tend
   plan reached The Light Holds with five hope and no wall; the wall, watch and
   final provisions were optional. **Fixed** by the eight-hope, two-wall and
   three-ship light requirement, the fourteen-store fleet and the storm's
   unlit hope cost. The constant plan now reaches A Dim Mercy; a test covers
   the relief-fleet shortfall and the storm trade.
2. **The fleet's eight-store need did not bite.** **Fixed** by fourteen stores
   and a shortfall of five hope and two ships; the balanced plan must forage on
   the final night (or rely on Root Cellar) and ends with zero stores.
3. **The ending criteria were hidden and the prose could contradict the
   stats.** **Fixed** by the How to Play goal line, the ending reason line, the
   dark text that accepts an intact keep, the dim lighthouse treatment, and a
   net-change strip on every night report.
4. **Title Begin could overwrite a save.** **Fixed** by making Continue primary
   when a save exists and routing New watch through the confirmation overlay.
5. **Night reports lacked net deltas.** **Fixed** with the net-change strip.
6. **The commit action did not reflect an unlit night.** **Fixed** with the
   "Commit an unlit night" label and inline warning; the choice remains legal.
7. **How to Play sat below the fold and the touch copy was wrong.** **Fixed**
   as a scrollable modal with corrected copy.
8. **No new verbs after Night 2.** **Deferred.** The final provisioning
   decision is a distinct late choice, but a mid-run twist (a keeper
   unavailable, a weather-locked task) is the strongest next refinement, not a
   first-release requirement.

The critic's smaller notes were reconciled: the sound control now says
Mute/Unmute and is available on the title; the capped-yield display remains
nominal while the resource cap is visible (a known nit); the threat tag is
uppercase through CSS. The critic did not reach Nights 5-6 live because the
managed window returned to the title after Night 4; this coincided with source
edits to the preview and was treated as a development-time reload, not a game
defect. The final post-edit managed journeys completed both endings.

### Engineering critic

The critic ran 11/11 tests, headless Chrome at four viewports, injected corrupt
saves and simulated blocked storage. Its findings and the responses:

- **F1 save invariants.** Accepted upgrade phases at wrong nights, invalid
  forecast IDs, duplicate assignments, missing ending fields and fractional
  resources could stall an empty upgrade dialog or crash the night renderer.
  **Fixed** in `deserialize`: phase/night compatibility, valid threat IDs,
  unique assignments, integer resources, ending fields, delta/provision
  optional validation; the night renderer also guards a missing forecast. The
  save test now covers these states.
- **F2 unguarded storage.** The audio constructor could blank the page when
  storage was blocked. **Fixed** with guarded reads and writes, defaulting to
  unmuted.
- **F3 clipped modals.** At 740x360 and 667x375 the night action was outside the
  viewport. **Fixed** with `calc(100dvh - 2.4rem)` card limits, internal
  scrolling and a sticky night footer; the help modal uses the same card.
- **F4 focus and modality.** Focus was lost on every render and the background
  remained tabbable. **Fixed** with focus restoration by `data-*` key, initial
  focus into overlays, and `inert` on the background. Full focus trapping and
  Escape-to-cancel are not implemented; the background is inert and the
  mandatory dialogs are single-action. This remains a partial fix.
- **F5 title overwrite.** **Fixed** as above; the title confirmation is
  captured in `title-new-watch.jpg`.
- **F6 mobile order.** **Fixed**: at one column the threat panel follows the
  resources and precedes the keeper tasks.
- **F7 small text and inaccessible disabled reasons.** **Partially fixed**:
  task and header text sizes increased, task labels include the unavailable
  reason, and the sound label was corrected. Disabled tasks remain skipped by
  keyboard focus; a visible unavailable-reason line is still a future
  accessibility improvement.
- **F8 silent save failure.** **Fixed** with a `storageWarning`, a visible
  notice, and a leave action that stays on the board if saving fails.
- **F9 silent drone after unmute.** **Fixed** by updating the drone gain in
  `setMuted`.
- **F10 duplicated/dead rule logic.** **Fixed** by exporting `taskYield` from
  the engine, moving `bestPossiblePlan` to the test file, removing the empty
  lens branch and unused `hopeAtDawn`, and removing the dead task metadata.
  The rule labels and the resolver now share the same yields.

The critic's temporary static server was stopped; it does not affect the
deliverable. Its server log showed only local assets (`/`, `styles.css`,
`ui.mjs`, `engine.mjs`, `audio.mjs`) with no external requests; the
connection-reset entries were shutdown noise. The top three issues it named —
clipped modals, unguarded storage, save invariants — are fixed and re-tested.

### Fresh Sensemaking beneficiary

The beneficiary independently reproduced the constant-plan win, the 50%
random-run light rate, the 60/60 early-night slack, the zero-store fleet light
ending, the storm inversion and the free forecast leak. Its main recommendation
was to make the beacon the binding budget. It also distinguished:

- **Transfers:** capability needs a reachable opportunity and a differentiated
  consequence; systemic quality is relational and can be tested by ablation;
  runtime evidence is revision-bound.
- **Adaptations:** reachability becomes affordability/scale in a
  full-information economic game; context-relative value becomes the wall and
  watch's dependence on threat scale; cue classes become forecast, preview and
  ending report.
- **Rejections:** Atlas party composition, companion automation, controller
  policy, Saga travel, imprints, damage scales and Godot evidence layers. They
  have no Lantern Keep analogue.

The second revision adopts the binding-keep and binding-fleet direction; the
oil ledger itself is still generous, but the labour balance and final
provisions now do the binding work. The beneficiary's warning about a human
first-time experience and a second playthrough remains open. Its note that the
game README cited a pilot that did not yet exist is resolved by this pilot and
its receipts.

The independent reviews examined the pre-second-revision candidate. The second
revision was re-exercised by the primary agent through the managed winning,
failure and title/save journeys. A fresh independent review of the revised
candidate is the first task of the next refinement frontier, not a claim made
here.

## OhMyGame capabilities and limitations

Exercised:

- project registration, `ohmygame.json` type `general`, and the app's project
  record contract;
- static Web preview with no package manager or build step;
- managed Web `game_use`: `open`, `act` with semantic/selector clicks and
  waits, `capture`, `inspect`, visible window and viewport;
- DOM text and element snapshots, console and failed-request inspection;
- real player-facing title, day, night, upgrade, ending, continue and restart
  journeys;
- local save through the game's own storage, and in-window continuation.

Not used: plugin game runtimes, native engine sessions, generated media,
Canvas, publishing, recording. No new OhMyGame product code was warranted; the
game was produced with existing capabilities. The game's engine tests are
11/11.

Limitations observed:

- External MCP `game_use` sessions belong to one MCP conversation. A session
  cannot be resumed by a later helper process, so turn-based play must be
  planned as one call sequence or replayed. This is a real ergonomic limit for
  adaptive external-agent play, but changing it is a security/ownership design
  decision, not a necessary game fix.
- A General project without the folder's saved `webPreviewEnabled` can be
  rewritten off, making `game_use` unavailable. Headless creation should set
  the folder settings and the project record together.
- `open_project` by bare project name did not match; the UUID worked.
- Playtest storage is isolated per window, and F5 did not reload. Persistence
  claims must distinguish in-window continuation from process restart.

## Sensemaking: transfer, adaptation and rejection

The prior systemic pack was read directly. The following dispositions are the
working interpretation; observations are observed, lessons remain declared.

| Prior claim | Disposition in Lantern Keep |
| --- | --- |
| `lesson:defining-mechanic-needs-opportunity` | **Adapt.** The final night's `mend` was a capability with no reachable future opportunity; the fleet provision gives the final worker a consequence. |
| `lesson:build-capability-needs-opportunity-and-choice` | **Confirm and adapt.** The worker choice was decorative until the final night presented a provisioning decision; the second revision makes the wall and watch requirements binding. |
| `lesson:runtime-evidence-is-revision-bound` | **Confirm.** The managed journeys and tests are tied to gameplay `20bb7a3`; the evidence commit is `99a840e`. |
| `lesson:tests-do-not-establish-experiential-fulfillment` | **Confirm.** Eleven passing engine tests did not catch the dominant constant plan, the below-fold action, misleading tones, inaccessible names or the decorative final action. |
| `lesson:feedback-separates-execution-from-consequence` | **Adapt.** Deliberate task costs are now neutral; only threat consequences are red, and the night report has a net-change strip. |
| `lesson:capability-value-is-context-relative` | **Adapt.** Root Cellar's value depends on the fleet provision; the Atlas Saga context itself does not transfer. |
| `lesson:reachability-and-capability-are-separate-variables` | **Apply.** Disabled tasks, missing oil/timber and the final fleet requirement are separate from the keeper's nominal ability. |
| `lesson:systemic-quality-is-relational` | **Confirm.** The final night, the upgrades and the ending prose had to be evaluated together. |
| `lesson:capability-cues-must-match-capability` | **Confirm.** Accessible names, tooltips, event tones, the free forecast and the ending report were part of whether the game told the truth. |
| `lesson:assistance-preserves-the-decision` | **Not applicable.** Lantern Keep has no companions or automated cover. |
| `lesson:investigation-needs-temporal-opportunity` | **Adapt.** Managed sessions are one-shot; the whole journey must be planned, or replayed from the start. |
| `lesson:culmination-needs-a-decision-not-only-a-check` | **Add/confirm.** The first fleet revision was not enough; the second revision makes the culmination require a balanced keep and a provisioning choice. |
| `lesson:dominant-repeatable-plan-needs-a-binding-constraint` | **Add.** The constant salvage/forage/tend loop won the first revised candidate; the eight-hope/two-wall/three-ship and fourteen-store requirements now bind it. |
| `lesson:presentation-constraints-are-gameplay-constraints` | **Add.** The below-fold action, modal clipping, title overwrite, focus loss, help copy and ending/stat mismatch were player-facing failures despite correct rules. |
| `lesson:persistence-validation-needs-cross-field-invariants` | **Add.** Type-valid saves could still stall an empty upgrade dialog or crash the forecast renderer. |
| `lesson:cross-game-transfer-needs-mechanic-and-scale-revalidation` | **Add.** Atlas decision-structure lessons transferred; its combat, Saga and Godot mechanics did not. |

Atlas-specific combat, Saga, protection, Stability and Godot Web/native
evidence hierarchies were **rejected** as direct imports. The transferable
layer is the decision structure: capability, reachable opportunity, meaningful
alternative and differentiated consequence.

New claims added to `.sensemaking/knowledge/systemic-game-development.json`:

- `observation:ep21-lantern-keep-managed-journey`
- `observation:ep21-fleet-provision-reconsideration`
- `observation:ep21-independent-review-balance-revision`
- `observation:ep21-save-and-presentation-defects`
- `lesson:culmination-needs-a-decision-not-only-a-check`
- `lesson:presentation-constraints-are-gameplay-constraints`
- `lesson:cross-game-transfer-needs-mechanic-and-scale-revalidation`
- `lesson:dominant-repeatable-plan-needs-a-binding-constraint`
- `lesson:persistence-validation-needs-cross-field-invariants`

The pack now holds 21 claims and 31 relations (11 observed, 10 declared). A local
structure check validated every relation endpoint and evidence path; the formal
semantic CLI proposal check was not run in the primary session. The new
lessons remain **declared**, not semantic truth. The first fleet observation is
marked as superseded by the second-revision observation.

## Deliverable

- Source: `H:\GithubRepositories\lantern-keep` (gameplay `20bb7a3`, evidence
  `99a840e`; delivery commits add the local launcher and a storage-failure
  guard).
- Launch: `node serve.mjs` (or any static server); open
  `http://127.0.0.1:8080`.
- Controls: mouse, touch or keyboard; assign three tasks, commit the day,
  read the night, choose an improvement; Leave/Continue, New watch, mute.
- Documentation: `README.md`, `DESIGN.md`, `AGENTS.md`, `CREDITS.md`, and
  Lantern Keep's `docs/evidence/README.md`.
- Tests: `node --test tests/engine.test.mjs`, 11 passing.
- License: MIT. No third-party game assets.

## Limits

- No human playtest, human accessibility audit or audible verification of the
  synthesized audio. The managed `press` action did not move focus or activate
  a title button with Tab/Enter, so keyboard operation is unverified through
  `game_use`; the UI uses native buttons and visible focus styles.
- The second balance revision is agent-played. A human first-time experience
  and a second playthrough may still find the remaining schedule too regular;
  the mid-run decision shape and the final-night legibility are the next
  refinement targets.
- Disabled tasks remain skipped by keyboard focus, and their unavailable
  reason is only in the label/title. Full focus trapping and
  Escape-to-cancel are not implemented; the background is inert and mandatory
  dialogs have a single action.
- The authored six-night sequence is fixed; replay value comes from worker,
  tending and upgrade choices, not procedural variation.
- Local storage is the only persistence. Cross-process persistence was not
  established in the managed playtest environment.
- Agent experiential assessment is not human evidence.
- The game is a local candidate, not a release.

## Next frontier

**Autonomous Game Refinement** is the strongest next responsibility. The game
is complete; the remaining value is in the quality of the first and second
playthrough, not another coast or more nights. The first bounded slice:

- run a fresh, naive player-facing evaluation of the revised candidate and
  measure whether the balanced-keep and fleet decisions are understood without
  the agent's prior knowledge;
- if the schedule still converges, add one mid-run decision shape (a keeper
  unavailable, a weather-locked task, or a distinct final provisioning step)
  before adding content;
- finish the accessibility pass (focus trapping, disabled-task reasons,
  keyboard verification) and make the ending reasons fully state-specific;
- preserve the managed evidence and compare the revised candidate with this
  one before accepting the next change.

Cross-genre construction and long-horizon evolution remain later frontiers;
they should not start until the first complete game has a human-facing
refinement pass. The second revision already demonstrates that review-driven
refinement can change the game's core balance, so refinement is not a lesser
responsibility than construction.

## Artifacts

- `docs/pilots/2026-11-29-autonomous-game-construction-v1.md`
- `.sensemaking/knowledge/systemic-game-development.json` (21 claims, 31
  relations)
- `.sensemaking/receipts/2026-11-29-autonomous-game-construction-v1.session.yaml`
- `.sensemaking/receipts/2026-11-29-autonomous-game-construction-v1.query.yaml`
- OhMyGame PR #42, merged at
  `b81be9711b192a12d575091d6ea8ffc12e20b70b`; review-boundary PR #43 at
  `abc79ff620a022718ba5d1ce18d7cee0b0b2265b`.
- Lantern Keep `H:\GithubRepositories\lantern-keep`: gameplay `20bb7a3`,
  evidence `99a840e`, dead-metadata cleanup `7fe9bb1`, qualification docs
  `367bc57`, plus the delivery commits for `serve.mjs` and the storage guard.
- Lantern Keep `docs/evidence/` (thirteen captures, including the light and
  dark endings, help, title confirmation and continuation).
