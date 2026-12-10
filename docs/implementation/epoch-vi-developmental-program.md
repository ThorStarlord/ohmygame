# Epoch VI — Consequential Living Continuity: Developmental Program

**Status:** adopted with the Epoch V → Epoch VI transition (2026-12-10). Sequence 1
(The Teaching Index) was implemented in Episode 60; Sequence 2 (Remembered Bonds
Change a Request) in Episode 61. The exit condition is now evidenced at the
repository-runtime class; see
`docs/analysis/2026-12-10-epoch-vi-reconciliation.md`. That reconciliation is a
candidate and recommends Epoch VII; it does not change the governing epoch state
without owner adoption.

**Governing purpose** (`docs/decisions/construction-scale-and-roadmap-model.md`):
deepen Scale C so accumulated history changes later lived experience. Prefer
authored persistent consequences and soft reactivity over combinatorial branching.

## What counts as a consequence

| Class | Meaning | Current state |
| --- | --- | --- |
| Presentation | A label/site/prop shows a completed Saga | Built (`WorldConsequenceCatalog`, sites) |
| Same-visit civic act | A session-local decision changes what people do in this visit | Built (Causeway return visit, homecoming feeding) |
| Durable knowledge → combat | A durable interpretive act changes a later fight | Built once (Cantor reading → Herald opening) |
| Durable record → later civic/expedition interaction | A durable accomplishment changes a later playable interaction in another place or activity | **Largely missing — Epoch VI's target** |
| Human recognition/attachment | A person notices and values the change | Deferred to field qualification |

The target class is not "more labels". It is a later interaction that a player can
only have because of something they actually did and kept.

## Recovered continuity assets

Summarized from a read-only source inventory at `25aef5e`; exact file lines are in
the inventory record in the Program Review below.

| Area | What already changes | Limit |
| --- | --- | --- |
| **Ruined Causeway** | Return-visit crew, two valid answers, second Archive load; traffic walker after the rescue; consequence sites; Hearth services | The crew's answer is session-local and has no cross-scene consumer; traffic is presentation |
| **Silent Archive** | Durable folio + reading; Herald opening; catalogue label; fair copies at the Causeway; Archive Relay combat modifiers | Knowledge's only gameplay use is the Herald fight; the fair-copy delivery is a read-only note; Relay is not knowledge-derived |
| **Mossbell** | Post-Hunger beds/bell/scar; feeding and refusal at the yard; measured provision cart at Larkspur | No durable trace of feeding; restoration presentation is place-local |
| **Larkspur** | Six-station morning circuit; board/table lines derived from Saga consequences; homecoming cart + Brambleback feeding; renewal priority | The board explicitly asks for an Archive "teaching index" and never consults the actual reading; renewal choice is session-local |
| **Companions** | Durable shared History per Saga; four personal-arc milestones; personal-story areas; companion lines in return scenes | Milestones dead-end after completion; the bond-stage layer is dead code; remembered experience changes only dialogue |
| **Guardian** | Training from History; disciplines; mastery; Legacy Technique; equipment; mastery/teaching sites | The Waykeeper rescue→teaching→tactical Protect barrier is the one strong accomplishment→possibility grammar; mastery reflection is label-only |

### Verified source inversions to avoid

Do not treat these as built because a document mentions them:

- `companion_reflection_area.gd` calls catalog functions that do not exist; its
  nodes are unplaced and its two smokes are unregistered. The "shared chronicle"
  layer is dead.
- `civic_stabilization_area.gd` references `saga.feast_without_end`, which is not
  a supported Saga. Its scenes are off-route and its smoke unregistered.
- "Hunger Equilibrium" and "Silence Resonance" are equipment imprints, not place
  mechanics.
- `larkspur_morning.tscn`/`larkspur_hunger.tscn` are off-route; `larkspur_commons.tscn`
  is the route's Larkspur.
- The Pair 16/17 companion-bond model is not live in play.

## The central unrealized relationship

Larkspur's public board already says:

> *"An Archive request asks for a teaching index; the crossing copies stay at the
> Causeway, not Larkspur."*

The Cantor's account **is** that teaching index. The player can recover and read
it in the Silent Archive, and the knowledge is durable History
(`history.silent_archive.index_read`) — yet no civic or expedition interaction
ever consults it. The request is authored, visible, and unanswered.

This is the strongest available connection because it composes three already-built
accomplishments at the place the player returns to:

1. the Silent Archive restoration (`ARCHIVE_READERS_RETURN`);
2. the optional interpretive reading (`index_read`);
3. Larkspur's civic practice (the board/reader).

It requires **no new durable state**: the reading is already durable and
inspectable. It converts a standing request into an answered civic act rather
than a longer label. It preserves the reading's optionality: without the reading
the request remains open; with it, the player can answer.

## Candidate comparison

| Candidate | Composition | New durable state | Player-visible change | Verdict |
| --- | --- | --- | --- | --- |
| **R1. The Teaching Index** | Archive knowledge + Larkspur civic board | **None** | Board request answered; reader replies; Archive practice changes for the visit | **Selected** |
| R6. Three loads at the crossing | Causeway + Archive + Mossbell | None | The homecoming camp stages all three institutions' ordinary work | Strong, but mostly a third presentation state; retain as a later composition |
| R4. The person behind the rescue | Waykeeper rescue + Larkspur teaching + Causeway traffic | None | The rescued survivor is the teacher the player meets | Small, high coherence; attach as a later repair |
| R3. Remembered bonds change a request | Companion personal-arc milestone + civic station | None | A station asks for the companion's judgment; response differs | Strong; needs a natural milestone profile; second priority |
| R5. Mastery becomes teaching | Mastered Job + Larkspur Teaching Terrace | One History record | The Guardian teaches; an apprentice changes | Correct direction but needs a new world-event record kind/command; defer |
| R2. Archive Relay honesty | Archive reading + preparation ledger | None | Preparation states one true learned thing | System-semantics change, HUD payoff; defer |

Rejected shapes: a new knowledge score or profile field (second durable authority);
an "Archive Insight" core/imprint (item-catalog growth); a generic dialogue/quest
system; guest replication of Archive knowledge (co-op expansion); a new verifier
framework.

## Epoch VI program

### Sequence 1 — The Teaching Index (next bounded responsibility)

**Experience.** The player returns to Larkspur. The recitation board still asks for
the Archive's teaching index. If the Guardian actually read the Cantor's account,
the reader at the board can be told what it says: the player supplies the account
from knowledge, not as a teleported copy. The board's ARCHIVE line changes to the
given account; the reader answers differently; a companion line appears only with
real shared Archive History. The act is session-local, can be repeated on re-entry
because the knowledge is durable, and writes nothing. Without the reading, nothing
is offered and nothing is fabricated.

**Why it is Epoch VI, not a subsystem.** It uses existing History, existing
interaction grammar, and existing consequence presentation. It adds one connective
scene and one changed civic reply. No profile/schema, no co-op, no item, no skill
tree, no generic quest/dialogue machinery.

**Authority.** Derived read of `history.silent_archive.index_read` plus the
existing `ARCHIVE_READERS_RETURN` consequence. Session-local act; no durable
write. Must not edit the existing `WorldConsequenceSite` (the registered
`smoke_world_consequences` contract requires direct children and catalog-equal
label text); add a sibling.

**Acceptance intent.**
- without `index_read`: no offer, board unchanged, no fabricated account;
- with `index_read`: the offer appears; answering changes the board line and the
  reader's reply within the visit; a companion line appears only with real shared
  Archive History;
- the player can walk away at any point; re-entry resets the act while the
  knowledge persists;
- no profile revision/dictionary change, no new History, no new profile field;
- focused headless smoke plus an optional rendered capture; registered in the
  verifier with an exit-code guard.

**Risks.** Becoming "a better label". Mitigation: the acceptance test must fail if
the reader's reply and the board line do not both change, and the act must be an
answer to the existing request, not a new sign.

### Sequence 2 — The person behind the rescue (coherence)

Name the rescued Waykeeper as the teacher the player meets at Larkspur, so the
Causeway walker and the teaching prompt refer to one person. Derived from
`history.causeway.waykeeper_rescue`; no new state. Small, but repairs the feeling
that one act produced two unrelated unlock conditions.

### Sequence 3 — Remembered bonds change a request

A completed personal-arc milestone makes a Larkspur station ask for that
companion's judgment, changing the response and the renewal-yard priority. Derived
from existing relationship History; no new state. Requires a profile with a real
milestone, so the evidence must use the normal relationship command path.

### Sequence 4 (deferred, needs design) — Guardian mastery as teaching

A mastered Job lets the Guardian teach at the Teaching Terrace, producing a durable
record and a changed apprentice response. Needs either a truthful world-event
record kind or a bounded new command; do not reuse `record_training` (its
`kind="training"` would misdescribe a civic act).

### Sequence 5 (deferred) — Archive Relay honesty

When Archive Relay is active and the account was read, the preparation ledger
states one true learned thing instead of only numeric modifiers. This is a system
semantics change; take it only if the informational promise is judged worth the
preparation surface change.

### Explicitly out of scope

Co-op infrastructure, prediction, Internet, matchmaking; new items/cores/imprints;
skill trees; a knowledge score or reputation; a generic dialogue/quest/relationship
DSL; a second world-state catalog; new verification machinery; revival of the dead
companion-chronicle or feast-without-end layers.

## Proposed Epoch VI exit condition

> Epoch VI is sufficiently constructed when repository-owned runtime evidence
> demonstrates that at least **three materially distinct durable accomplishments**
> — one Saga restoration, one interpretive/knowledge act, and one companion or
> Guardian relationship — each change a **later playable interaction** in a
> different place or activity, with at least one reachable through ordinary play
> on the critical/Continue path; and no second durable world-state authority or
> new progression schema is introduced where existing History suffices.

Not required: human qualification, release readiness, combinatorial branching, a
settlement-history simulation, or a consequence for every Saga beat.

## Development Strategy Review

**Scale diagnosis.** A — hold (sufficient breadth). B — hold (mature for the
phase; no new Jobs/items). C — **active frontier**, because the retained world,
companion and Saga accomplishments are mostly visible as labels and same-visit
gestures; only one durable knowledge act changes later play. D — reconciled for the
bounded local co-op path and held; do not extend by default.

**Value test.** R1 increases C and unlocks existing A/B content (the Archive
reading, Larkspur's institutions, Eira's competence) as one experience. It creates
a qualitatively new player experience (knowledge answered in public) rather than
quantity. No other dimension is limiting it.

**Risk test.** The dominant failure is turning continuity into better signage. The
program's acceptance tests therefore require a changed interaction/response, not
only text. The second risk is scope creep into a dialogue system; R1 uses the
existing HUD/Area3D/Label3D grammar.

**Decision.** Transition to Epoch VI and select **R1 — The Teaching Index** as the
next bounded production responsibility. Keep R6/R4/R3 as later compositions, R5
and R2 as deferred design items.

**Claim ceiling.** This program is a selection and design authority. It claims no
implementation, no player experience, no human recognition, no balance, and no
release readiness. The Epoch V transition's clause-2 interpretation and limits are
recorded in `docs/decisions/epoch-v-exit-reconciliation.md`.

## Source evidence and unresolved limitations

- Continuity inventory: `game/scripts/progression/world_consequence_catalog.gd`;
  `game/scripts/world/{causeway_return_visit,larkspur_morning_circuit,larkspur_homecoming,mossbell_restoration,mossbell_ordinary_practice,causeway_archive_reader,archive_reading_room,archive_folio,archive_lectern}.gd`;
  `tests/smoke_{world_consequences,ep28_return_visit,ep29_causeway_copies,ep32_homecoming}.gd`;
  `docs/implementation/remembered-route-places.md`, `episode-28-return-visit.md`,
  `episode-29-archive-reading.md`, `episode-29-causeway-copies.md`.
- Knowledge constraints: `.sensemaking/knowledge/world-continuity*.json`
  (derived-only rule: a consequence needing a fact History does not hold reopens
  the durable-world-state-authority question; do not add profile state casually).
- Unresolved: the folio legacy save path; the training transaction revision
  anomaly; guest environment parity; no ordinary Guardian demonstration; no human
  play; the dead companion/feast layers remain unreconciled and must not be
  revived accidentally.
- The next responsibility must not start until the closure commit's exact-head
  verification is recorded.
