# Episode 46 — Silent Archive Reading Hall

**Status:** local candidate from Ep45 `525d0bc`; not canonical, not pushed.

## Assets / production

- `art/source/archive/archive_reading_hall.blend`
- `tools/art/author_archive_assets.py` (portable ROOT; reproducible export/preview)
- `game/assets/original/archive/archive_reading_hall.glb`
- Runtime does not require Blender; `art/.gdignore` and `tools/.gdignore` exclude sources/tools.

## Integration

- `archive_reading_room.gd`: authored hall replaces backdrop/shelves/rug; existing table/readers/copyist/copies/board/lamp preserved; window fill + shelf glow.
- `archive_reading_hud.gd`: smaller, lower panel.
- `silent_archive.tscn`: local camera offset 9,11,9.
- `smoke_ep29_archive_reading.gd`: authored hall assertion.

## Authority

No collision, History, Hearth, Chronos, copy, reading, progression, encounter, travel, save, profile or input change. Chronos still hides the present-day room.

## Limits

Cutaway pavilion on a slab; open-beam roof; simple activity; no human/fresh/independent recheck; full verifier pending.

## Receipt

- Parent `525d0bc`; code/verifier `afab435` (`VERIFY_OK`, `WORKTREE_DIRTY=false`).
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
