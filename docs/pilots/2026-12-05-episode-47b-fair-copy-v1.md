# Episode 47 Retry — The Making of a Fair Copy

**Status:** attempted; **reverted**. Runtime returns to Ep46 `6449e00` / `8426667`. No Episode 47 gameplay change retained.

## Entry / inherited recheck

- Entry `434e5ee`, runtime `8426667`, `VERIFY_OK`.
- Focused smoke `EP29_ARCHIVE_READING_OK`.
- Hall present; no front columns; floor aligned; HUD fits; route sign visible; x=0 wall cut; no `.blend1`.

## Retry

- Rebuilt the reader/copyist as block actors with pivoted two-bone arms, hands, hats and working kit.
- Staged reader south-west of the table, copyist north behind it; large damaged original, fair copy with ruled lines, quill, pointer, ink and four prepared copies on the table.
- Five-beat loop (examine/interpret/transcribe/compare/preserve) with a bounded table-framing camera on proximity; camera offset restored on exit/unavailability; interaction reduced to 1.5 m and moved away from HearthService.
- Bounded arms to 0.68 m reach; larger 0.02 m ruled lines; dark/light manuscript contrast; test-only HUD hidden for motion capture.

## Why it still failed

- Fresh 47b (pre-final repairs) reported **one clearly acting writer**, a second motionless/ambiguous foreground figure, **no source document**, no interaction, no completion, and a 2-frame arm-stretch defect. It read as "one person writing in a bookish room", not collaborative preservation.
- My own final captures were inconsistent: reader visibility/role remained ambiguous, camera framing lifecycle was difficult to observe reliably, and the 05-motion evidence was stale across runs. I could not establish a trustworthy final-revision observation.
- Engineering 47b returned **NOT SOUND** for the earlier commit: camera offset not restored, proximity framing at Hearth/spawn, unbounded arms, missing seat, subpixel lines, false authority claims.
- The retry fixed several of these mechanically (saved offset, 1.5 m scoped interaction, arm clamp, seat, thicker lines, table camera restore), but **no independent re-review or fresh final observation** of the repairs exists, and the visual evidence still does not prove recognition.
- A scene that cannot be evidenced as recognizable should not be retained over the verified baseline.

## Decision

Revert `game`/`tests` to `6449e00` (`8426667`). Keep the negative attempt record and evidence. **Do not claim a living/recognized fair-copy scene.**

## Evidence

- `ep47-before/00-reading-room.png` — Ep46 baseline.
- `ep47-after/00-reading-room.png`, `05-motion.png`, `10-motion.png`, `fair-copy-motion.gif` — attempt evidence; **not** final-revision proof.
- Test-only HUD hidden in motion frames.

## Disposition

**NOT ACHIEVED / REVERTED.** Mechanical improvements were made but recognizability was not established.

## Next responsibility

**Character production and perceptual scale** remains the warranted blocker: the existing block actors and ordinary camera cannot make two distinguishable manuscript workers legible. Do not attempt another animation layer before resolving that.

## Receipt

- Runtime reverted to `8426667`; docs `6449e00` + this record.
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
