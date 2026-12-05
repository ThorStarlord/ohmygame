# Episode 46 Pilot — The Silent Archive Lives

**Status:** local candidate from Ep45 `525d0bc`; not canonical, not pushed.

## Baseline

The reading room was a 3.9 m freestanding backdrop with a small table, a 1.3 m shelf and a 900 px HUD panel over the lower half of the view. Readers/copyists and the public account existed, but the architecture communicated a prop alcove on a slab rather than an institution. Before: `ep46-before/00-reading-room.png`.

## Artistic direction

A recovered scholarly sanctuary / working archive: a cutaway stone-and-timber reading hall with tall integrated shelving, cool high windows, warm working lamps, an institutional teal banner, a manuscript press, a long reading table and an open forecourt. Ordinary intellectual work is the centre of the composition, not bookshelf decoration. Camera and reading panel are subordinated to the room.

## Implemented

- Authored Blender `archive_reading_hall.glb` (`art/source/archive/archive_reading_hall.blend`): 9×7 m stone forecourt, 6×4 m cutaway hall, back and west walls, two columns/beams, four shelf bays with books, two high windows, stone floor border, teal banner with parchment mark, manuscript press, two front braziers, warm/cool material separation.
- `ArchiveReadingRoom` loads the hall, removes the old backdrop/shelves/rug, keeps the existing table, readers, copyist animation, copies, board, lamp and interaction; adds cool window fill and warm shelf glow.
- `silent_archive.tscn` camera offset 10,12,10 → 9,11,9 to bring the room closer while keeping Archive traversal.
- `archive_reading_hud.gd` panel moved from y430 to y568 and narrowed 900→620 px so the room/table/characters remain visible.
- `smoke_ep29_archive_reading.gd` checks the authored hall node.
- No collision, History, Hearth, Chronos, copies, progression, encounter, travel, save or input authority changed.

## Evidence

`ep46-before/00-reading-room.png`; `ep46-after/00-reading-room.png`, `01-reading-panel.png`, `02-strained.png`, `reading-room.gif` (before/after); `archive_reading_hall-preview.png`.

## Limits

The hall is still a cutaway pavilion on a slab, with the surrounding Archive hub represented by abstract blue platforms; the roof is open beams, not a full interior ceiling. Reader/copyist poses remain simple and partly hidden by the player. Fresh 46a: After is better than Before as a readability/presentation win — book wall legible, two readers at a table, player and route label fully visible, HUD out of the subject — but it still reads as a small open-front book pavilion on a plinth, not a living institution. Work is HUD-only (no visible fair copy/damaged original/ink/pen), press/windows do not read, materials/lighting are flat, and the surrounding hub remains abstract slabs. Engineering 46 returned NOT SOUND before repairs: east column occluded the camera/player, HUD detail overflowed 720p, hall floor sat 0.18m above the player, the back wall crossed the x=0 archive path, an orphan shelf lamp remained, and a .blend1 shipped. Repairs: both front columns/lintel and front beam removed, hall floor seated at -0.18, east back-wall return cut and back wall narrowed to clear x=0, HUD now fits via resized signal and test assertion, orphan shelf lamp/light removed, .blend1 removed. No independent recheck of repairs; fresh observation predates repairs. Final full verifier `VERIFY_OK` at `8426667`, `WORKTREE_DIRTY=false`.

## Receipt

- Parent `525d0bc`; code/verifier `afab435` (`VERIFY_OK`, `WORKTREE_DIRTY=false`).
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
