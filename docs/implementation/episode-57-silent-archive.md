# Episode 57 — Implementation

Status: **INTEGRATED ADVENTURE PARTIAL/SUBSTANTIAL**. Runtime/tests `5295ebf`; full verifier passed.

## Knowledge chain

- `ArchiveFolio` in Scriptorium at `(-8, 0.9, -22)`.
  - visible until `history.silent_archive.cantor_folio`;
  - `world_interact` records the History and saves.
- `ArchiveLectern` at `(0, 0.9, -41)`.
  - requires folio History;
  - `world_interact` records `history.silent_archive.index_read`, sets `ArchiveRunState.index_read`.
- `ArchiveRunState` session-local.
- `SilenceHerald._begin_stillness` cancels the first cast if `index_read` (prepared test only; ordinary Herald dies before the cast).
- `ArchiveReadingRoom` catalogue label / announcement reads `index_read` History.

## Tests

- `tests/smoke_ep57_index.gd` asserts the full chain and Herald counter.
- Registered in `scripts/verify.ps1`.
- `tests/play_ep57_ordinary.gd` ordinary evidence tool, not verifier.

## Ordinary result

`EP57_ORDINARY_OK folio=true read=true hp=100`; return reading room shows the restored catalogue.

## Limits

Eira clue is textual; only first Stillness countered; no ordinary no-folio capture; prepared assertions.
