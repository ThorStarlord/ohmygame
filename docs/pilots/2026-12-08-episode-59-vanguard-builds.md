# Episode 59 — Vanguard Build Behavior Reconciliation

**Status:** retained correction, **HEROIC-DEVELOPMENT PARTIAL**. Runtime/tests pending final commit.

## Executive verdict

The previous claim that Bastion and Counterguard were mechanically identical was wrong.

The historical `VanguardVariantController` already carries the real identities:

```
COUNTER damage=1.25 role=1.20 taken=1.00
BASTION damage=0.78 role=0.85 taken=0.72
```

Bastion also has automated Shield Strike every 2.4 s and is the only style with the 0.72 incoming-damage multiplier. Counterguard has stronger outgoing damage and role gain.

## Correction

The newly added `JobDisciplineCatalog` modifiers were not consumed by the variant or any runtime damage/barrier path. They were inert catalog data and have been reverted. The working behavior is the executable `VanguardVariantController`.

This is a documentation/design correction, not a new build.

## Limits

- No live comparable Bastion/Counterguard encounter was run in this increment.
- No equipment or preparation combination was exercised.
- No measurement of Guard generation/spend, Intercept or Hold the Line.
- No Waykeeper absorbed-hit attribution.
- No Archive consolidation or homecoming extension.
- No fresh/human review.
- **Full verifier `VERIFY_OK` at `fa06ca9`, `WORKTREE_DIRTY=false`.**
