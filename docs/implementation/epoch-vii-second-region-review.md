# Epoch VII — Second-Region Test: First-Slice Review and Strategy

**Status:** Epoch VII opened by owner direction in Episode 62. One bounded second-
region slice was implemented and exercised at clean exact head
`fffb61f2bf9f5d4fd05d44a678d175bef29b7644` (`VERIFY_OK`, `WORKTREE_DIRTY=false`,
85 registered invocations, 0 failed markers). **Superseded for the epoch verdict by
the Episode 63 assessment** (`docs/analysis/2026-12-10-epoch-vii-assessment.md`):
the portable Hearth, Migrant School, shared passage and Mossbell corrective now
exist, and the seven-clause condition is assessed there. The epoch remained open in
this earlier review; that was correct for its evidence at the time.

## Recovered exit condition

Epoch VII is sufficiently constructed when repository-owned runtime evidence
demonstrates one bounded, materially distinct region with:

1. a distinctive continuity strategy visible in ordinary civic life, institutions,
   Hearth practice, professions, ecology and regional dependencies;
2. one Saga-shaped Concept pressure expressed through that ordinary life;
3. a playable Guardian intervention ordinary competent people could not perform
   alone;
4. an observable restoration or adapted continuation written only through existing
   History/Hearth authority and visible on a later visit;
5. reuse of the existing progression, combat, interaction, History, Hearth and
   travel authorities, with no second world-state authority and no new progression
   schema;
6. at least one arrival/consequence reachable through ordinary travel, or a
   disclosed diagnostic entry with a clear future integration path;
7. the completed First Journey preserved and no regression.

## First-slice assessment

| Clause | Evidence in Episode 62 | Status |
| --- | --- | --- |
| 1. Distinct continuity strategy | Tideweave Reach design + playable raft settlement: mobile Hearth-barge, tide ledger, tow/Assembly, Compact-Keepers, tidecallers/Siftcrabs, regional dependencies, Mooring/Free Tide/Reefbound disagreement | **evidenced in one slice** |
| 2. Concept pressure | Division: clean separation of functioning parts from relationships; civic tow becomes the cut; Even Hand; no generic corruption | **evidenced in one pressure** |
| 3. Guardian intervention | The Guardian holds the Divided Channel anchor with the existing Hold the Line while the far crew re-weaves; ordinary crews can hold their own raft but not both sides | **evidenced** |
| 4. Restoration/continuation | Re-linked moving chain, one fire, tidecaller tow, lit compact ring, one durable `history.tideweave.compact_renewed`; re-entry restores it | **evidenced** |
| 5. Reuse/no new authority | Player/party/camera, `OrdinaryLifeStation`, `SagaTravelArea`, History/`record_world_event`, existing guard major; no new profile/schema/item/reward; one History id and one route marker | **evidenced; two small player helpers and a Journey-UI exception are disclosed** |
| 6. Ordinary travel / diagnostic | Causeway `TideweaveTravel` marker gated by existing `service.regional_travel`; test travels with real input; direct scene load is a disclosed diagnostic path | **evidenced** |
| 7. First Journey preserved | Full local verifier includes the existing First Journey tests; no change to its scenes or authority; Journey footer hidden only inside Tideweave as a presentation exception | **to be confirmed by the exact-head verifier** |

**Verdict:** the slice satisfies the *first-construction* test for Epoch VII at the
repository-runtime evidence class, but it does not make Epoch VII "sufficiently
constructed" as a whole. A region is more than one landing, one civic activity and
one pressure: Hearth progression, a second institution, a fuller ordinary-life
texture and a second regional consequence remain unbuilt. Epoch VII stays open.

## What generalized

- The **player/party/camera/input** stack instantiated in a new scene without
  modification.
- **`OrdinaryLifeStation`** carried the civic interaction (focus, L/K dispatch,
  prompt/result fields) with a scene-local controller.
- **`SagaTravelArea`** carried the Causeway route and return without a new travel
  system.
- **History / `ProgressionService.record_world_event`** carried the durable
  consequence and re-entry state with no schema change.
- The existing **Vanguard guard/Hold the Line** major became the Guardian's
  intervention; the companions' presence supplied the Guard resource in-scene.
- The project's **primitive-prop + Label3D** visual language was sufficient for a
  readable prototype region.

## What needed adaptation

- The HUD is **bespoke** to the region: title, objective, tide ledger, station panel,
  compact progress and hint. There is no shared region-HUD abstraction; this is
  expected at Scale A.
- The global First Journey footer assumed Lantern Vale; it is now hidden by scene
  path in Tideweave. A future region should receive a region-aware objective/footer
  rather than accumulating path exceptions.
- The Causeway route marker was a scene edit; there is no generic "regional
  destination" registry beyond the scene's travel areas.
- The **Hearth-barge is presentation only**. It is not a progression Hearth, has no
  catalog id, services or save state. A real second region needs Hearth integration,
  not a fake one.
- The Division pressure is a **scene-local script** with Area3D pulses and a
  progress label. It uses existing movement/guard/interaction but is not a reusable
  encounter framework.
- Interaction ownership remains a Larkspur corrective concern; the new region has
  no overlapping pollers, but it does not solve the general area-polling pattern.

## Architecture findings

The world model generalizes at the level of **meaning and authority**: continuity
strategy → institutions → ordinary activity → Concept pressure → Guardian
intervention → History-backed continuation. It does **not** yet generalize at the
level of **region assembly**: a new region still needs a bespoke scene, HUD, prop
set, route wiring and pressure script. That is the honest Scale A boundary.

Do not build a "region framework" in response. That would be a new system before a
second region has proved the pattern. The next region work should deepen the same
Reach and extract only what a second concrete region proves it needs.

## Corrective status

- The retained Waykeeper 6 → 8 interaction-ownership anomaly was fixed in Episode
  61, then superseded by the Episode 62 Larkspur scene-level owner.
- The demonstrated Artificer/Sigrid double-dispatch is **fixed** by the bounded
  `LarkspurInteractionOwner`: one press, one recipient; no fall-through; prompt
  names the recipient; the failed-persistence retry is fail-closed. The Waykeeper
  teaching volume moved to `(0, 0.9, 19.0)` `9x3x3` so its centre is reachable.
  Regression: `EP62_INTERACTION_OWNER_OK`. See
  `docs/implementation/larkspur-interaction-owner.md`.
- Remaining open: contested-strip prompts use short participant labels; a manual
  teaching-approach playtest is still worthwhile.

**Episode 63 update:** Mossbell now has a bounded `MossbellInteractionOwner` reusing
the same participant contract; the defect is corrected and regression-tested
(`EP63_MOSSBELL_OWNER_OK`). See `docs/implementation/mossbell-interaction-owner.md`.

## Development Strategy Review

**Scale diagnosis.** Scale A is active; Scale C is retained and exercised through
the new region; Scale D is held; Scale B is conditional. The slice adds no system
depth except two player helpers and a scene-local pressure.

**Value.** The second-region test now has a real playable answer to "can Atlas
generate another coherent civilization?" The answer is yes in miniature: a
different civic practice (tow + ledger), a different Hearth (portable barge), a
different pressure (clean Division), and a different restoration (re-link, keep
moving). That is materially more valuable than another Lantern Vale consequence.

**Risk.** The dominant risks are (a) treating one slice as a finished region,
(b) building a region framework instead of deepening a concrete region, (c) adding
systems to make the region feel different, (d) losing the open Larkspur corrective
in the transition, and (e) scope sprawl into a full campaign.

**Recommendation (for the owner; do not start Episode 63 automatically):** continue
Epoch VII by deepening **Tideweave Reach** rather than opening a third region:
integrate the portable Hearth into existing Hearth authority and services; add one
more ordinary civic institution (for example the Migrant School or the salvage
ledger) that the Division pressure can also transform; and exercise a second later
consequence of the renewed compact on a return visit. That would test whether the
region is a *region*, not a single set piece, before Scale A expands again.

**What not to do:** no generic region/dialogue/quest/bond framework; no second
world-state authority; no new progression schema; no co-op expansion; no Episode 63
start; no claim of human qualification or release readiness.

## Claim ceiling

This review claims one implemented, tested second-region slice and a set of
architectural findings. It does not claim a complete region, a complete Saga, a
second-region campaign, human play, balance, presentation polish or release
readiness.
