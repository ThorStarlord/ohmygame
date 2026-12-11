# Episode 65 — The Veteran's Choice: Pilot Evidence

**Status:** clean exact-head verifier passed at
`b0236ca2f4e4616e3f757e91afb9f5fbc7754a92` (`VERIFY_OK`,
`WORKTREE_DIRTY=false`, 91 registered invocations, 0 failed markers); receipt
`docs/assets/ep65-verify/receipt.txt`.

## Verdict

Rift Echo now offers a visible veteran preparation choice and an actively played
transformed responsibility. The choice changes the effective problem: Barrage +
Interlocked produced a four-enemy approach with no opening Fracture; Fracture +
Standard produced a three-enemy approach with opening pressure. A Bastion Focus and
Route Support were prepared through existing equipment/regional authority and were
effective. The player and companions fought through actual input/ability authority;
the abort returned to the restored Causeway without writing a first clear or losing
equipment.

## Evidence path

1. Disposable profile built through the real Causeway encounter authority (five
   packs → Connected Hearth), revision and Hearth restored.
2. **Bastion Focus** reforged through existing field crafting; **Route Support**
   selected through existing regional preparation. Both active/effective.
3. At the camp, `L` selects Rift Barrage; `K` selects Interlocked Trial. The marker
   displays the practical responsibility differences; the Tidewise option is visible
   but not taken.
4. `I` enters Rift Echo. Active modifier/difficulty match the visible selection; HUD
   shows Rift Barrage; further selection is rejected while active.
5. Prepared positioning at the approach trigger; combat is played through movement,
   basic attacks and ability rotation. Six player abilities and twenty-two companion
   abilities are accepted; actual enemy health loss is 290 across four enemies.
6. `O` aborts before the boss: no first clear, no revision, Bastion Focus and Hearth
   state preserved.
7. Contrast profile with Tideweave absent uses Fracture + Standard: three enemies,
   225 actual damage, same active-play method.

```
EP65_PREPARATION_OK equipment=bastion preparation=route_support
EP65_SELECTION_OK modifier=barrage difficulty=interlocked frozen=true
EP65_ACTIVE_COMBAT_OK abilities=6 companion_abilities=22 damage=290.0 enemies=4
EP65_ABORT_OK durable=true first_clear=false
EP65_CONTRAST_OK modifier=fracture difficulty=standard enemies=3 damage=225.0
EP65_VETERAN_CHOICE_OK
```

## What this establishes

- The authored modifier/difficulty authority is player-facing and visibly tied to
  effective configuration.
- Preparation is a real decision using existing equipment/regional systems, not a
  fabricated bonus.
- Transformed combat is actively playable; input requests are not counted as
  success, and actual ability signals/health loss are the evidence.
- The challenge configuration is frozen for the attempt.
- Abort is non-destructive: no first clear, no revision, equipment/Hearth preserved.
- The two configurations produce materially different enemy counts/pressure.
- Bidirectional context isolation is corrected: Chronos cannot open during Atlas,
  Atlas cannot open during Chronos, ordinary travel refuses during Atlas, and
  Retry/Journey title exits clear transient contexts while Retry preserves the
  active attempt. Durable identity and first-clear idempotency are covered by
  `EP65_CONTEXT_AUTHORITY_OK`.
- Echo Chorus is composed end to end in the Silent Archive:

```
EP65_ECHO_CHORUS_OK first_clear=true lucid=true hush_pressure=true split_asymmetric=true canonical_gate=true return=true replay_idempotent=true defeats=0
```

  Hushed applies resource pressure at each encounter start; Split removes it and
  makes the two wings asymmetric. The full five-pack path is actively played with
  player/companion input, canonical gates still open, Herald is defeated, Lucid is
  earned exactly once, return works, and the Split replay is idempotent. Resonant
  Focus is deliberately not a gate: its interrupt bonus has no magnitude threshold
  in the existing Herald authority, so forcing one would change ordinary behavior.

## What this does not establish

- A complete actively played Rift Echo five-pack route; only the approach
  responsibility is actively fought, with a contrasting configuration. The full
  Rift first clear remains Episode 64's composed/scaffolded evidence.
- Human balance, readability, presentation polish or release readiness.
- Echo Chorus presentation qualification; the Hushed/Split distinction is verified
  structurally (scene nodes, labels, colours), not by screenshot.
- Epoch VIII closure; the reconciliation is a candidate.

## Limits

- Prepared positioning at the camp/trigger is disclosed; route walking is not the
  subject of the Rift evidence.
- The bot's movement/attack decisions are deterministic, not a human skill claim.
- The contrast uses a separate disposable profile and the same preparation decisions.
- Owner save untouched; no live profile used.
- Legacy Package 28/31 smokes remain historical parse failures; the new tests cover
  the current surfaces.
