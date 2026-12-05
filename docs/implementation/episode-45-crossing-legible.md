# Episode 45 — Crossing Composition

**Status:** local candidate from Ep44 `e16d297`; not canonical, not pushed.

## Changes

- `tools/art/author_causeway_assets.py`: portable ROOT, `bank()` authoring, open-front refuge.
- `art/source/causeway/causeway_bank_a/b/c.blend`: editable bank sources.
- `game/assets/original/causeway/causeway_bank_a/b/c.glb`: runtime banks.
- `causeway_landscape.gd`: four authored banks replace forty cliff instances; refuge unrotated.
- `tests/smoke_ep41_environment.gd`: authored bank count/position/scale, refuge AABB height.

## Authority

No collision, navigation, gate, encounter, progression, travel, History, Chronos, profile, input or camera change. Runtime does not require Blender. Sources are Godot-ignored.

## Evidence

`ep45-before/`, `ep45-after/`, `crossing-sequence.gif` (3 frames). Actual-input walk; full First Journey 3/3.

## Engineering repairs

- Banks moved to |x|=25, inner AABB ≈9.85 m, clear of courtyard.
- Orphan cliff/rock GLBs/imports, `.blend1` backups and retaining-wall crossover removed.
- Four banks reuse the single retained bank mesh; test now checks AABB inner edge ≥9 m.

## Limits

Banks are low-poly; ravine/far bank remain weakly legible; refuge still boxy; no fresh/independent recheck; no performance measurement.

## Receipt

- Parent `e16d297`; code/verifier `73c788a`.
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
