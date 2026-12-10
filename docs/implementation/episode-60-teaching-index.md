# Episode 60 — The Teaching Index

**Status:** implemented and verified. Focused checks pass; the clean exact-head
local verifier passed at `304cb4a8f20f2d829a189e77003efed78067eff6`
(`VERIFY_OK`, `WORKTREE_DIRTY=false`, 81 registered invocations); receipt
`docs/assets/ep60-verify/receipt.txt`.

## Responsibility

Make preserved Silent Archive knowledge genuinely useful to Larkspur's continuing
civic life: the Guardian who read the Cantor's account can supply it to the public
reader, and the reader turns it into a teaching index and teaches it. This is a
connected civic interaction, not a new consequence label, dialogue system, quest,
reputation meter or knowledge score.

## Semantic distinctions (deliberately preserved)

Three different things are kept distinct:

1. **The Cantor's account** — the recovered folio in the Silent Archive
   Scriptorium, read at the Cantor's lectern. Reading is a durable world event
   (`history.silent_archive.index_read`). Its actual teaching content is the
   account's mechanical testimony: the Herald is named, its first Absolute
   Stillness is the opening, and a declared interrupt breaks Unbroken Silence
   during that first cast.
2. **The teaching index** — the reader's pedagogical apparatus. It is *not* a
   recovered object: the reader constructs it at Larkspur from the Guardian's
   testimony, checked against the two older public records. It is session-local
   and is not persisted.
3. **The Archive index copy** — one of the four fair copies delivered to the
   Causeway. It stays at the Causeway. The scene never moves it, claims it, or
   substitutes it for the account. The contribution text says so explicitly.

The player gives **knowledge**, not a physical copy, and the reader does the work
of making it teachable.

## Construction

- `game/scripts/world/teaching_index.gd` (new): a sibling presentation node near
  the Teaching Terrace. It builds a lesson board, two unnamed listeners in the
  existing citizen visual language, and a board label. Before the contribution it
  shows `TEACHING INDEX — AWAITING THE ACCOUNT` while the Archive consequence is
  active. On contribution it writes the index text (the three testimony lines),
  gathers the listeners toward the board, moves the reader toward it, hides the
  reader's old nameplate, and holds that teaching state for the visit. It never
  writes a profile, History, item or reward.
- `game/scripts/world/larkspur_morning_circuit.gd`: the Teaching Terrace station
  recognizes the standing Archive request. Without the reading, the station's
  body says the request is still unanswered and the index needs what the account
  says. With the reading, the prompt offers `K — Offer the Cantor's account`; the
  offer is routed through the existing station interaction (no new input action).
  After the contribution the reader's response changes, the older Roadwarden and
  Archive accounts remain available, the board result reports the written index,
  and the Homecoming board's ARCHIVE line reports teaching instead of a request.
- Companion contributions are gated on both a real
  `relationship.shared_archive_recovery` milestone **and** the companion being a
  present party actor. Without the milestone, the existing generic station
  reactions remain; with the milestone but an absent companion, no new line is
  claimed. No companion memory is invented.
- `game/larkspur_commons.tscn`: one `TeachingIndex` node with the script and the
  Teacher path. The existing `WorldConsequenceSite` contract is untouched: the
  node is a sibling, not a repurposed consequence site.

## Authority and persistence

- Prerequisite: durable `history.silent_archive.index_read` plus the existing
  `WorldConsequenceCatalog.ARCHIVE_READERS_RETURN` consequence.
- The civic act is a session-local boolean in `TeachingIndex`. A fresh scene
  starts with the request open and the board unwritten; the durable reading
  remains and the offer is available again.
- No new profile field, schema version, History record, item, reward, co-op
  surface, quest or dialogue authority. The checks assert the profile revision
  and the full `to_dictionary()` snapshot are unchanged across contribution,
  re-entry and the negative cases.

## Verification

Focused: `tests/play_ep60_teaching_index.gd` (registered in the local verifier)
with four disposable profiles:

- restored Archive without the reading: request present, no offer, K leaves the
  request unanswered, no write, no profile change (`EP60_UNREAD_OK`);
- restored Archive with the genuinely acquired reading: offer, contribution,
  three-line index, reader/listener movement, both shared companion lines, no
  profile or History change, older accounts still available, re-entry resets the
  civic act (`EP60_WITH_READING_OK`);
- restored Archive and reading but no shared companion History: contribution
  works, no fabricated companion line (`EP60_UNSHARED_OK`);
- no Archive Saga: no request and no offer (`EP60_WITHOUT_ARCHIVE_OK`).

The Archive reading is acquired through the real folio and lectern input; the
handoff to Larkspur is the ordinary `LarkspurTravel` interaction at the Archive
travel marker, with a prepared disposable profile and prepared positioning. The
test is fail-closed through `_require`/`quit(1)` for every stage.

## Limits

- Prepared profile and positioning; not a natural full journey or Continue
  capture. The travel scene transition itself is the ordinary one.
- Automated headless and windowed runs, not a human play session.
- The teaching board is a label-led prototype presentation: the board text floats
  above the prop and the class is two anonymous listeners, not final presentation.
- The reader's "meaningful work" is constructing the index and teaching it; no
  branching lesson, no dialogue system, no durable curriculum is claimed.
- Guest/co-op replication of Archive knowledge is out of scope.
