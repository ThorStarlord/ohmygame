# Epoch VII Assessment After The Hearth That Travels

**Status:** post-Episode 63 assessment and next-frontier recommendation. **Adopted
2026-12-10** by owner direction in the Episode 64 mission; Epoch VII is reconciled
and closed (`docs/decisions/epoch-vii-reconciliation.md`) and Epoch VIII is current.
Verified at clean exact head `2a392cd7b0cb370d67ef7de082bb1abaa2c0111b`
(`VERIFY_OK`, `WORKTREE_DIRTY=false`, 87 registered invocations, 0 failed markers).
This is a reconciliation candidate for the owner; it does not silently change the
governing epoch state. It was adopted in Episode 64.

## Recovered exit condition

Epoch VII is sufficiently constructed when repository-owned runtime evidence
demonstrates one bounded, materially distinct region with:

1. a distinctive continuity strategy visible in ordinary civic life, institutions,
   Hearth practice, professions, ecology and regional dependencies;
2. at least one Saga-shaped Concept pressure expressed through that ordinary life;
3. a playable Guardian intervention ordinary competent people could not perform
   alone, using existing combat/interaction/companion authority;
4. an observable restoration or adapted continuation that writes only existing
   History/Hearth authority and changes a later visit;
5. reuse of the existing progression, combat, interaction, History, Hearth and
   travel authorities, with no second durable world-state authority and no new
   progression schema;
6. at least one arrival/consequence reachable through ordinary travel, or a
   disclosed diagnostic entry with a clear future integration path;
7. the completed First Journey preserved and no regression.

## Clause-by-clause assessment

| Clause | Evidence after Episode 62–63 | Status |
| --- | --- | --- |
| 1. Distinct continuity strategy | Tideweave Reach's mobile raft civilization, portable Hearth-barge, tide ledger, Migrant School, Tide Assembly, Compact-Keepers, tidecallers/Siftcrabs, regional dependencies and internal disagreement. The ordinary activity and failure mode follow from movement/relationship continuity, not a biome reskin. | **met** |
| 2. Concept pressure | Division: clean separation of functioning parts from the relationships that let them function together; the Even Hand; no generic corruption. | **met** |
| 3. Guardian intervention | The Divided Channel demands standing in the cut. Hold the Line remains the distinctive protective solution; the stamina brace (cheaper with Sigrid present) is a bounded alternative; ordinary crews can hold their own raft but not both sides. | **met** |
| 4. Restoration/adapted continuation | Compact History + portable Hearth Connection; the same Hearth kindled with Rest/Field Crafting; school joint lesson and skiff travelling with the Hearth; visible on re-entry; the unselected tow remains legitimate. | **met** |
| 5. Reuse/no new authority | One new Hearth catalog entry using existing `HearthProgressState`/`restore_hearth_domain`/service derivation; one existing `world_event` History; one Causeway route marker; no new profile field, schema, item, reward, relationship score or second world-state authority. | **met** |
| 6. Ordinary travel / diagnostic | The Causeway `TideweaveTravel` marker uses the existing `service.regional_travel`; the focused test travels through it. Direct scene load remains a disclosed diagnostic path. | **met** |
| 7. First Journey preserved | Full local verifier includes the First Journey completion, title, retry, route topology, and bot playthrough; no change to its scenes or authority. Journey footer is hidden only inside Tideweave. | **met at the local verifier class** |

## Verdict

**Epoch VII is sufficiently constructed at the bounded-region, repository-runtime
evidence class.** The region is not a full campaign and does not have a complete
Saga, a connected Hearth, a fifth domain, regional preparation, a full content set
or human play — but those are not required by the exit condition. The absence of a
full campaign is not used as an automatic blocker, and the slice is not merely
another isolated set piece: it now has a real Hearth progression path, a second
institution with its own independent competence and a later Compact consequence.

This is a **reconciliation candidate**. The owner should decide whether to adopt
Epoch VII as sufficiently constructed; this document does not change the governing
epoch state.

## What remains materially unrealized (optional depth, not blockers)

- The portable Hearth is `kindled`; a fifth domain / `connected` stage would make
  the regional network relation explicit.
- The Migrant School has one joint lesson; a second school activity or a
  cross-region lesson exchange with Larkspur's Teaching Terrace would deepen the
  dependency.
- Tideweave has no full Saga; Division has one pressure and one Avatar, not a
  complete seasonal arc.
- The region has no regional preparation of its own; the existing catalog remains
  Lantern Vale-specific.

These are candidates for later Epoch VII or Scale B work only if a concrete
gameplay relationship warrants them. They do not block the exit condition.

## Next-frontier recommendation

**Recommend Epoch VIII — Endgame Atlas as the next-frontier candidate, subject to
owner adoption.** The second-region test has produced a functioning materially
different region; the next strategic question is whether Atlas can reuse
accumulated world, Hearth, History, companion and regional identity in an endgame
shape instead of a disconnected treadmill. A bounded first responsibility should
be selected only after owner adoption (for example one endgame pressure that reads
multiple regional/Hearth histories), not a region-sized expansion.

If the owner prefers to continue Scale B instead, the only warranted expansion is
one concrete gameplay relationship from the Reach's Hearth/school/Compact, not a
generic system. Scale D remains held.

**Do not start Episode 64** or a new region from this assessment.

## Development Strategy Review

**Value.** The strongest result is that continuity through movement is now
mechanical, not thematic: the same Hearth id/service survives a mooring change, and
the school can only carry a joint lesson after the relationship is renewed. This is
a different kind of Atlas evidence from another Lantern Vale consequence.

**Risk.** The dominant risks are (a) mistaking a bounded region for a finished
campaign, (b) adding institutions or Hearth systems to fill space, (c) turning the
portable Hearth into a generic mobile-base framework, and (d) letting the open
Mossbell/interaction limits disappear in the epoch transition. Each is bounded by
the no-new-system rule and the explicit limits above.

**Decision.** Prepare the Epoch VII reconciliation, recommend Epoch VIII, and leave
adoption to the owner. Do not start the next epoch automatically.

## Corrective status

- The Larkspur interaction owner (Episode 62) and the Mossbell interaction owner
  (Episode 63) are implemented and tested: one recipient per press, prompt/recipient
  agreement, no fall-through, failed persistence fail-closed, legitimate alternate
  actions preserved. Mossbell's regression is
  `tests/smoke_ep63_mossbell_owner.gd`.
- Remaining limits: contested-strip prompts use short participant labels;
  `mossbell_hunger.tscn` has no participant areas; the pre-existing unregistered
  `smoke_package_16_mossbell_lived_slice` parse failure remains out of scope.

## Claim ceiling

This assessment claims one functioning second-region slice with a portable Hearth,
Migrant School and Compact consequence at the repository-runtime class. It does not
claim a complete campaign, human qualification, balance, presentation polish or
release readiness.
