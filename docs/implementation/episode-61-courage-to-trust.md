# Episode 61 — The Courage to Trust

**Status:** implemented and verified. Focused checks and the natural-route/Continue
exercise pass. Clean exact-head local verification passed at
`a3626bf8624f9d62224973d6fa04ba44fcaa8934` (`VERIFY_OK`, `WORKTREE_DIRTY=false`,
83 registered invocations, 0 failed markers); receipt
`docs/assets/ep61-verify/receipt.txt`.

## Responsibility

Realize **Remembered Bonds Change a Request** through Sigrid's canonical arc, *The
Weight of Every Road*: a completed personal milestone changes a later Larkspur
civic interaction, not merely a line of dialogue. The encounter is the Renewal
Yard's existing Wayhouse axle / Teaching Terrace awning priority.

## What the milestone actually is

- **Earned:** `personal_story.sigrid.shared_authority` at Larkspur's
  `SigridPersonalStory` area, through the real `world_interact` input.
- **Requires:** the genuine shared Causeway recovery milestone
  (`relationship.shared_causeway_recovery`) — not merely Sigrid's presence.
- **Writes:** one durable `relationship_milestone` History record,
  `history.companion.sigrid.sigrid_shared_authority`, with
  `milestone_id = relationship.sigrid_shared_authority`.
- **Canon:** Sigrid delegates authority while remaining responsible for helping if
  the decision goes badly. The development refines her protective instinct; it
  does not make her passive, and it does not make the Mender incompetent.

The Renewal Yard council checks this personal milestone, **not** the shared Saga
History and not companion presence alone.

## The encounter

### Without Shared Authority (or with Sigrid absent)

The Renewal Yard behaves exactly as before: the player directly prioritizes the
Wayhouse axle (`L`) or the teaching awning (`K`), the selected repair moves to the
front bench, and the other stays on the public queue. The Mender stays at their
ordinary working position; there is no council, no route tag and no cooperative
line. The ordinary Mender is already competent and is not portrayed as failing.

### With Shared Authority and Sigrid present

1. The station summary notes that Sigrid is here and the Mender and route can be
   heard together. The prompt offers
   `L — Hear the Mender and Sigrid | K — Prioritize the teaching awning`.
   `K` remains the ordinary awning choice; the cooperative encounter is optional
   and can be declined by walking away.
2. `L` opens the council. Sigrid names both needs — the axle keeps the evening
   cart on the western route; the awning keeps the children's lesson dry — and
   explicitly does **not** choose. The Mender checks the light and the bench and
   says the yard owns the call. The Guardian backs the Mender's judgment. Sigrid's
   companion line is: *"I can name the road constraint. The Mender names the
   priority."*
3. The Mender and apprentice step to the front bench; the Mender's tool moves with
   them. The front sign becomes `MENDER'S CALL / AWAITING PRIORITY`; both repairs
   remain on the queue.
4. The player can support the Mender's axle call (`L`) or ask for the awning first
   (`K`). Both are legitimate; neither is a mechanically superior reward.
5. The selected repair is prepared on the front bench with an authored Mender and
   apprentice movement; the unselected repair remains on the back rack with the
   `QUEUE:` sign. A route-constraint marker appears at the yard edge, and Sigrid
   holds that position (`Command.HOLD`) instead of following the player away. She
   remains in the party, available to answer for the road consequence; the player
   can re-command her normally.

The cooperative result changes the **organization of the decision** and the
**observable workshop activity**, not the repair's reward, stats, items or world
state.

## Authority and persistence

- The civic act is session-local: `council_heard`, `cooperative`, the selected
  `renewal_choice`, the worker positions, the signs and the route tag all reset
  with the scene. Re-entry starts with the council available again (the milestone
  remains durable).
- The civic act writes no profile field, History record, revision, item, reward,
  relationship score, reputation, dialogue state or combat modifier. The test
  asserts the profile revision and the full `to_dictionary()` snapshot are
  unchanged across the council, the axle/awning choices and re-entry.
- Sigrid's scripted `HOLD` is a session-local companion command; it is not a new
  companion mode or durable stance.
- No new input action: the council is routed through the existing Renewal Yard
  station `L`/`K` interaction. The `WorldConsequenceSite` contract is untouched.

## Files

- `game/scripts/world/larkspur_morning_circuit.gd` — milestone/presence gate,
  council text, cooperative result, dynamic Renewal Yard summary and prompt,
  council/cooperative Sigrid lines.
- `game/scripts/world/renewal_yard_workshop.gd` — council state, Mender/apprentice/
  tool movement, `MENDER'S CALL` sign state, route-constraint marker, Sigrid's
  scripted hold, read-only getters for tests. The existing axle/awning front/back
  bench presentation is preserved.
- `tests/play_ep61_courage_to_trust.gd` — prepared-profile focused test with
  ordinary (no milestone), with-milestone (both priorities, re-entry) and
  milestone-without-Sigrid cases.
- `tests/play_ep61_continue_return.gd` — the proportionate natural-route/Continue
  exercise. It consumes the real first-journey bot save, presses Continue, sees
  the Causeway return visit, travels Causeway → Archive → Larkspur through the
  ordinary markers, earns Shared Authority through the actual personal-story
  interaction (revision 15 → 16, exactly one commit), and exercises the council.
  Only scene positioning is prepared.
- `tests/playthrough_first_journey.gd` — optional `KEEP_PLAYTHROUGH_SANDBOX=1`
  support so the natural save can be continued and inspected; default behaviour
  still cleans the sandbox.

## Verification

Focused markers:

```
EP61_NO_MILESTONE_OK direct=true cooperative=false
EP61_WITH_MILESTONE_OK council=true axle=true awning=true cooperative=true
EP61_SIGRID_ABSENT_OK direct=true cooperative=false
EP61_COURAGE_TO_TRUST_OK
```

The with-milestone case asserts the council text, the Mender's ownership, both
repair choices, the `MENDER'S CALL` / `QUEUE:` signs, the Mender movement, the
route tag, Sigrid's `HOLD` and yard-edge position, the companion line, unchanged
profile revision/dictionary, and re-entry reset with the milestone intact. The
no-milestone case asserts the original direct station behaviour and that no
cooperative state or line is fabricated. The absent case hides/removes Sigrid
from the party group and asserts no council, no route tag, no Mender movement and
no cooperative line even with the milestone.

Natural-route/Continue marker:

```
EP61_CONTINUE_RETURN_OK continue=true return_visit=true council=true
```

Revision evidence: natural bot save at 15; the personal-story interaction commits
exactly one revision (16); the Causeway return visit and the Renewal Yard civic act
write nothing. The natural save reloads with the milestone present.

## Interaction-ownership corrections

The independent diagnostic established the retained Waykeeper revision 6 → 8
anomaly: the reachable south edge of the Waykeeper teaching (`WaykeeperTraining`)
also sits inside the `OriginAcolyte` area, and one `world_interact` press committed
both `origin_job:job.acolyte` and the teaching. A bounded two-file guard now makes
the unrecorded teaching the single owner of that overlap press; after training is
recorded the Origin area selects normally. A null-safe Hearth lookup on body
enter/exit also removes a teardown script error. The registered regression
`tests/smoke_ep61_interaction_ownership.gd` proves the training-first,
Origin-after and Origin-only cases; the investigation record is
`docs/implementation/waykeeper-training-revision-investigation.md`. This
correction is independent of the companion scene and was not a prerequisite for
it.

A second instance of the same class remains open: `SigridPersonalStory` at
(-16, 1.2, 4) overlaps `ArtificerTraining` at (-16, 1.2, 6) through the shared
4×3×4 shape. Standing at (-16, 0.9, 4) and pressing `world_interact` once produced
both `companion_relationship_progressed` and `job_trained`, advancing revision
15 → 17. The Continue exercise stands at (-19, 0.9, 3.0), clear of the Artificer
area, and asserts exactly one personal-story commit. That overlap is reported as
an open limitation; the durable scene-level single-owner arbiter remains future
work.

## Limits

- The prepared focused test uses disposable profiles with directly-earned Saga
  history; the natural-route exercise uses the real bot save but prepared scene
  positioning.
- The absent-companion case hides/removes Sigrid from participation rather than
  representing a different party configuration at scene load.
- Automated headless/windowed runs, not a human session.
- The workshop Mender/apprentice are existing simple meshes; the movement is
  authored but not a full animation. The route tag is label-led presentation.
- The cooperative act does not change repair stats, rewards or difficulty, by
  design; no balance or “best choice” claim is made.
- The Artificer training overlap remains open.
- Guest/co-op replication of the council is out of scope.
