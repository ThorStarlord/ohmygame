# Episode 61 — The Courage to Trust: Pilot Evidence

**Status:** retained prepared and natural-Continue evidence, **EPOCH VI SEQUENCE 2
SUBSTANTIAL**. Clean exact-head local verification passed at
`a3626bf8624f9d62224973d6fa04ba44fcaa8934` (`VERIFY_OK`, `WORKTREE_DIRTY=false`,
83 registered invocations, 0 failed markers); receipt
`docs/assets/ep61-verify/receipt.txt`.

## Executive verdict

Sigrid's completed Shared Authority arc now changes a later civic decision. On the
natural first-journey save continued from the title, the player can earn Shared
Authority through its actual personal-story interaction, then enter the Renewal
Yard and find a cooperative morning: Sigrid sets the route constraint, the Mender
owns the call, the Guardian backs it, the selected repair is prepared by moving
workers and signs, the other repair stays on the public queue, and Sigrid holds the
yard edge, available if the choice goes badly.

```
EP61_NO_MILESTONE_OK direct=true cooperative=false
EP61_WITH_MILESTONE_OK council=true axle=true awning=true cooperative=true
EP61_SIGRID_ABSENT_OK direct=true cooperative=false
EP61_COURAGE_TO_TRUST_OK

EP61_CONTINUE_RETURN_OK continue=true return_visit=true council=true
```

## Evidence design

| Case | Progression | What is exercised |
| --- | --- | --- |
| No milestone | Disposable profile with shared Causeway, no personal story; Sigrid present | Existing direct axle/awning choice; no council, no fabricated cooperation |
| Shared Authority | Same progression, then Shared Authority earned through the actual `SigridPersonalStory` interaction; Sigrid present | Council, Mender ownership, axle choice, awning choice, worker movement, route tag, Sigrid hold, unchanged profile, re-entry reset |
| Absent Sigrid | Shared Authority; Sigrid hidden/removed from participation | No council, no route tag, no worker movement, no cooperative line; milestone alone is not enough |
| Natural Continue | Real first-journey bot save (three Sagas, founding pair, shared Causeway), Continue from the title | Causeway return visit; ordinary Causeway→Archive→Larkspur travel; Shared Authority earned through the story; Renewal Yard council and cooperative axle choice |

The natural save is produced by `tests/playthrough_first_journey.gd` with
`KEEP_PLAYTHROUGH_SANDBOX=1`; the bot plays real encounters and travel, and its
profile reaches revision 15 with all three Sagas and the shared Causeway
milestone. `tests/play_ep61_continue_return.gd` then presses Continue, exercises
the return visit, travels, earns the personal milestone (revision 15 → 16, exactly
one commit), and runs the council. Only scene positioning is prepared in this
exercise.

## What the player sees and does

- Without the milestone: the Renewal Yard prompt is the familiar
  `L — Prioritize the Wayhouse axle | K — Prioritize the teaching awning`; the
  selected repair moves to the front bench and the other stays on the queue. The
  Mender stays at their bench, competent and unchanged.
- With the milestone: the summary says Sigrid is here; `L` opens the council
  instead of immediately choosing. Sigrid names both needs and refuses to choose;
  the Mender checks the light and owns the call; the Guardian backs the Mender.
  The Mender and apprentice step to the front bench, the sign reads
  `MENDER'S CALL — AWAITING PRIORITY`, and both priorities remain available.
- After supporting the axle call: the Mender sets the axle on the front bench, the
  apprentice brings the fitting, the awning stays `QUEUE: AWNING`, a
  `ROUTE CONSTRAINT HELD — SIGRID` marker appears at the yard edge, Sigrid holds
  that position, and her line is: *"I set the constraint; the Mender set the
  priority. If the road slips, I will answer for the delay."*
- Asking for the awning first is equally valid: the awning is prepared, the axle
  remains on the queue, and Sigrid's line notes the road can wait one fitting.
- Re-entry resets the civic act; the milestone and the shared Causeway remain.

## Captures

Committed at `docs/assets/ep61-courage-to-trust/`:

Prepared evidence (`prepared/`):

- `01-council.png` — the council body, Sigrid's constraint line, the Mender-owned
  call and the post-council prompt
  (SHA-256 `9F09A78193F36121FBB2715B61FFD8B2516FF4E16F8A770E1BDA5FDD8D0B7DEA`).
- `02-axle-cooperative.png` — axle on the front bench, `MENDER'S CALL`, awning on
  the queue, route-constraint marker, Sigrid's cooperative line
  (SHA-256 `E3077B3EACF17F6C481BBD414FEF866853588D6B856EAA47B47AA4C86F9850B2`).
- `03-awning-cooperative.png` — the alternative priority prepared, axle on the
  queue
  (SHA-256 `76E86DE02A122B6994EAE3DE9596EFDF153026E415B23A3552A8DAA1AFD9F9A0`).
- `00-no-milestone.png` — the ordinary station with no cooperative state
  (SHA-256 `F98B46E5A0304D39CB5003612D6E9DB3BE976A413DD3C5B8A2878EB0B6B87E01`).

Natural Continue (`continue/`):

- `00-continue-causeway.png` — the natural save's restored Causeway, revision 15,
  3/3 Sagas, return-visit crew
  (SHA-256 `F80C30ECA58341F52C622C6972EBBF88E5F76F0851F3C43B0877F2AB3504FE14`).
- `01-continue-council.png` — the council on the natural save
  (SHA-256 `9451110868EDAA3B7380904B9B37D9F2265AFB0F4CB02703C836D08AF07D6642`).
- `02-continue-cooperative.png` — the cooperative axle result on the natural save
  (SHA-256 `DC71DE12BBDC6BDC8A87A3853B71CA28A0060A06E9AC3BA8740D637B54CA852F`).

Each directory has a `manifest.json` with the check booleans, revisions and
preparation disclosure.

## Established

- A companion personal milestone — not shared Saga History, not presence alone —
  changes a later civic interaction's organization, available response and
  observable activity.
- The Mender keeps meaningful decision authority; the Guardian supports rather
  than overrides; Sigrid sets constraints and remains available.
- Both repair priorities remain legitimate; the unselected repair stays on the
  public queue; there is no objectively superior repair reward.
- The civic act is session-local and writes nothing; the personal milestone is
  durable and reloads.
- On the natural Continue path, a Saga restoration consequence (the Causeway
  return visit) and the companion consequence are reachable and exercised with
  ordinary travel and interaction input.

## Not established

- No human play, balance, difficulty or “best choice” claim.
- No claim that the prepared focused test is a natural journey.
- No claim that the Artificer/Sigrid interaction overlap is fixed; it is avoided
  in the Continue exercise and reported as an ownership limitation.
- No full animation, audio, accessibility or presentation-polish claim.
- No co-op/guest claim.
- No claim that every Larkspur station or every companion arc now has a
  consequence.

## Limits

- Prepared disposable profiles for the focused cases; prepared positioning in the
  natural Continue exercise.
- The absent-Sigrid case is a participation proxy (hidden/removed), not a separate
  scene load.
- The route marker is a label-led prop; the Mender/apprentice are simple meshes.
- The natural save is a bot-run sandbox profile under
  `user://playthrough_profiles`, not an owner save.
- Automated 1280×720 windowed captures.
