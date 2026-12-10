# Epoch VI Progress and Development Strategy Review — After The Teaching Index

**Status:** post-Episode 60 progress review and next-responsibility selection.
**Superseded for the epoch verdict by the Episode 61 reconciliation**
(`docs/analysis/2026-12-10-epoch-vi-reconciliation.md`): the companion relationship
class is now evidenced by Sigrid's Shared Authority → Renewal Yard council, and the
reconciliation finds Epoch VI sufficiently constructed at the repository-runtime
evidence class. This earlier document remains the record of the Episode 60
assessment and the Remembered Bonds selection.

## Recovered exit condition

From `docs/decisions/construction-scale-and-roadmap-model.md`:

> Epoch VI is sufficiently constructed when repository-owned runtime evidence
> demonstrates that at least **three materially distinct durable accomplishments**
> — one Saga restoration, one interpretive/knowledge act, and one companion or
> Guardian relationship — each change a **later playable interaction** in a
> different place or activity, with at least one reachable through ordinary play
> on the critical/Continue path; and no second durable world-state authority or
> new progression schema is introduced where existing History suffices.

It is an evidence-of-lived-continuity test, not a feature count. A class is only
evidenced when the durable accomplishment demonstrably changes a **later playable
interaction**, not only a label or a line of dialogue.

## Class-by-class progress

### 1. Saga restoration → later playable interaction — **evidenced, strongly**

| Accomplishment | Later interaction | Evidence |
| --- | --- | --- |
| Ruined Causeway restored | Return-visit crew and loads; two-answer civic question; traffic; second Archive load after the Silent Archive | `causeway_return_visit.gd`, `smoke_ep28_return_visit`, `smoke_ep29_causeway_copies` |
| Silent Archive restored | Reading room, fair copies, catalogue; Cantor reading → Herald opening | `archive_reading_room.gd`, `archive_lectern.gd`, `smoke_ep57_*` |
| Infinite Hunger restored | Mossbell working restoration; feeding/refusal; homecoming cart and measure; Brambleback feeding/settling | `mossbell_restoration.gd`, `mossbell_ordinary_practice.gd`, `larkspur_homecoming.gd`, `play_ep59_homecoming_brambleback` |

These are materially different forms: a return-visit decision, an institutional
reading, an ecological practice, and a homecoming routine. Do not add another
Saga-consequence label to “fill” this class.

### 2. Interpretive/knowledge act → later playable interaction — **evidenced, strongly**

- The Cantor's account read at the lectern changes the Herald fight: the first
  Absolute Stillness can be opened by a declared interrupt (durable
  `history.silent_archive.index_read`, re-seeded on re-entry).
- **Episode 60:** the same reading now changes a Larkspur civic interaction in a
  different place: the public reader's standing request is answered from the
  Guardian's testimony, the reader constructs and teaches a teaching index, and
  the Civic practice changes for the visit (session-local, no new state).

This is the first second durable knowledge-to-consequence relationship, and it is
the one Episode 60 was selected to build.

### 3. Companion or Guardian relationship → later playable interaction — **partial**

What exists:

- Companion shared History (one durable milestone per Saga) currently changes
  **lines only**: the Causeway copyist, the Archive reading room, the Larkspur
  board/companion reactions. No interaction's availability, request, or outcome
  changes.
- The four companion personal-arc milestones are durable but dead-end in the
  personal-story presentation; the bond/reflection layer is not live.
- The Guardian Waykeeper line is the strongest causal chain: the Causeway rescue
  (`history.causeway.waykeeper_rescue`) → the Larkspur teaching →
  `history.guardian.waykeeper_training` → Protect grants a one-shot 20 barrier.
  That is a real durable accomplishment changing a later combat response, but the
  rescued person is never identified and the teaching is framed as a discipline,
  not a relationship.
- The Guardian discipline/equipment/mastery layer changes combat and equipment
  interactions, but those are build progression, not lived relationship.

**Verdict:** the third class is partially evidenced by the Guardian Waykeeper
line and not evidenced by a companion relationship. The epoch is **not** closed on
a technicality: the “relationship” form of lived continuity — a person's
remembered experience changing what can happen later — is still missing. This is
also the most distinctive Atlas opportunity remaining: companions are
characterized as capable people with civic judgment, yet that judgment never
changes an ordinary civic interaction.

## Development Strategy Review

**Scale diagnosis.** C remains the active frontier. Episode 60 strengthened the
knowledge→civic form; it did not add a system, schema, item, co-op surface or
verification machinery. A/B hold. D is reconciled and held.

**Value test.** The remaining gap is not more knowledge or more Sagas; it is the
companion/Guardian relationship form. A companion whose remembered experience
changes a request is qualitatively different from another consequence label, and
it uses already-authored personal-arc milestones that currently dead-end.

**Risk test.** The dominant risks are (a) reviving the dead companion-bond /
reflection layer, (b) inventing a generic dialogue or reputation system, and (c)
turning a companion's judgment into a bonus. The next responsibility must instead
change one existing station's **request and response** using an existing
milestone, with no new profile field and no combat modifier.

**Decision.** Select **Remembered Bonds Change a Request** as the next bounded
production responsibility. Keep the rescued-Waykeeper identity repair as an
optional small coherence attachment, not a second episode.

## Next bounded responsibility: Remembered Bonds Change a Request

**Experience.** A Larkspur station that is already about judgment asks for a
companion's judgment when that companion's personal arc has actually been
completed. For example, the Renewal Yard asks Sigrid to decide which repair the
morning can afford when `relationship.sigrid_shared_authority` (or
`relationship.sigrid_enough_is_defense`) is complete; the Teaching Terrace asks
Eira how a public account should be framed when
`relationship.eira_responsible_disclosure` (or `relationship.eira_measure_what_helps`)
is complete. The station's request, the available response, and the resulting
description change; the companion must be present.

**Authority.** Read existing relationship History and the existing station
interaction. Session-local response. No new profile field, History record, item,
reward, combat modifier, dialogue system, quest system or bond score. Do not
revive `CompanionReflectionArea` or the unused bond stages.

**Acceptance intent.**

- without the milestone: the station behaves exactly as now; no companion option
  is offered or fabricated;
- with the milestone and the companion present: the request names that companion's
  judgment; the response differs materially from the ordinary response; the
  companion's line is present-tense and grounded in the completed arc;
- walking away remains valid; re-entry resets the local civic act, while the
  milestone remains durable;
- no profile revision/dictionary change; no new durable state;
- fail-closed focused test for both milestone-present and milestone-absent cases,
  plus a no-companion-present case;
- the existing station and scene contracts are not repurposed.

**Why this closes the class.** It is a durable relationship accomplishment
(personal arc) changing a later playable civic interaction in a place different
from where the arc was earned. It is not a duplicate Saga restoration and not a
numerical quota.

## What not to do next

- Do not add another Saga-consequence label or another knowledge relationship
  merely because Episode 60 succeeded; class 1 and 2 already have multiple forms.
- Do not revive the dead companion chronicle/reflection layer or the
  `saga.feast_without_end` scene.
- Do not add a bond score, reputation, affinity meter or knowledge stat.
- Do not extend co-op, item catalogs, skill trees or verification machinery.
- Do not declare Epoch VI complete from the Guardian Waykeeper line alone.

## Claim ceiling

This review claims: Episode 60 evidences the knowledge→civic class; class 1 is
strongly evidenced; class 3 is partial (Guardian training line only, no companion
relationship consequence); the next responsibility is a selection and scope, not an
implementation. It makes no human-play, balance, presentation-polish or release
claim.
