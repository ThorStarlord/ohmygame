# Episode 57 (continued) — Herald Implementation

Status: **INTEGRATED ADVENTURE SUBSTANTIAL**. Runtime/tests `84af614`; full verifier passed.

## Silence barrier

- `SilenceHerald` starts with `_barrier_active=true`; `combatant.damage_taken_multiplier=0.0`.
- Barrier mesh/label visible; prepared label names Eira and the opening.
- First `Absolute Stillness` runs with the barrier active.
- `receive_ability_hit`: if barrier and cast and `ArchiveRunState.index_read`, break barrier and cancel cast; otherwise no damage.
- `_resolve_stillness`: break barrier even without interrupt; then Hush/area resolves.
- `barrier_broken` / `barrier_interrupted` exposed for evidence.
- `ArchiveRunState` added to `archive_run_state` group.

## Tests

- `smoke_ep57_index`: read + Stillness + interrupt -> barrier breaks.
- `smoke_ep57_barrier`: no read + interrupt -> casting continues, barrier stays; resolve breaks barrier without `barrier_interrupted`.
- Both registered.

## Ordinary

`play_ep57_ordinary.gd` captures the first cast (`05b-herald-cast.png`) and records `cast_captured=true`, `barrier_broken=true`, `barrier_interrupted=true`, HP 100.

## Limits

Ordinary interrupt actor unlogged; barrier only protects the first Stillness; no no-read ordinary capture.
