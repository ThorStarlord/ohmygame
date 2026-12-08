# Episode 58 — Earned Restoration Arrival Resolved

**Status:** retained diagnostic evidence, **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests `eff7b46`; docs pending.

## Executive verdict

The integrated arrival failure was an instrument/navigation failure, not a station or scene defect.

Using the **legitimately earned 3/3 sandbox profile** (`local-primary`, Infinite Hunger History true), I compared:

- direct Mossbell Day entry → station active → `SETTLED=true`;
- Mossbell Hunger → Mossbell Day transition → station active → `SETTLED=true`.

Both succeed with the same earned profile. The earlier playthrough extension failed because its restoration walk did not actually establish station eligibility before pressing `L`; it was reverted.

## Earned restoration evidence

`docs/assets/ep58-earned/`:
- `00-bramble-prompt.png` — Brambleback Yard active prompt: **L — Offer a measured feed / K — Check the harness fit**.
- `02-bramble-settled.png` — after one measured feed and waiting; authoritative `SETTLED=true`.

Trace:
```
LOAD ok=true hunger=true
ENTRY scene=res://game/mossbell_day.tscn pos=(0,0.9,15) beds=true
ARRIVE pos=(6.81,0.9,7.57) overlaps=true active=true
prompt=L — Offer a measured feed | K — Check the harness fit
SETTLED=true
```

The profile was earned by the ordinary 3/3 First Journey; no History was fabricated. The transition is a legitimate scene transition, though this diagnostic enters Mossbell Day from Mossbell Hunger rather than continuing inside the single playthrough process.

## Correction

The correction is diagnostic/instrumental:
- preserve the earned profile checkpoint;
- walk until `BramblebackYard.overlaps_body(player)` is true;
- verify `_active_player` and prompt;
- only then press `L`;
- assert `is_settled()`.

No game authority, station geometry or interaction code was changed.

## Limits

- The diagnostic is not the single continuous playthrough extension; it uses the earned checkpoint plus a legitimate scene transition.
- Only Brambleback prompt/settled captures; garden and leave captures not retained.
- No fresh/human review.
- Runtime unchanged from `eff7b46`; full verifier remains valid.
