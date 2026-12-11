# Episode 66 — The Waters That Divide: Pilot Evidence

**Status:** clean exact-head verifier passed at
`3318ee8a13cf9cc0ac0205f1fc744151580b2a9d` (`VERIFY_OK`,
`WORKTREE_DIRTY=false`, 93 registered invocations, 0 failed markers); receipt
`docs/assets/ep66-verify/receipt.txt`. Disposable profiles only; owner save untouched.

## Verdict

Tideweave Reach now has a complete regional Saga. The existing Compact slice is its
opening; the Saga itself is an escalating five-responsibility crossing capped by the
Even Hand, a cooperation boss that is only exposed when three tethers and a companion
are together. The portable Hearth reaches Connected, the School carries the crossing,
a memorial remains, and ordinary Causeway travel returns the player to the changed
Reach.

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

EP66_EVEN_HAND_OK protected=0.15 stability=none restore=input vulnerable=full
window_sever=1 pulse=push,sever kill=combat direct_health_writes=0
```

## Preparation (disclosed)

- Disposable profile under `user://tests/ep66-tideweave/`.
- Causeway mastery is earned through the real encounter authority; Bastion Focus and
  Route Support are existing preparation decisions.
- The **Compact** event is recorded through the existing world-event authority as the
  already-authored Episode 63 prerequisite. The test does **not** claim to have
  replayed the Morning Weave/School intro. Before play it asserts there is no Saga
  History, so Compact is not mastery.
- Travel to the Reach is through the Causeway `TideweaveTravel` marker. Prepared
  positioning moves the player to the authored invitation/wave/tether/boss positions;
  combat, tether restoration and travel use real input/authority.

## Evidence path

1. Ordinary Causeway travel to the Reach.
2. The Compact prerequisite is present but no Saga History; the Saga invitation is
   available.
3. Four escalating responsibilities:
   - Assembly Sift swarms;
   - School Rift Caller, with the School tether severed;
   - salvage Tidebound Warden, with the salvage tether severed;
   - Divided Channel Warden, with the Hearth tether severed.
4. Player restores tethers with L while fighting; crews remain competent.
5. The Even Hand:
   - protected at 15% damage/no stability until all three tethers are restored and a
     companion is within range;
   - a 5s vulnerable window opens only with cooperation;
   - window close severs a tether; every 6s a separation pulse pushes, Fractures and
     severs a tether it reaches;
   - actual player/companion abilities defeat it through combat.
6. Saga History + Connected portable Hearth (five existing domains) + existing
   services + School board + Assembly memorial.
7. Return to the Causeway through the ordinary marker and re-enter; the memorial,
   School board and Hearth state persist.

## What this establishes

- A complete regional Saga with a recognizable beginning (retained ordinary-life
  slice), development (four Division responsibilities), climax (Even Hand), resolution
  (Saga History/Hearth/School/Memorial) and later-life consequence.
- Division is expressed as relationship failure and restored cooperation, not damage
  inflation: the boss is protected until the tethers and companion are together.
- Existing enemy/actor/combat/ability/Hearth/History authority composes the adventure;
  no new generic Saga/quest/encounter framework.
- Compact-only characters do not receive retroactive Saga mastery; First Journey
  remains its three-Saga contract.

## What this does not establish

- The full intro was not replayed in this test; the Episode 62–63 tests remain its
  evidence.
- Human balance/readability/presentation quality; the boss/tethers are primitive and
  headless-verified.
- A second production proof or Epoch IX closure; the Tideweave Saga is the first
  program item.
- A generic Division Saga system or new cosmology authority.

## Limits

- Prepared positioning is used to reach authored points; combat itself is real.
- The Saga postdates the Compact by design; the ordinary intro is retained content,
  not reconstructed.
- Hearth Connection can be partly restored by the prior slice; the Saga's final
  domains are idempotent and do not manufacture a new domain.
- No human/release claim; no Episode 67.
