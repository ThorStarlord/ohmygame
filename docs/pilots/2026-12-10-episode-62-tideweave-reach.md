# Episode 62 — Tideweave Reach: Pilot Evidence

**Status:** retained prepared/second-region evidence. Clean exact-head local
verification passed at `fffb61f2bf9f5d4fd05d44a678d175bef29b7644`
(`VERIFY_OK`, `WORKTREE_DIRTY=false`, 85 registered invocations, 0 failed markers);
receipt `docs/assets/ep62-verify/receipt.txt`.

## Executive verdict

The second-region test is no longer only a document. A player can travel from the
completed Causeway to a materially different inhabited place, take part in its
ordinary civic practice, face a Concept-specific pressure that turns that practice
against itself, hold the relationship open as the Guardian, and see an adapted
continuation that persists for a later visit.

The region is **Tideweave Reach**: a moving raft civilization whose continuity is
carried by adaptive movement and durable relationships rather than permanent
structures. The pressure is **Division**: every part keeps working; the
relationships that make the parts a civilization are cleanly removed.

```
EP62_SCHOOL_OK choice=school restored=true durable=true
EP62_SALVAGE_DECLINED_OK hearth=true compact=false
EP62_CAUSEWAY_TRAVEL_OK
EP62_TIDEWEAVE_REACH_OK
```

## What differs from Lantern Vale

| | Lantern Vale | Tideweave Reach |
| --- | --- | --- |
| Continuity | Rooted places, archive, repair, hearths | Movement, routes, crews, compact obligations |
| Civic activity | Repair priority / queue | Tow priority and a public **tide ledger** |
| Hearth | Fixed civic Hearth sites | Portable brazier on the Hearth-barge |
| Memory | Archive commons, records | Knot-lines, song-charts, distributed ledgers |
| Creature relation | Working animals and ecological care | Contracted tidecallers, tended Siftcrab colonies, beacon fish |
| Pressure | Silence/hunger/ecological imbalance | Division: clean, functional separation |
| Restoration | Rebuild/restore a place | Re-link a moving chain; keep the disagreement |
| Guardian | Connective actor across institutions | The one actor whose relationships are carried, not severed |

The difference is not a biome reskin. The ordinary activity itself is a different
answer to "what must continue, and how?"

## Evidence design

| Case | What is exercised |
| --- | --- |
| School tow | Arrival; Tide Assembly; `L` tows the school raft; salvage stays on the tide ledger; Division; unchosen raft drifts; the player holds the line with the existing major; one History record; restored compact; re-entry resets the tow and keeps the compact |
| Salvage declined | `K` tows the salvage raft; Division; the player leaves without holding; re-entry is fresh, no Compact History; the tow restores the existing Hearth People domain but writes no Compact |
| Causeway travel | Disposable profile with the Causeway Saga and `service.regional_travel`; the new `TideweaveTravel` marker carries the player to the Reach through ordinary travel input |

The focused test uses disposable profiles under `user://tests/ep62-tideweave/`.
The travel case is ordinary route-marker travel, not a prepared scene swap. The
direct scene load used by the focused cases is a disclosed diagnostic entry; the
Causeway marker is the future/ordinary integration path.

## What the player does

1. **Arrives** on the raft cluster. The HUD names the Reach, the Morning Weave and
   the tide ledger; the Tide Assembly station explains that the Reach does not repair
   a street — it decides what moves together.
2. **Chooses the tow.** `L` sends the school raft to the sheltered reef; `K` sends
   the salvage raft into the deep channel. Both priorities preserve something real.
   The other raft stays on the ledger for the next tide. The tidecaller harness and
   the chosen raft move; companion reactions change.
3. **Division.** The tow-line parts without fraying; the unchosen raft drifts to the
   far side, whole and self-sufficient; the Hearth fire splits into a second perfect
   flame; a bright seam line cuts the water; the Even Hand rises. The crews are not
   incompetent or monstrous. The ledger still lists both; the Assembly still meets.
4. **The cut.** The player walks to the Divided Channel and takes up the compact.
   The far crew takes the other end. Seam pulses push the unguarded Guardian back;
   **Hold the Line** keeps the Guardian anchored while progress fills. Episode 63
   removed the scene-supplied Guard; the current slice uses built Guard Hold the
   Line or the stamina brace (15 with Sigrid present, 30 alone). See
   `2026-12-10-episode-63-tideweave-hearth.md`.
5. **Restoration.** The rafts re-link, the second flame goes out, the Hearth is one
   ring again, the tidecaller takes the chain, the compact ring lights, and the Even
   Hand recedes. One durable `history.tideweave.compact_renewed` record is written.
6. **Later visit.** The linked compact is restored from History; the tow choice is
   open again. The unselected priority still has a ledger entry. The Compact is the
   promise, not the priority.

## Captures

Committed at `docs/assets/ep62-tideweave/`:

- `00-arrival.png` — the raft assembly, Hearth-barge, school and salvage rafts,
  tidecaller, lanterns, tide ledger and object card
  (SHA-256 `2FCB474615E0C8A92841989642A6E1D0A4B18DE8AB4F0F3C4BED38E91EFC6D8B`).
- `01-assembly.png` — the Morning Weave tow choice and ledger
  (SHA-256 `C5831D2C5AED258163CCAFDDE77A44CB52C344F7D333285FA2BA598CA55992BC`).
- `02-divided.png` — the seam cut, the Even Hand and the far raft at the Divided
  Channel (SHA-256 `9D113BB776FE5A8B7201D3FA343E610F23CFEBA972C099D073C7D133760F605C`).
- `03-restored.png` — the compact renewed, one fire and the linked rafts from the
  Assembly (SHA-256 `762DA232793768ABFA9D42A959C82A6B863899E2350F90CFF808379D7BC7A56B`).
- `04-reentry.png` — the restored Reach with a fresh tow choice
  (SHA-256 `73FCEE247AEAB57C4009ED124FA1F574E006290DD5928A5D8320B2BC71A00907`).
- `05-declined.png` — the declined case's fresh Reach, no compact History
  (SHA-256 `6B6ACA957B69471A56E92988007771C60201BD346768A1E8B6AF741740E0F135`).
- `06-travel-arrival.png` — arrival through the Causeway route marker
  (SHA-256 `3280CDAA449F536A5B7EA8BFA42F6F61C05EA3D7B7399521393DA9501F4B34DF`).

`manifest.json` records the check booleans and the capture directory.

## Durable-state evidence

- School case: profile revision 0 → 1, exactly the compact `world_event`; re-entry
  does not increment again; the History is present and the restored state reads from
  it.
- Declined case: no Compact History, re-entry is fresh; the tow writes one existing
  Hearth People domain (Episode 63), not a Compact.
- No new profile field, schema, item, reward or relationship score. The Episode 62
  civic act adds no Hearth state; Episode 63 adds existing Hearth-domain commits.
  The civic choice, phase, far-raft position and hold progress are session-local.

## What this establishes

- Atlas's model can generate a region whose ordinary life, institutions, Hearth
  practice, ecology, craft and failure mode follow from a different continuity
  strategy, not a cosmetic skin.
- A canonical Concept (Division) can be expressed through that ordinary life rather
  than a generic corruption layer.
- The Guardian can contribute something ordinary competent people cannot — standing
  in a severed relationship — using the existing guard/interaction grammar.
- The existing player/party/camera, station, travel, History and HUD primitives can
  carry the new region; only one History record and one route marker are durable
  additions.
- Restoration can be an adapted continuation (a moving chain) rather than a rebuilt
  fixed place.

## What this does not establish

- A complete second-region campaign, full Saga, boss roster, regional Hearth
  progression, regional services or a production content set.
- Human play, balance, readability, attachment, feel or release readiness.
- That every abstraction generalizes: the HUD, scene composition, Division pressure
  and region framing are bespoke to this slice.
- That the Artificer/Sigrid interaction defect is corrected here; that is the
  independent Larkspur ownership correction.
- That the failed-save path has been fault-injected; it is implemented truthfully but
  not exercised with a locked store in this slice.

## Limits

- Prototype primitive geometry, label-led signs, simple authored movement; the water,
  sandbars and rafts are intentionally prototype visual language, not finished art.
- No audio, animation rig, cinematic or accessibility claim.
- The direct scene entry is a diagnostic path for focused tests; the Causeway marker
  is the ordinary travel integration and requires `service.regional_travel`.
- Automated 1280×720 captures, not a human session.
