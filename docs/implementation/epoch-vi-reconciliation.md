# Epoch VI Reconciliation and Next-Frontier Recommendation

**Status:** reconciliation candidate prepared after Episode 61. **Owner direction
adopted Epoch VII and authorized Episode 62 on 2026-12-10**; this document is
retained as the Epoch VI reconciliation and the evidence for that transition. See
`docs/decisions/epoch-vii-transition.md`. It records evidence and a recommendation;
it does not by itself change the governing epoch state.

## Recovered exit condition

> Epoch VI is sufficiently constructed when repository-owned runtime evidence
> demonstrates that at least **three materially distinct durable accomplishments**
> — one Saga restoration, one interpretive/knowledge act, and one companion or
> Guardian relationship — each change a **later playable interaction** in a
> different place or activity, with at least one reachable through ordinary play
> on the critical/Continue path; and no second durable world-state authority or
> new progression schema is introduced where existing History suffices.

## Class evidence

### 1. Saga restoration → later interaction — **satisfied**

| Durable accomplishment | Later playable interaction | Evidence |
| --- | --- | --- |
| Ruined Causeway restored | Return-visit crew and loads, civic question, second Archive load; traffic | `causeway_return_visit.gd`; `smoke_ep28_return_visit`; **natural Continue** exercise below |
| Silent Archive restored | Reading room, fair copies, catalogue, Cantor reading → Herald opening | `archive_reading_room.gd`, `smoke_ep57_*` |
| Infinite Hunger restored | Mossbell working restoration, feeding/refusal, homecoming cart and Brambleback | `mossbell_restoration.gd`, `smoke_ep59_*`, `play_ep59_homecoming_brambleback` |

Materially different places and activities: Causeway camp coordination, Archive
institutional reading, Mossbell ecological practice, Larkspur homecoming.

### 2. Interpretive/knowledge act → later interaction — **satisfied**

- Cantor's account read at the lectern changes the Herald fight: a declared
  interrupt opens the first Absolute Stillness.
- Episode 60: the same durable reading changes Larkspur's Teaching Terrace — the
  public reader constructs and teaches a teaching index, with reader/listener
  movement and changed civic practice. Session-local, no new state.

Two different places and activities (a boss encounter and a civic teaching
institution), both reading the same durable History.

### 3. Companion relationship → later interaction — **satisfied by Episode 61**

- Durable accomplishment: `relationship.sigrid_shared_authority`, earned through
  the actual `personal_story.sigrid.shared_authority` interaction at Larkspur,
  requiring the genuine shared Causeway milestone. It writes one existing
  `relationship_milestone` History record.
- Later playable interaction: the Renewal Yard's axle/awning priority becomes a
  cooperative morning. Sigrid names the road and lesson constraints without
  choosing; the Mender owns the call; the Guardian backs it; the Mender and
  apprentice move to prepare the selected repair; the unselected repair stays on
  the public queue; Sigrid holds the yard edge, available.
- This is a different activity from the personal-story reflection (civic
  production rather than personal reflection), even though both are in Larkspur.
  The condition allows “a different place **or** activity.”
- Without the milestone, the station's existing experience is unchanged; with the
  milestone but without Sigrid, nothing is fabricated.

This is a relationship consequence, not a bond score, affinity meter, combat
modifier or generic dialogue system.

### Ordinary / critical / Continue path — **satisfied**

The proportionate journey exercise:

1. `tests/playthrough_first_journey.gd` is run with
   `KEEP_PLAYTHROUGH_SANDBOX=1`. The bot plays the real critical path through all
   three Sagas (real encounters and travel input) and leaves revision 15 in
   `user://playthrough_profiles` with the founding pair, all Saga Histories and the
   shared Causeway milestone.
2. `tests/play_ep61_continue_return.gd` loads that save, presses **Continue**,
   sees the restored Causeway return visit (a Saga restoration consequence),
   travels Causeway → Archive → Larkspur through the ordinary markers, earns
   Shared Authority through the actual personal-story interaction (revision
   15 → 16, exactly one commit), reloads the natural save to confirm durability,
   and exercises the Renewal Yard council and cooperative axle choice.
3. Marker: `EP61_CONTINUE_RETURN_OK continue=true return_visit=true council=true`.

This is not a prepared-profile travel claim: the journey and progression are the
bot's own, the Continue button is the returning-player path, and the travel and
interactions are ordinary input. The only preparation is scene positioning for the
specific targets; it is disclosed.

A first run exposed an interaction-ownership overlap: `SigridPersonalStory`
(-16, 1.2, 4) and `ArtificerTraining` (-16, 1.2, 6) share a 4×3×4 shape, so one L
at the story edge wrote both the milestone and an Artificer training (revision
15 → 17). The exercise now stands at (-19, 0.9, 3.0), clear of the Artificer area,
and asserts exactly one personal-story commit. The overlap remains open and is
reported for the independent correction work.

### No second world-state authority or schema — **satisfied**

- No new profile field, schema version, History kind, item, reward, currency,
  relationship score, reputation, quest or dialogue authority.
- The civic acts in Episodes 60 and 61 are session-local; the only durable writes
  are the existing History/milestone authorities.
- The companion consequence reads existing `relationship_milestone` History; it
  does not add a parallel bond system.

## Verdict

**Epoch VI is sufficiently constructed under its adopted exit condition**, at the
repository-runtime evidence class. All three classes have materially distinct
durable accomplishments changing later playable interactions in different
places/activities, and the natural-Continue exercise demonstrates reachability on
the critical/Continue path.

This verdict does **not** claim:

- human play, balance, difficulty or presentation polish;
- that every Saga, every companion or every station has a consequence;
- that the Artificer/Sigrid overlap is fixed;
- that the evidence breadth is release-scale.

**Post-reconciliation correction.** The retained Waykeeper revision 6 → 8 anomaly
was separately identified and corrected after this reconciliation was drafted:
`OriginAcolyte` overlapped the reachable teaching edge, a bounded teaching-first
guard now prevents the duplicate command, and a registered regression proves the
ownership. That correction is independent of the Epoch VI verdict and does not
change it. The Artificer/Sigrid overlap remains open. See
`docs/implementation/waykeeper-training-revision-investigation.md`.

## Next-frontier recommendation

**Recommend Epoch VII — Second-Region Test** as the next construction frontier,
subject to owner adoption.

Rationale:

- Scale C's three consequence classes now have working, distinct forms. Adding a
  fourth Lantern Vale consequence package would mostly repeat proven grammar.
- The unresolved strategic question is whether Atlas's world model generalizes
  beyond Lantern Vale. Epoch VII is explicitly designed to test that, not to add
  another local label.
- Scale D (co-op) is reconciled and held; Scale A/B/D do not have a stronger
  immediate claim than the second-region test.

Cautions and required framing before any Epoch VII construction:

- A second region is a large, content-heavy step; it needs an owner-approved
  bounded first responsibility (for example, one materially different settlement
  and one Saga-shaped pressure), not a region-sized commitment.
- Do not treat this recommendation as an adopted epoch change, a schedule, or
  authorization to start Episode 62.

**Adopted 2026-12-10:** the owner direction in the Episode 62 mission adopted
Epoch VII and authorized its bounded construction. The caution above is retained
as the pre-adoption record; the current transition is in
`docs/decisions/epoch-vii-transition.md`.
- Preserve the Lantern Vale evidence and grammar as the reference case; do not
  retroactively inflate earlier evidence.
- The Artificer/Sigrid overlap remains an independent corrective responsibility and
  is not a prerequisite for the recommendation. The Waykeeper 6 → 8 anomaly was
  separately corrected in Episode 61; it is no longer an open corrective item.

## Development Strategy Review

**Scale diagnosis.** Scale C is now sufficiently developed at the current
evidence class. Further Scale C work should be targeted at named gaps, not
expansion for its own sake. Scale D is held after its bounded reconciliation.
Scale A/B are not the immediate constraint.

**Value test.** The next increment that unlocks the most already-built capability
is the second-region test: it exercises the world model, History, consequence
grammar, companion continuity, progression and presentation in a genuinely new
context. Another Lantern Vale consequence would not test generalization.

**Risk test.** The dominant risks are (a) treating a recommendation as an adopted
epoch, (b) starting a region-sized build without a bounded first responsibility,
(c) duplicating Lantern Vale grammar instead of testing what generalizes, and
(d) losing the open corrective work in the transition. Each is addressed by the
cautions above and by not starting Episode 62 in this episode.

**Decision.** Prepare the reconciliation, recommend Epoch VII, and leave adoption
to the owner. Do not silently rewrite the governing scale/roadmap model.

## What not to do next

- Do not add another Lantern Vale consequence merely because the three classes now
  exist.
- Do not broaden the exit condition into a mandatory companion-roster program.
- Do not claim a natural journey from prepared-profile evidence; the natural
  Continue exercise is the specific claim.
- Do not start Episode 62 or a second region without owner adoption and a bounded
  first responsibility.
- Do not revive the dead companion-reflection layer, add a bond score or turn the
  Mender's call into a superior repair reward.
