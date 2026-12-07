# Episode 57 — Integrated Silent Archive Production v1: The Knowledge Must Survive

**Status:** retained local candidate, **INTEGRATED ADVENTURE PARTIAL/SUBSTANTIAL**. Runtime/tests pending final commit.

## Executive verdict

The Silent Archive now has a knowledge-driven adventure relationship:

1. **Scriptorium:** after the wing is secured, the player can recover the **Cantor's account** from a desk. The folio is a single consequential record, not a collection.
2. **Eira:** her ANTICIPATE presence marks the account as still present and worth recovering; the player still decides and acts.
3. **Cantor:** after both wings converge, the player can **read the account at the lectern**. Reading names the Herald and records durable History.
4. **Herald:** the named Herald's **first Absolute Stillness is countered** by the reading. The direct fight remains legitimate; the reading removes one cast, not the boss.
5. **Return:** the restored reading room shows **“CATALOGUE RESTORED — The Cantor's account is legible,”** not merely a generic completion label.

The ordinary windowed route completed the whole Archive with `folio=true`, `index_read=true`, **HP 100** and the Herald defeated.

## Starting Archive

- Existing Threshold, Scriptorium, Choir, Cantor and Herald encounters.
- Existing reading room, public account, copyist, fair copies and Causeway delivery, but the reading room was a post-completion presentation layer.
- No interaction during the adventure used knowledge to change a later situation.
- Eira's ANTICIPATE identity had no Archive-specific gameplay expression; Sigrid's protection remained combat-only.

## Selected design

**One missing account, read at the right place.**

- The folio is in the Scriptorium, where the copyists worked.
- The lectern is in the Cantor's hall, where the account was publicly recited.
- Reading it is an **interpretive act**, not a lore pickup: it names the Herald and changes the first Absolute Stillness.
- The reading is optional; a player who ignores the folio still fights the Herald normally.
- The restored catalogue is a truthful consequence only when the reading History exists.

## Implemented

- `game/scripts/world/archive_folio.gd`: one folio, `world_interact`, History `history.silent_archive.cantor_folio`, Eira clue label, hides after recovery.
- `game/scripts/world/archive_lectern.gd`: lectern at the Cantor hall; requires the folio; `world_interact` records `history.silent_archive.index_read` and sets session `ArchiveRunState.index_read`.
- `game/scripts/world/archive_run_state.gd`: session-local state.
- `SilenceHerald`: first `Absolute Stillness` is countered when the index was read; later casts remain normal.
- `ArchiveReadingRoom`: catalogue label and a visible **“CATALOGUE RESTORED”** announcement when the reading History exists.
- `game/silent_archive.tscn`: folio, lectern and run-state nodes.
- `tests/smoke_ep57_index.gd`: asserts folio recovery, lectern reading, History and Herald counter.
- Registered in `scripts/verify.ps1`.

## Ordinary route

`tests/play_ep57_ordinary.gd`, windowed, disposable profile, actual input:

- Threshold.
- Scriptorium; folio recovered.
- Choir.
- Cantor; lectern read.
- Herald defeated.
- Return to the reading room.

Manifest: `ordinary=true`, `prepared=false`, `cantor_folio=true`, `index_read=true`, **HP 100**.

Evidence: `docs/assets/ep57-ordinary/2026-12-07T03-17-56/` — threshold, folio, lectern, Herald, reading room, manifest, `knowledge-survives.gif`.

## Eira and Sigrid

- Eira's clue identifies the surviving account; she does not solve the reading or auto-apply it.
- Sigrid's protection remains available during the Archive fights; the ordinary run uses the party normally.
- No fabricated affinity, memory or participation.

## Verification

- `EP57_INDEX_OK` (prepared; the Herald first Stillness is forced and countered).
- **Ordinary limitation:** the ordinary route did not observe a Stillness cast; the Herald died earlier. The automatic counter is therefore not demonstrated in ordinary play.
- Prior Causeway/First Journey checks retained.
- **Full verifier `VERIFY_OK` at `5295ebf`, `WORKTREE_DIRTY=false`.**

## Limits

- Eira's clue is presentation, not a unique ability.
- The reading counters only the first Stillness; the rest of the Herald fight is unchanged.
- No ordinary alternative-route capture without the folio; direct fight remains by design.
- Castellan/Elite bodies unchanged.
- No fresh/human review.
