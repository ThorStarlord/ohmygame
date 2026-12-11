# Epoch IX — Final Product Experience Integration

**Status:** final bounded integration increment; no third production proof and no
Episode 68. Clean exact-head verifier at `565879fcf46f0e855d28d6869c82041c2f5da7fe`
(`VERIFY_OK`, `WORKTREE_DIRTY=false`, 96 registered invocations, 0 failed markers);
receipt `docs/assets/epoch-ix-final-verify/receipt.txt`. Human qualification is not
claimed.

## 1 — Recovered product envelope

Atlas is a continuing single-player heroic life in Lantern Vale, not a single
three-Saga campaign. The constructed envelope is:

1. **Title / Continue** — one durable profile, Begin/Continue at the Causeway.
2. **First Journey** — three Sagas: Ruined Causeway, Silent Archive, Mossbell
   (Infinite Hunger). Completion is a distinct ending, not the end of the world.
3. **Restored regional life** — Causeway camp, Silent Archive, Mossbell, Larkspur
   ordinary-life surfaces, Hearth services, equipment/preparation.
4. **Tideweave Reach** — ordinary arrival and Morning Weave, Compact acquisition,
   Migrant School/Tide Assembly/salvage dependencies, and the complete
   **The Waters That Divide** Saga with the Even Hand.
5. **The Warning That Travels** — Archive salvage record → interregional return →
   Tideweave disclosure/escort → channel warning → persistent later-life route.
6. **Endgame Atlas** — transformed replay of mastered Causeway/Archive.
7. **Chronos** — historical reactivation of mastered Saga contexts.

First Journey remains **three Sagas**. Tideweave's Compact is not Saga mastery.
Atlas and Chronos remain distinct from each other and from ordinary travel.

### Reachability and discoverability

| Journey | Exists | Reachable | Discoverable | Integrated | Actively exercised |
| --- | --- | --- | --- | --- | --- |
| First Journey | yes | title Begin | title/story | yes | full bot playthrough, `3/3`, 0 defeats |
| Continue after completion | yes | title Continue | title status/detail | now yes | playthrough continues to Tideweave |
| Tideweave ordinary arrival | yes | Causeway V | route marker/HUD | yes | Ep62–63 checks |
| Tideweave Compact | yes | Morning Weave | station/ledger | yes | Ep63/66 |
| Tideweave Saga | yes | Compact + invitation | Saga station/HUD | yes | Ep66 full |
| Warning expedition | yes | Compact + Archive record + Tideweave station | title, Archive HUD, station HUD | now yes | Ep67 layered, custody, public |
| Atlas | yes | mastery + camp marker I | camp legend | yes | Ep64/65 |
| Chronos | yes | mastery + Hearth service B | corrected "(mastered Sagas only)" | yes | Ep65 context checks |

## 2 — Discoverability and orientation corrections

### Title

After First Journey completion the title previously left the default "complete three
Saga paths" detail visible. It now explains:

- continue at the Causeway and use V at route markers;
- Tideweave Reach and the Silent Archive retain ordinary work;
- the Tideweave route opens after the Compact;
- **a Tideweave salvage record waits in the Silent Archive** before the warning is
  done;
- completed crossing/warning states are acknowledged.

No mandatory checklist or new quest tracker was added.

### Warning discovery chain

- **Tideweave reason:** the Tideweave warning station explains that a salvage record
  waits in the Silent Archive.
- **Return purpose:** the Archive record station identifies the hazard pattern and
  the need for local water knowledge; its HUD says `RECORD ACKNOWLEDGED`.
- **Return destination:** ordinary travel back through the Causeway; the station's
  HUD names the choice.
- **Disclosure/escort:** public warning (L), controlled custody (K), or layered
  warning (U, only with Eira's Responsible Disclosure milestone).
- **Later life:** a warning navigator and traveling raft consult the route; the
  route marker and HUD preserve the selected arrangement.

The station no longer sits inside the Migrant School interaction volume; the parent
Tide Assembly station panel is cleared while the warning station is focused.

## 3 — Interaction and context corrections

- **X double dispatch removed.** Player major ability remains X; Tidewise passage
  and the layered warning choice now use **U** (`adventure_special`). Layered U is
  shown only with the genuine Eira milestone and while Eira is present.
- **Job-appropriate Hold the Line.** The Tideweave HUD says `X Major | K Brace`; the
  holding prompt names Hold the Line only when the current Job actually has
  `ability.vanguard.hold_the_line`. Other Jobs are told to brace.
- **Dead companion brace path.** Sigrid's brace discount and her "I have the far
  side" line now require a living Combatant. A dead Sigrid does not reduce the brace
  cost or claim participation.
- **Chronos wording.** `B Chronos (mastered Sagas only)` replaces the unconditional
  "after mastery" claim.
- **Incomplete Saga recovery.** Returning to an unfinished Tideweave Saga shows
  `N / 5 responsibilities remembered` and `L — Continue the crossing`; progress is
  durable milestones, not a new checkpoint system.
- **Warning persistence** fails closed and remains retryable; it does not mark the
  warning set when History cannot be written.
- **Warning lifecycle** is profile-scoped; profile replacement and explicit title
  exit reset it. Mid-run abandonment leaves no durable completion. Atlas/Chronos and
  an active Tideweave Saga block the station.
- **Enemy strike teardown.** Area/line/hook strikes no longer call `add_child` on a
  null `current_scene` during scene teardown.

## 4 — Warning later-life activity

The prior `WarningPassageMarker` was primarily textual. It now includes:

- a **Warning Navigator** at the Reach with a visible post;
- a **LaterWarningCrew** raft;
- an L interaction that reports the selected public/custody/layered route and sends
  the crew down the marked channel;
- a HUD line near the marker and the mode-specific 3D marker text.

This is a modest observable consequence, not a new quest/reputation system or a
second adventure.

## 5 — Public-warning route exercised

`tests/play_ep67_warning_travels.gd` now exercises three disposable profiles:

- Eira + Sigrid milestones → layered warning (3 responsibilities);
- no milestones → controlled custody (3 responsibilities);
- no milestones → public warning (4 responsibilities).

The public route is materially different: an earlier, broader warning with more
escort exposure. The test asserts no Saga milestones or Gold from any warning path.

## 6 — Connected journey and lifecycle evidence

- `playthrough_first_journey.gd` now continues from the completed title into the
  Causeway and reaches Tideweave by ordinary V travel:
  `FIRST_JOURNEY_CONTINUE_OK`, `FIRST_JOURNEY_PLAYTHROUGH_OK`.
- `smoke_ep67_warning_lifecycle.gd` asserts profile replacement isolation, title-exit
  reset, fail-closed locked-profile persistence, and one committed warning History.
- `play_ep67_warning_travels.gd` asserts interregional travel, real combat, all three
  disclosure modes, one History, no Saga/Gold, navigator consultation, and later
  re-entry.
- Existing Ep66/65/64/63/62 checks retain Saga, Atlas, Chronos, Hearth and context
  authority.

## 7 — Presentation evidence

Windowed 1280×720 captures (prepared disposable profile; the capture utility uses the
authored warning start directly when the window drops a just-pressed edge—active play
covers the real press):

- [Title continuing](../assets/ep67-final-product/01-title-continuing.png)
- [Archive salvage record](../assets/ep67-final-product/02-archive-salvage-record.png)
- [Warning disclosure station](../assets/ep67-final-product/03-warning-disclosure-station.png)
- [Warning escort](../assets/ep67-final-product/04-warning-escort.png)
- [Later warning route](../assets/ep67-final-product/05-later-warning-route.png)

Inspection found and corrected: the warning station's initial placement overlapped
the Migrant School volume and a competing Tide Assembly panel; the warning HUD hint
was not created because the child station ran before the parent HUD; and the later
route text duplicated its heading. Primitive geometry/labels remain; no production
art or human readability claim.

## 8 — Verification-integrity correction

`smoke_package_12_second_scene` now sets the active scene, uses a 15-second watchdog
that exits non-zero on incomplete execution, and clears the scene before teardown.
Enemy strikes guard against a null/freed current scene. The test passes cleanly
without the prior `add_child` teardown error.

## 9 — Six Epoch IX exit clauses

1. **Tideweave complete Saga** — satisfied; Compact remains distinct; First Journey
   remains three Sagas.
2. **Additional production proof** — satisfied by The Warning That Travels.
3. **No generic framework** — satisfied; the Warning session is one bounded
   transient adventure session; no quest/knowledge/navigation framework was added.
4. **Preserved authority** — satisfied; First Journey, Atlas, Chronos, History/
   Hearth/equipment and ordinary travel are retained; key U resolves the last
   player-facing collision.
5. **Evidence** — full local verifier at the final clean exact runtime/tests head;
   receipt recorded separately; focused checks fail closed.
6. **Production value** — satisfied at the construction ceiling: distinct companion
   roles, meaningful disclosure tradeoff, escort climax, continuing warning, and
   integrated Continue→Tideweave path. Human qualification remains deferred.

## 10 — Disposition

Epoch IX is sufficiently constructed as a **reconciled construction epoch**. The
remaining work is field/release qualification, not another content proof. Recommend
**Epoch X — Field / Release Qualification**, initially bounded by the retained FP-001
surface and this increment's journey map.

Do not begin human qualification, publish a release or start another content episode
without explicit authorization.

## 11 — Limits

- Windowed captures are representative, not a human readability/balance study.
- The capture utility uses prepared positioning and an authored start fallback; active
  play uses real input.
- The Warning test prepares the Compact and relationship milestones through existing
  authority; personal stories were not replayed.
- Companion absent-case is handled defensively but not exhaustively played.
- Non-Vanguard Hold the Line presentation is corrected by current-Job inspection, not
  a separate full non-Vanguard Saga run in this increment.
- Production art, animation, audio, localization and accessibility qualification are
  deferred.
- No human field evidence is claimed.
