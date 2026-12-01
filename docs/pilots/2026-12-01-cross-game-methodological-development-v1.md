# Cross-game methodological development v1: from lessons to judgment

**Date:** 2026-12-01
**Status:** Episode 25. A bounded comparative investigation produced a relational
model, a prospective diagnosis and a retained revision of **The Tide House**.
The Episode 24 candidate remains preserved at `episode-24-candidate`; the
Episode 25 candidate is the current local candidate. No game is published and
no human qualification is claimed.

**OhMyGame:** `ThorStarlord/ohmygame`, `dev` at
`83c62b85156961fd7a0e6c3e0d6c82a15741ed46` at the start of the episode.
**The Tide House:** baseline code `52e4293`, docs/tag `541fa7cd` /
`episode-24-candidate`; Episode 25 code `4bfb18b`, docs/tag `213304e9` /
`episode-25-candidate`.
**Lantern Keep:** `18cb573` / `episode-22-candidate`.
**The Cinder Coast:** tag `episode-23-candidate` at `b4f0caa`; protocol
correction `6a9cceb`; experimental, adoption deferred.
**Atlas Midgard:** canonical `main` `5aab42d`; PR #96 draft `4787d53`.
**Superhero-Netorare-Parody:** PRs #355/#363/#364; preserved.

## Resume boundary

OhMyGame `dev` was `83c62b85`, the merge of the Episode 24 evidence-alignment
PR. No Episode 25 artifacts existed. The systemic pack had 43 claims and 97
relations; the Episode 24 query and session receipts were valid; the session
receipt's soft-limit warning was acknowledged.

The owner authorized **Cross-Game Methodological Development v1** with full
autonomy, while preserving the human-qualification boundary. The mission
explicitly separated methodological development from human qualification: the
absence of human participants does not prevent repository-grounded comparison,
independent agent play, reversible construction, mechanical verification or
warranted platform work.

## What was actually done

1. Recovered the baseline games and the Episode 24 candidate.
2. Ran a fresh unspoiled baseline Tide House investigation.
3. Tested the managed bridge with a dedicated session and a full baseline
   journey.
4. Obtained an independent cross-game methodological analysis.
5. Composed the comparative model and selected a bounded Tide House
   responsibility.
6. Implemented and tested a finale recomposition and a first-player recognition
   repair.
7. Ran a second fresh investigation on the revision, found a Kitchen trap, and
   repaired it.
8. Obtained a finding-specific verification and an independent engineering
   review.
9. Preserved baseline/revision evidence and recorded the methodological limits.

## Fresh baseline investigation

A fresh player received only the ordinary title, the player-facing bridge and
the in-game help/notes. The player did not read source, design, tests, evidence,
previous transcripts or a route script.

The player understood the premise, the three plates, the east stair and the
Library half-tide note. The session then stalled before the first plate:

- The player could not find the sea valve or change the tide. The tide stayed
  LOW and the half-tide door stayed shut.
- Pressing Up from the Library while not aligned with the one-tile east stair
  produced "You need a ladder or a crate to pull yourself out." The message was
  mechanically correct but did not explain alignment.
- The player reached the Kitchen landing and could not find a way into the room
  or to the crate.
- The player was unsure whether the room signs or the HUD discs were the plates.
- The bridge's documented `args` action shape silently did nothing; the player
  had to discover the top-level `actions` shape. This was local harness
  friction, not a game rule.

This was a genuine partial first-player investigation, not a full playthrough.
It established a real first-player progression gap before any comparison of the
finale.

## Managed-runtime reliability

The Episode 24 failures were investigated rather than assumed to be a general
managed-runtime defect.

A dedicated bridge on port 8799, one session at a time, a clean title reopen,
and a full baseline journey at 1280×800 reached **The House Lets Go** with all
three plates. The journey used the ordinary `game_use` path and preserved the
baseline evidence.

The failure pattern is consistent with **shared-session contention and local
app/bridge lifecycle**, not with a gameplay-rule defect:

- two investigators sharing one bridge can reset or steal each other's session;
- `reopen` creates a new `game_use` session, so the bridge's session ID changes;
- the desktop app was intentionally restarted/killed during the episode, and
  the custom bridge wrapper did not health-check the app before reporting
  `ready`;
- the browser path remained stable for the revision when the app was not.

The revision managed journey was attempted after the app had exited and was
**not obtained**. The baseline managed journey and the revision browser journey
are separate evidence surfaces. No product-code repair was warranted by this
evidence; the limitation was in the local harness and app lifecycle.

## Comparative model

The independent analyst compared Atlas Midgard, Lantern Keep/The Cinder Coast,
and The Tide House at the tested-vertical-slice level. The strongest shared
result is not a universal vocabulary but a **relational discipline**:

| Layer | Question | Atlas | Lantern/Cinder | Tide House |
| --- | --- | --- | --- | --- |
| Affordance | What can the player do, and is it available? | Job/ability/Intercept/build | Task/upgrade/choice/fleet | Move/push/climb/valve/read/set/board |
| Obligation | What does the game demand, and when? | Enemy cast/protection at a trigger scale | Night threat/resource obligation/fleet | Plate/door/shelf/engine state dependency |
| Commitment | What does the player spend or exclude? | Cooldown, Intercept, position, loadout | Hands, resources, upgrade, stores | Position, tide, one-way crate, finale |
| Realization | How does the world answer? | Damage, Stability, vulnerability, cover | Resource state, night report, ending | Door/crate/water state, plate, flood, ascent |
| Reflection | How does the player recognize or account? | Telegraphs, coverage, build panel, History | Previews, caps, report, ending recap | Notes, doors, conduits, plates, HUD |
| Development | What becomes possible? | Jobs, imprints, History, context | Upgrades, mastery, second context | Plates, engine, transformed house, ascent |

The model is a diagnostic ecology, not an ontology. The opportunity medium is
temporal-tactical in Atlas, procedural-economic in Lantern/Cinder, and
spatial-state in The Tide House. The consequence medium is combat state,
resource/ending account, and world transformation. The development medium is
persistent capability, authored mastery/upgrade, and spatial understanding.

### Shared relations

- Availability is not use.
- An obligation is needed for an action to become a decision.
- Recognition is part of the rule.
- Consequence must be attributable.
- Development should change possibility.
- A culmination should realize the development.
- A binding constraint is needed for choice.
- Recovery is part of the experience.

### Genuine differences

The games differ in opportunity medium, consequence medium, development medium,
knowledge form, failure stakes, social/moral frame, temporal scale, culmination
form, recovery form and evidence base. These are thick differences, not cosmetic
vocabulary. The concept can transfer; the mechanic must be re-derived.

## Transfer levels

The analyst distinguished solution, conceptual, methodological and judgment
transfer. The strongest consistent transfer is **methodological**: revision-
bound evidence, tests-do-not-establish-experience, presentation-as-gameplay,
persistence invariants, full-journey tests and review reconciliation. The
largest actual transfer is **judgment**: knowing not to import combat, economy,
worker assignment, build diversity or strategic-expression requirements into a
spatial puzzle.

Conceptual transfer is real but re-derived: capability/opportunity/choice/
consequence, reachability vs capability, context-relative value and preparation
gates recur, but each game changes their medium. Solution transfer is rare; the
Cinder deliberately reuses the Lantern engine and family grammar, which produces
a variant, not a new decision ecology.

No transfer is causally measured. The record shows retrieval and applicability
judgments, not a controlled comparison with and without the knowledge pack.

## Candidate synthesis and counterexamples

**Recognition → Understanding → Commitment → Consequence → Developed
possibility** is a genuine reflection-centric composition. It names recognition
and understanding explicitly and diagnoses:

- Atlas capability cues that are composition-level rather than readiness-level.
- Lantern fleet accounting that is observable but not intelligible.
- Tide House doors/plates/crates that are mechanically correct but perceptually
  invisible.

It is not sufficient for decision quality. It misses:

- **Preferability/alternative:** Riftbound has the full cycle but no decision-
  level expression because the alternative absorbs it.
- **Binding constraint:** Lantern variant B has the full cycle but one salient
  skeleton because final repair absorbs deferred pressure.
- **Strategic plurality:** The Tide House has one authored solution; that is
  legitimate for a puzzle.
- **Mode of acquisition:** being told, recognizing a clue, experimenting,
  understanding, anticipating and applying are different.
- **Attribution/distributed agency:** the player must connect commitment to
  consequence; Atlas can distribute recognition/commitment/observation across a
  party.

The synthesis should be retained as the **reflection layer** of the larger
decision ecology, not as the whole method.

## Culmination hypothesis

The broader hypothesis is:

> A culmination should realize the consequences of the development that
> preceded it.

It preserves the earlier "culmination needs a decision" insight as one form,
not a universal requirement:

- **Atlas:** the Castellan encounter realizes tactical choices; the First
  Journey epilogue is a completion gate; endgame Atlas is a separate layer.
- **Lantern/Cinder:** the fleet/convoy night is an account-bearing provisioning
  audit; the drama is in the preceding nights. The lock and the ending account
  realize the development without a new final decision.
- **The Tide House:** the engine/flood/ascent is a transformation-bearing
  finale. It realizes the plates and the flood, but the Episode 24 ending did
  not require the kitchen crate/shelf relationship; the ending was fixed and
  path-independent.

The broader hypothesis needs **path-dependence**, **attribution**,
**consequence-bearing vs decision-bearing**, **irreversibility** and **scale**
conditions. A fixed ending that ignores the path is weaker even if the mechanics
caused the flood.

## Environmental readability

The spatial case extends the presentation lesson into a relational chain:

1. The action exists.
2. It is mechanically available.
3. It is perceptually recognizable.
4. Its prerequisites are understandable.
5. Its consequences are intelligible/observable.
6. The resulting possibility is discoverable.

Atlas contributes the **cue-layer declaration** (potential vs readiness vs
event report). Lantern contributes **attribution/accounting** (observable is not
intelligible). The Tide House contributes **spatial/perceptual readability**
(the rule and the visible affordance must agree). The chain transfers as a
diagnostic; the specific cues and predicates do not.

## Knowledge as progression

The games use different progression forms:

- **Capability:** Atlas jobs/abilities/imprints; Lantern keepers/upgrades;
  Tide House verbs only.
- **Configuration:** Atlas builds/party; Lantern assignments/upgrades; Tide
  House crate/tide/door arrangement.
- **State:** Atlas combat/Saga/History; Lantern resources/nights/ending; Tide
  House tide/crates/doors/plates/phase.
- **Understanding:** Atlas tactical recognition (unmeasured); Lantern system
  mastery; Tide House spatial relations (intended, not tracked).
- **Interpretive:** Atlas protection identity; Lantern stewardship/light;
  Tide House the house as a mechanism.

The Tide House is **state-gated, not understanding-gated**. The player can
complete it by following the notes. Its intended progression is understanding,
but the game does not track comprehension. That is a legitimate design choice
for a quiet, no-fail, diegetic-tutorial game, but it means "understanding-driven
progression" is an intention, not a measured property.

## Composition and selection

The strongest composition for the Tide House was:

**Preparation + state transition + culmination.**

It combines the Cinder preparation gate, the Lantern consequence account and the
Tide House spatial preparation/readability. It generates a discriminating
question that the individual lessons do not:

> Does the preparation that earned the plate remain consequential when the
> house's state is transformed at the culmination?

The Episode 24 answer was no: the kitchen crate earned the Kitchen Plate and
then became scenery; the finale used the direct east stair. This was a
**culmination gap**, not a rule bug.

The fresh baseline investigation added a second, prior gap: the first player
could not find the valve or align with the stair, so the later comparison could
not be reached. The construction therefore included a **first-player recognition
repair** as necessary support, not as a new subsystem.

### Prospective prediction

If the finale requires the player to reuse the kitchen crate/shelf and the
library hatch:

- the kitchen preparation becomes consequential twice;
- the player must apply a learned spatial relation, not only follow a note;
- the ending can account for the route;
- the change can be made without a new room, plate, tide state or mechanic.

If the first-player cues name the valve, the stair and the plates:

- a fresh player should be more likely to reach the first tide change;
- the cues should remain clues, not the full solution;
- the change should not weaken the quiet, observational tone.

### Alternatives rejected

- **New room/plate:** adds volume without deepening the existing relationship.
- **Path-specific ending scorecard:** turns the elegiac release into an account.
- **Preservation only:** defensible, but the comparative model and the baseline
  play established a genuine one-use preparation.
- **Human qualification only:** remains the next gate, but the owner explicitly
  authorized bounded agent-level methodological development; the construction is
  reversible and the baseline is preserved.

## Construction

### Finale recomposition

- `FINALE_STAIR` (28,10) becomes solid when `phase === "finale"`.
- `FINALE_HATCH` (20,9) becomes a ladder when `phase === "finale"`.
- The closed hatch is visible before the finale; the open hatch, light shaft and
  broken stair are visible during finale/ending.
- The final route is east stair → kitchen floating crate → high shelf → service
  hatch → library → upper stair → boat.
- The finale prompt, help and basement note name the relationship without
  prescribing the step sequence.
- The ending names the shelf and hatch.
- The route is derived from phase; no new save field or migration is required.

### First-player recognition

- The observatory note names the sea valve at the bottom of the east stair.
- The opening toast says the east stair leads down to the sea valve.
- On/adjacent stair prompts explain alignment and movement.
- Plate plaques say `SALT` / `KITCHEN` / `LIBRARY` and `PLATE`.
- The Kitchen note moves off the crate-climb tile.
- An unread note still wins over a crate, so the tutorial clue is not lost; a
  re-read note no longer blocks climbing.
- The one-way rail reports "The brass rail only moves toward the shelf.";
  the cellar latch reports "The counterweight holds the crate in its recess."
- Regression tests cover the Kitchen pocket, climb-back, note position,
  unread/re-read note priority and rail feedback.

## Evidence

### Baseline

- Full managed journey at 1280×800, session
  `f35a05d4-4f7b-40d3-843b-baef67ec6fc0` (reopened from `6f1ecb14`), reached
  **The House Lets Go** with three plates and high tide.
- Browser save/continue/ending checks at the baseline.
- Fresh partial player investigation: valve/stair/plate gap; no source.

### Revision

- Final code: `4bfb18b`; tests 24/24.
- Browser full journey at 1280×800 on `127.0.0.1:8081`: title → plates → engine
  → broken stair → crate/shelf → hatch → library → upper stair → boat → ending.
- Ending clears the save; Return to title has no Continue and no stale prompt.
- Browser save/continue/reset/short-viewport checks at the revision.
- Second fresh player (intermediate revision): confirmed the valve/stair/plate
  cues helped; found the Kitchen note/crate trap; did not reach the finale.
- A targeted return visit reproduced the pocket on the final build: the pocket
  is escapable, the one-way rail message is specific, and the moved note no
  longer blocks the pushed-crate climb. One residual ambiguity remains at the
  landing tile directly under the note.
- Independent engineering review findings are recorded in the final
  reconciliation.

## Independent review

### Cross-game analyst

The independent analyst produced the six-layer decision ecology, the
transfer-level analysis, the candidate-synthesis critique, the broader
culmination hypothesis, the environmental-readability chain and the knowledge-
progression distinctions. Its recommendation was a bounded relational puzzle
that makes an earlier spatial relation matter in a new context, gated on human
qualification; its strongest alternative was preservation plus a human
legibility probe.

The episode diverged from the human-gate recommendation only in the sense the
owner explicitly authorized: it performed a reversible, agent-level construction
with the baseline preserved. The human gate remains the next frontier. The
analyst's warning that a new puzzle could become a lock-and-key chain is
retained as a risk; the chosen change reuses the existing crate/shelf/hatch
instead of adding a new mechanism.

### Engineering critic

The engineering critic returned **retain with named fixes**. It found no
blocker on the intended route, but identified:

- evidence/build pin drift while the worktree was changing;
- a legacy pre-rail finale save softlock (repaired crate not settled to the
  water surface);
- prompt precedence that suppressed note cues at the stair;
- the finale cue reading as if the only ascent were gone;
- an imprecise valve location;
- a kitchen plaque/closed-hatch overlap;
- the ending background retaining the broken/open state while the text said the
  stair was only a stair again;
- weak finale-save invariants and test gaps.

The final candidate fixes or narrows these: evidence is pinned to `4bfb18b` /
`213304e9`; the loader sets phase/tide before repairing and settles the crate;
finale saves require high tide; prompts check notes/crates first and use
floor-row stair wording; the cue says "broken above the kitchen"; the valve is
"in the Tide Engine, across the basement"; the kitchen plaque is shifted clear
of the hatch; the ending background returns to a normal stair; and tests cover
the closed hatch, finale save/load, legacy pre-rail completion and the ending
text (24 tests).

The critic's full source/browser coverage was on `2848a8f` / `524f20f`; the
final `4bfb18b` fixes were checked by the 24-test suite and the final browser
run, not by a second exhaustive engineering review.

### Fresh players

- **Baseline player:** partial; understood the premise/notes but could not find
  the valve, align with the stair, or reach a plate. This was a real first-player
  gap, not a harness-only issue.
- **Revision player:** partial; confirmed the valve/stair/plate cues helped,
  then found the Kitchen note/crate trap before the finale. The trap was
  repaired and verified by a targeted return visit; the player did not reach the
  finale.
- No human evidence was obtained.

## What the evidence establishes

- The comparative model is grounded in actual rules, tests, pilots and reviews,
  not only summaries.
- The composition generated a prospective diagnosis and a bounded construction.
- The baseline and revision are separately preserved and can be exercised.
- The new finale route is mechanically tested and browser-played.
- The first-player cues improved the second player's recognition of the valve,
  stair and plate objectives.
- The second player found a genuine interaction-priority trap; it was repaired.

## What it does not establish

- No human comprehension, enjoyment, accessibility or adoption evidence.
- No causal transfer from the knowledge pack to better decisions.
- No controlled comparison with and without the pack.
- The second player did not reach the finale; the finale's fresh experiential
  effect is not established.
- The revision managed journey was not obtained; the app exited.
- One analyst, two games of evidence, one construction; no general method.
- The broader culmination hypothesis is a declared mid-level principle, not a
  universal law.

## Methodological understanding preserved

- `lesson:culmination-realizes-development-consequences` — broader culmination
  hypothesis with path-dependence/attribution conditions; references, not
  supersedes, the narrow decision lesson.
- `lesson:decision-ecology-fit` — the six-layer relational model, declared with
  media-specific conditions and counterexamples.
- `lesson:spatial-puzzle-needs-environmental-readability` — extended with the
  valve/stair/plate/crate findings and the six-layer chain.
- `lesson:cross-genre-transfer-is-relational-not-mechanical` — retained with the
  analyst's transfer-level distinctions.
- `observation:ep25-tide-house-finale-recomposition` — baseline/revision,
  construction, tests, browser evidence and limits.
- `observation:ep25-fresh-baseline-player` and
  `observation:ep25-fresh-revision-player` — agent investigations, partial.
- `observation:ep25-managed-bridge-reliability` — dedicated session vs shared
  contention/app lifecycle.

All new claims carry explicit one-episode, one-analyst and no-human ceilings.

## Limits

- One authored solution and one ending; no exhaustive state search.
- The baseline fresh player was partial, did not reach a plate, and hit local
  bridge-payload friction.
- The revision fresh player was partial, did not reach the finale, and saw an
  intermediate build before the final Kitchen repair.
- The revision final candidate has not received a third full unspoiled
  playthrough.
- The revision managed journey was not obtained; browser evidence is the
  primary revision surface.
- No human playtest, accessibility audit, screen-reader pass or audible
  verification.
- One independent analyst and one targeted engineering review; no controlled
  transfer study.
- The finale prompt may over-instruct; the hatch may be subtle.
- The Cinder remains experimental; the original Lantern Keep remains default;
  human qualification is outstanding.

## Next frontier

**Human qualification first.** Run the non-leading protocols for Lantern/
Cinder and The Tide House, then record first-minute understanding, route,
confusion, time, device/input, keyboard, layouts, reduced motion, mute and
ending response. The baseline/revision pair gives a concrete comparison for a
human session.

**After that gate, a prospective cross-game method study** is the strongest
construction frontier: record a prediction before construction, test it after,
use a second analyst, and compare a bounded construction against the preserved
candidate. Do not start autonomous production, long-horizon development or
multi-beneficiary allocation on one game.

## Artifacts

- **OhMyGame:** this pilot, the knowledge pack, and Episode 25 query/session
  receipts; PR pending.
- **The Tide House:** baseline `541fa7cd` / `episode-24-candidate`; Episode 25
  code `4bfb18b`, docs/tag `213304e9` / `episode-25-candidate`;
  `docs/evidence/episode-25/`.
- **Preserved:** Atlas `5aab42d` / PR #96 `4787d53`; Lantern `18cb573`;
  Cinder `b4f0caa` / `episode-23-candidate` / protocol `6a9cceb`;
  Superhero #355/#363/#364.
