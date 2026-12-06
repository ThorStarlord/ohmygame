# Episode 49 — First Visible Stroke

**Status:** NOT ACHIEVED / REVERTED. Runtime reverted to Ep48 `f5cc2d2`; docs `8a7eb7c` + negative record.

## What was attempted

- Camera retry/re-assert and close framing.
- Paper/hand alignment.
- Quill attached to `handslot.r` and a growing paper stroke.
- Dense 60-frame native capture and test assertions.

## Why it was not retained

Engineering found the quill nib below the paper, the baked arm sweep opposite the stroke growth, the quill not truly parented to the hand, and the stroke not paper-local. Fresh observation found the action not recognizable at native scale.

## End state

No Ep49 runtime change ships. Ep48 character/pose remains the retained foundation. Negative evidence is in `docs/assets/ep49-attempt/`.

## Receipt

- Runtime `f5cc2d2`; docs `8a7eb7c`.
- Ep48 full verifier `VERIFY_OK`; no new full verifier at a later runtime.
- Atlas main `19a7c5a` / origin `6aa20c8`; not pushed, no Atlas PR, not merged.
- OhMyGame PR pending.
