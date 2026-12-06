# Episode 48 — Working Character

**Status:** retained partial; runtime `4c6bd8a`, full verifier `VERIFY_OK` at `8c9147b`.

## Production

- Adapted KayKit Mage in Blender: hat/weapons/spellbooks removed, desk pose with IK hands, 25-frame `Write` loop baked.
- `art/source/archive/archive_copyist.blend`, `tools/art/author_archive_copyist.py`, `game/assets/original/archive/archive_copyist.glb`.
- Godot: one copyist, writing desk/paper/ink/quill/pen, four copies, `Write` loop at 0.4×. Ruled grid visible; no visible ink progress in the retained run.
- Camera framing with exact offset save/restore; HUD panel at x330; prompt copy changed.

## Evidence

`docs/assets/ep48-after/2026-12-05T23-37-00/` unique run + manifest (SHA `4c6bd8a`), six motion frames, crops/GIF; Blender previews under `source/`.

## Limits

Player/Sigrid foreground, dark copyist at native scale, motion effectively static/not recognizable at native; quill is a desk prop. Fresh observers and engineering recheck found the action unproven; ink/camera/quill/contact conditions remain. No performance measurement.

## Receipt

- Runtime `4c6bd8a`; docs `8c9147b`.
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
