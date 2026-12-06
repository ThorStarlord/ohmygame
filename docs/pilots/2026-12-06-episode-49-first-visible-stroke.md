# Episode 49 Pilot — The First Visible Stroke

**Status:** local attempt **NOT ACHIEVED / REVERTED** to Ep48 runtime `f5cc2d2` / docs `8a7eb7c`. Not canonical, not pushed.

## Camera diagnosis

- The reported `offset` / `focus_offset` interaction did **not** reproduce as the effective cause: `focus_enabled` is false in `silent_archive.tscn`, so `focus_offset` is unused.
- Effective camera target/offset were inspectable as `CopyistFocus` and `(4.2,5.8,4.2)`; the shipped close view was present. Wide captures came from the long prepared-state capture window / another bounded presentation camera, not ordinary player input.
- Retry/re-assert/priority changes could hold the close framing, but they were **not retained** because they were entangled with the failed action staging. Camera diagnosis is retained; no camera code ships.

## Action attempt

- Re-baked a linear hand sweep, moved the paper under the hands, attached a quill to `handslot.r`, and added a paper-aligned growing stroke.
- Best inspection crop shows a pale plume, a thin shaft, hands on the sheet, and a dark line growing across the page.
- At native 1280x720 the sheet is about 60x25 px and the quill/stroke are only a few pixels.

## Independent findings

- Fresh observer: character coherent; **action not recognizable at native scale**. The tool was not identifiable, contact was not visible, the body was frozen, and the ink line appeared to grow without a visible writer. Observable consequence was small.
- Engineering recheck: **NOT SOUND**. The quill nib sat below the paper, the baked arm swept opposite the stroke growth, the quill was not truly parented to the hand, and the stroke was not paper-local. Test assertions did not cover quill/contact/alignment.

## Checkpoints

- **A — effective presentation:** passed in the prepared capture, but not retained as a shipped camera change.
- **B — physical relationship:** **FAIL** (nib below paper; tool contact unproven).
- **C — perceptible action:** **FAIL at native** (crop only).
- **D — observable consequence:** partial (stroke grows), but not causally coupled to the tool.
- **E — recognition:** **FAIL**; fresh observer could not describe a writing action without the HUD.

## Evidence

- Negative evidence: `docs/assets/ep49-attempt/` (`stroke-visible-crop.png`, `copyist-stroke-crop.gif`, `native.png`, `README.md`).
- Not a retained candidate; do not cite the crop as a successful writing action.

## Decision / stop

Runtime reverted to Ep48 `f5cc2d2`; docs `8a7eb7c` plus this negative record. The camera repair and action implementation are **not retained**. The local search stopped: two action attempts (Ep48, Ep49) produced a coherent character and a visible line, but not a physically coupled, native-readable action.

## Next responsibility

Before another writing attempt, re-author a **single purpose-built copyist action** in one consistent local space: hand, tool, sheet and stroke authored together from the start, with assertions for tip-above-paper, sweep direction, and stroke-leading-edge/nib alignment. Do not retry the current Mage-on-desk staging or add another scene system.

## Repositories

- Runtime `f5cc2d2` (Ep48 full verifier `VERIFY_OK`); docs `8a7eb7c` + this record. No new full verifier at a later runtime was run because the runtime is byte-identical to `f5cc2d2`.
- Atlas main `19a7c5a` / origin `6aa20c8`; not pushed, no Atlas PR, not merged.
- OhMyGame PR pending.
