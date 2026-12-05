# Episode 44 — Authored Assets

**Status:** local candidate from Ep43 `d3956ab`; not canonical, not pushed. Full verifier `VERIFY_OK` at `97bc9ff`, `WORKTREE_DIRTY=false`.

## Tool

Blender 4.5.5 LTS official portable ZIP, SHA256 verified, extracted outside tracked trees. Production command:

`H:\GithubRepositories\.tools\blender-4.5.5\blender-4.5.5-windows-x64\blender.exe --background --factory-startup --python tools/art/author_causeway_assets.py`

## Sources / runtime

- `art/source/causeway/*.blend` editable sources (`.gdignore` so Godot never imports Blender).
- `tools/art/author_causeway_assets.py` reproducible authoring/export/preview script.
- `game/assets/original/causeway/*.glb` runtime GLBs imported by Godot; `.import` files retained.
- Runtime does not require Blender.

## Assets

- Two ravine cliff modules (displaced/decimated rock, flat faceted, moss on upward faces).
- One small rock module.
- One integrated Waykeeper refuge (stone/timber/teal, shelf/crates/board/lantern).
- Replaced box cliffs and box refuge in `causeway_landscape.gd`.

## Authority / tests

No collision or gameplay authority changes. Environment smoke passes; full verifier pending. Landscape nodes 357.

## Fresh

Fresh 44a: authored cliff reads as stronger enclosing rock mass, but bridge composition is dominated by pale rock, refuge remains box-like, enemies are label-only, and no horizon/terrace edge persists. No post-revision fresh observation.

## Engineering repairs

- Blender Z-up conversion fixed in the cube helper; refuge re-exported with horizontal roof.
- Cliffs moved outside bridge (|x|≈10.2) and lowered (scale y 0.55), tops below deck.
- Lamp light moved toward authored lantern; authored cliff/refuge metadata and smoke assertions added.
- Dead ROCK_A preload and unused moss claims remain to reconcile.

## Limits

Faceted low-poly art; no UV textures; cliffs read as pale wall from Approach; refuge blank-walled from some angles; fresh/engineering pending; no performance measurement.

## Receipt

- Parent `d3956ab`; code/verifier `97bc9ff`.
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
