# Episode 59 — Ordinary Waykeeper Acquisition

**Status:** retained ordinary evidence, **HEROIC-DEVELOPMENT PARTIAL**. Runtime/tests `f86c24a`; full verifier passed.

## Executive verdict

The training was acquired through actual Larkspur arrival, overlap, focus and `L`, using a profile whose Causeway rescue was earned by the ordinary Episode 56 route.

```
PROFILE rev=6 rescue=true vanguard=true training=false
SCENE=res://game/larkspur_commons.tscn pos=(0,0.9,14)
ARRIVE pos=(0,0.9,14) overlap=true active=true
TRAINED before=false after=true rev=7
```

- The rescue was present before training.
- `history.guardian.waykeeper_training` was absent before, present after.
- The transactional revision advanced **6 → 7**.
- The training node was physically overlapped and active.
- `L` was delivered through ordinary input.
- Capture: `docs/assets/ep59-waykeeper/00-waykeeper-trained.png`.

## Provenance

The rescue profile came from the ordinary Episode 56 Causeway route (`user://tests/ep56-ordinary/ep56-ordinary-3497005`). It contains `history.causeway.waykeeper_rescue` and Vanguard. Larkspur was entered directly for this bounded Stage C diagnostic, not represented as authorized travel.

## Observed defect

At the arrival point the HUD prompt read:

`L — Join the morning table | K — Read the road board`

because the player was inside the Hearth Commons overlap. The Waykeeper teaching was active and the `L` interaction recorded training, but **the prompt did not name the teaching**. The player can acquire it without a clear focused prompt. This is a real readability/authority defect, not merely a capture limitation.

## Limits

- Direct Larkspur scene entry, not Causeway-to-Larkspur authorized travel.
- No later Infinite Hunger Protect application or absorbed damage.
- No alternative build comparison.
- The teaching competes with Hearth Commons focus.
- No Archive consolidation or Brambleback homecoming extension.
- No fresh/human review.

## Verification

- Full verifier remains `VERIFY_OK` at `f86c24a`; only diagnostic/docs changed.
