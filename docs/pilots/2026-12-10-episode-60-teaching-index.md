# Episode 60 — Knowledge That Lives: The Teaching Index

**Status:** retained prepared evidence, **EPOCH VI SEQUENCE 1 SUBSTANTIAL**. Clean
exact-head local verification passed at `304cb4a8f20f2d829a189e77003efed78067eff6`
(`VERIFY_OK`, `WORKTREE_DIRTY=false`, 81 registered invocations, no failed
markers); receipt `docs/assets/ep60-verify/receipt.txt`.

## Executive verdict

The Guardian's durable Silent Archive reading now changes Larkspur's civic life.
The public reader has posted the Archive's standing request for a teaching index;
a Guardian who actually read the Cantor's account can tell the reader what it
says, and the reader checks it against the two older records, writes the index on
the board, gathers listeners, and teaches it for the rest of the visit.

```
EP60_UNREAD_OK request=true offer=false written=false
EP60_WITH_READING_OK contributed=true lesson=3 companion_lines=2 revision_unchanged=true
EP60_UNSHARED_OK contributed=true companion_lines=0
EP60_WITHOUT_ARCHIVE_OK request=false
EP60_TEACHING_INDEX_OK
```

## What the player experiences

1. **The request is already there.** With the Archive restored, the Teaching
   Terrace body says the reader has posted the Archive's request for a teaching
   index and that the crossing copies remain at the Causeway. The physical board
   reads `TEACHING INDEX — AWAITING THE ACCOUNT`.
2. **Without the reading, it stays unanswered.** No offer appears. `K` still
   hears the Archive account; the reader then says the index needs what the
   account says, not another copy of the catalogue. Nothing is fabricated or
   locked behind a generic gate.
3. **With the reading, the player can volunteer.** The prompt becomes
   `L — Hear the Roadwarden account | K — Offer the Cantor's account`. The player
   can walk away; nothing is forced.
4. **The reader does something with it.** On the offer, the Guardian tells the
   reader what the account says. The reader checks it against the Roadwarden and
   Archive records and writes the teaching index on the board:
   `THE HERALD IS NAMED`, `THE FIRST STILLNESS OPENS IT`,
   `AN INTERRUPT BREAKS THE SILENCE`. The reader moves to the board, the two
   listeners gather toward it, the reader's old nameplate is retired for the
   visit, and the HUD response describes the lesson. `TEACHING INDEX — THE
   CANTOR'S ACCOUNT` replaces the request.
5. **The civic practice remains usable.** `K` now returns to the Archive account,
   `L` still hears the Roadwarden account, and both results note that the reader is
   teaching from the Cantor's account with the older records beside it as sources.
   The Homecoming board's ARCHIVE line reports the written index.
6. **Companions only speak from real shared History.** With the shared Archive
   recovery milestone and the companion present, Sigrid and Eira each contribute
   one present-tense line. Without the milestone, the existing generic station
   reactions remain and no memory is invented. With the milestone but an absent
   companion, no line is claimed.
7. **Re-entry resets the local act.** The reader is again waiting and the board is
   unwritten; the durable reading remains, so the player can contribute again.
   Nothing durable changes.

## Evidence design

Four disposable profiles under `user://tests/ep60-teaching-index/`:

| Case | Profile | Result |
| --- | --- | --- |
| `unread` | Archive Saga completed with both companions, **no** folio/read | request active, no offer, K leaves it unanswered, no write |
| `shared` | Archive Saga with companions; folio and account read through real input; shared Archive milestone; ordinary Archive→Larkspur travel | offer, contribution, index, reader/listener movement, two companion lines, revision and dictionary unchanged, re-entry resets |
| `unshared` | Archive Saga **without** expedition companions; reading acquired; travel | contribution works, no fabricated companion line |
| `bare` | no Archive Saga | no request, no offer |

The **reading is acquired through the real `ArchiveFolio` and `ArchiveLectern`
input** in the Silent Archive scene. The handoff to Larkspur is the ordinary
`LarkspurTravel` interaction (`V` at the Archive's Larkspur marker), not a direct
scene swap. The profile and player positioning are prepared; this is **not** a
natural full journey or Continue capture, and it is not claimed as one.

The test is fail-closed: every stage uses `_require` and exits 1 with
`EP60_TEACHING_INDEX_FAILED: <stage>` if an expectation is missing. Synthetic
input presses are retried only until the expected state is observed, so headless
and windowed frame ordering cannot silently pass a missed press.

## Durable-state checks

Across the contribution, the older-account presses, and re-entry:

- `PlayerProfile.revision` is unchanged;
- the full `to_dictionary()` snapshot is unchanged;
- no `history.silent_archive.teaching_index` or other invented History exists;
- no new profile field, item, reward or schema change is introduced.

The prerequisite reading remains durable, which is why re-entry offers the act
again.

## Captures

Committed at `docs/assets/ep60-teaching-index/`:

- `00-offer.png` — the settled Larkspur view with the standing request, the
  `K — Offer the Cantor's account` prompt and the request-aware station body
  (SHA-256 `90FCDDA6C16C3E4E40345F9487CA14F3FAEDB88BB5FA8DE9B4F2CA6B19610B85`).
- `01-taught.png` — the reader's written index, the teaching board text, the
  reader/listener gathering and the post-contribution HUD/companion lines
  (SHA-256 `C8A7502AF96E184E6551EE5F3F310517A4C2730F03EB2E0FE0229D0A0979B64F`).
- `manifest.json` — prepared profile/positioning, ordinary travel, and the check
  booleans.

These are automated native renders, not a human play session. The lesson text is
a label-led prototype presentation: it floats above the board prop rather than
being painted into it, and the class is two anonymous listeners. Presentation
polish is not claimed.

## Bounded corrective contribution: Archive folio transaction

An independent contributor corrected the established legacy save in
`archive_folio.gd`. Recovery now goes through
`ProgressionService.record_world_event`, which clones the profile, appends the
History, and delegates to the existing transactional `_commit`; the live profile
is adopted only after the durable save succeeds. A locked, failed or non-durable
save leaves the folio visible and retryable with a truthful failure label instead
of claiming recovery.

```
EP59_ARCHIVE_HERALD_OK prior_multiplier=0.6 failed_save=locked durable=yes folio=locked,retry,idempotent,refused
```

The extended check proves: locked save → no in-memory History, revision unchanged,
folio visible and retryable, durable profile unchanged; unlock and retry → History
present, revision exactly +1, live and durable agree, last audit event
`world_event_recorded` for the folio; retry again → idempotent, no revision, no new
audit; non-durable fallback → refusal with no write. The lectern was deliberately
left on its established transactional path; this is not a persistence refactor.

## What this establishes

- A second durable knowledge-to-consequence relationship beyond the Herald fight:
  the Cantor's account changes a later civic interaction in another place.
- The reader does meaningful work — checking and organizing testimony into a
  teaching index — rather than merely acknowledging receipt.
- The knowledge's value does not require making the reading mandatory, moving a
  physical copy, or adding durable state.
- Companion contributions are truthful: shared History plus present participation,
  or no line.

## What this does not establish

- No natural full journey, Continue-path, or human playthrough.
- No claim that players notice, understand, or value the moment; field evidence is
  separate.
- No durable curriculum, teaching progression, dialogue system, quest, reputation
  or knowledge score.
- No claim that the broader Epoch VI exit condition is met: the companion/Guardian
  relationship class remains partially evidenced (see the Epoch VI progress review).
- No presentation-polish, audio, animation-rig or accessibility claim.

## Limits

- Prepared disposable profiles and prepared positioning; ordinary travel scene
  transition only.
- Windowed captures are automated renders at 1280×720.
- The reader is the existing capsule `Teacher`; the listener figures are new
  anonymous capsules in the existing citizen language, not final characters.
- The board text is label-led and floats over the prop.
- No human review; no hosted CI.
