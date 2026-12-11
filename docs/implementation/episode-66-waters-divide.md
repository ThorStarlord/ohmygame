# Episode 66 — The Waters That Divide

**Status:** implemented and verified at clean exact head
`3318ee8a13cf9cc0ac0205f1fc744151580b2a9d` (`VERIFY_OK`,
`WORKTREE_DIRTY=false`, 93 registered invocations, 0 failed markers); receipt
`docs/assets/ep66-verify/receipt.txt`. Epoch VIII is reconciled and closed; Epoch IX
— Production Breadth is current. No Episode 67 is started.

## 1 — Epoch transition

- Epoch VIII is adopted as closed under its documented bounded repository-runtime
  standard. Rift Echo's prepared complete route/bounded active combat and Echo
  Chorus' full active route are preserved as distinct evidence; companion
  participation is not conflated with biographical consequence.
- Epoch IX — Production Breadth is adopted: **Scale A active**, Scale B/C retained
  and composed, Scale D held. The finite production program is one complete
  Tideweave Saga plus one additional production proof selected by DSR, followed by a
  release-shaped coherence pass. It is not a count quota.

Records: `docs/decisions/epoch-viii-reconciliation.md`,
`docs/decisions/epoch-ix-transition.md`.

## 2 — Tideweave as a complete Saga

The Episode 62–63 slice is retained as the opening, not reconstructed. A new
`ProgressionCatalog` Saga (`saga.tideweave.waters_divide`) adds five milestones and
five encounter packs:

- `pack.tideweave.arrival` → Assembly/shelter;
- `pack.tideweave.school` → School/memory;
- `pack.tideweave.salvage` → salvage/people;
- `pack.tideweave.warden` → channel/craft;
- `pack.tideweave.even_hand` → Crossing/connection.

The final Saga History is `history.saga.tideweave_waters_divide`. The existing
`history.tideweave.compact_renewed` remains a world event and is a **prerequisite**
for the Saga invitation, not mastery. A character who completed only the slice has
no Saga milestones and is not retroactively granted Saga History. First Journey
continues to enumerate its original three Sagas explicitly; Tideweave is a fourth,
separate Saga.

## 3 — Adventure sequence

`TideweaveSagaDirector` is a bounded scene director, not a generic quest framework:

1. After the Compact, an invitation at the Assembly begins the crossing.
2. Four escalating responsibilities (Sift swarm, School Rift Caller, salvage
   Tidebound, channel Warden) use the existing encounter director, transformed
   Tideweave enemies and canonical gates/area authority.
3. Each stage severs one of three tether anchors (Assembly/School/Salvage-Hearth).
   The player restores a tether with the existing `world_interact` (L) while
   fighting; ordinary crews remain competent, but the relationship is missing.
4. The Even Hand arrives at the Divided Channel. It is protected (15% damage, no
   stability) until all three tethers are restored and a companion is within 8m.
   Cooperation opens a 5-second vulnerability window; window close severs a tether.
   Every 6s a separation pulse pushes party actors, applies existing Fracture and
   severs a tether it reaches. Normal line/area strikes use existing authority.
5. The player must repeatedly restore the conditions of cooperation, use protective
   positioning/abilities and keep a companion close. Different Jobs contribute
   through existing damage, stability, interrupt, healing and protection tools.
6. Resolution writes the Saga History, connects the portable Hearth through the five
   existing Tideweave domains, unlocks existing services, updates the School board
   and raises a **Saga Memorial** at the Assembly.

No new enemy status, schema, region, dialogue/quest framework or generic boss system
is added. The Even Hand uses `Combatant`, `StabilityState`, `PrototypeLineStrike`,
`PrototypeAreaStrike`, `apply_external_push` and existing interaction authority.

## 4 — Active evidence

`tests/play_ep66_waters_divide.gd` prepares only the already-authored Compact event
and Causeway mastery through existing authority, then travels from the Causeway to
the Reach and plays the Saga:

```
EP66_SAGA_BEGIN_OK compact_only=false
EP66_WAVE_OK index=0
EP66_WAVE_OK index=1
EP66_WAVE_OK index=2
EP66_WAVE_OK index=3
EP66_COOPERATION_OK tethers=3 companions=true
EP66_SAGA_CLIMAX_OK abilities=10 companions=132 damage=1406.0
EP66_LATER_LIFE_OK
EP66_WATERS_DIVIDE_OK
```

The run:
- asserts the character had no Saga History before the sequence;
- starts from the real Compact prerequisite, not fabricated mastery;
- teleports only for prepared positioning; all combat is real input/ability and
  companion AI, with actual enemy health loss;
- restores tethers with actual L interaction;
- verifies the Even Hand was protected before cooperation, opens only with all
  tethers + companion proximity, and is defeated through combat;
- verifies the Saga History, Connected Hearth, memorial and School consequence;
- returns through the ordinary Causeway travel marker and re-enters; the memorial,
  School board and Hearth state persist.

`smoke_ep66_even_hand.gd` additionally pins the boss contract:

```
EP66_EVEN_HAND_OK protected=0.15 stability=none restore=input vulnerable=full
window_sever=1 pulse=push,sever kill=combat direct_health_writes=0
```

## 5 — Files

- `game/scripts/progression/progression_catalog.gd` — Tideweave Saga/milestones,
  history/unlock, Hearth/scene mapping.
- `game/scripts/content/encounter_catalog.gd` — Tideweave enemies/packs.
- `game/scripts/runtime/encounter_director.gd` — Even Hand special scene.
- `game/scripts/world/tideweave_saga_director.gd` — bounded Saga sequence.
- `game/scripts/world/tideweave_tether.gd` — positional tether interaction.
- `game/scripts/runtime/even_hand_boss.gd`,
  `game/actors/even_hand_boss.tscn` — cooperation boss.
- `game/scripts/world/tideweave_reach.gd`, `game/tideweave_reach.tscn` — Saga
  hooks, memorial, School/Hearth later state.
- `tests/play_ep66_waters_divide.gd`, `tests/smoke_ep66_even_hand.gd`.
- `scripts/verify.ps1` — registrations.

## 6 — Creative and architectural discoveries

- Division is strongest when the **boss protects a relationship, not a health bar**.
  The Even Hand is not defeated by endurance; it is exposed when three tethers and a
  companion are actually together.
- The existing portable Hearth/School/Assembly already contain the Saga's ordinary
  life. The production work was to make Division escalate through them, not to add
  another institution.
- A Boss can use existing line/area/stability/push authority while feeling materially
  different; no new combat subsystem was needed.
- The Compact world event and Saga History must remain separate. Requiring the
  Compact but not treating it as mastery preserves prior slice characters without
  retroactive awards.

## 7 — Limits

- The focused test starts from a prepared Compact event and does not replay the
  Episode 62–63 Morning Weave/School introduction; those are retained and separately
  tested. The Saga is post-Compact by design.
- Prepared positioning is used to reach each wave/tether/boss; combat itself is
  actual input/ability/companion play. This is not a human skill claim.
- The Hearth reaches Connected through the five existing domains; no domain was
  manufactured, but the slice's prior domains can make the last stages partly
  redundant (idempotent, not invalid).
- The Even Hand and tethers use primitive geometry and labels; no production art,
  audio, animation or cinematic claim.
- No human balance/readability/release qualification; no Episode 67.
