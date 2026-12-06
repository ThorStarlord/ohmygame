# Episode 48 Pilot — The Working Character

**Status:** local candidate from Ep46 `6bc0b50` (runtime `8426667`); retained **partial**. Final code `4e368fc`/`f350bbe`; full verifier `VERIFY_OK` at `f5cc2d2`, worktree clean. Not canonical, not pushed.

## Entry

- Worktree `H:\GithubRepositories\atlas-ep48`, branch `feat/episode-48-working-character`.
- `git diff 6449e00..HEAD -- game tests` empty at entry; runtime `8426667`; prior `VERIFY_OK`.
- Ep47 negative evidence preserved; no complete Fair Copy retry.

## Approach

**A — adapt existing KayKit Mage**. Inspected Mage's 41-bone rig and animation library; chose adaptation over a new rig or external asset because it preserves Atlas's chibi/stylized character language, hands/feet/face/clothing, and animation compatibility at low risk.

- Removed hat, staff, wand, spellbooks and helper sphere.
- Posed spine/chest/head toward a writing desk; IK-posed both hands to paper; baked a 25-frame `Write` loop; exported skinned GLB.
- Editable source `art/source/archive/archive_copyist.blend`; script `tools/art/author_archive_copyist.py`; runtime GLB; no Blender at runtime.

## Integration

- One Mage copyist replaces the two block readers; writing desk, paper, ruled/ink lines, pen/quill and four prepared copies on the table.
- `Write` plays at 0.4× and loops; ink line count advances with animation progress.
- Bounded table camera framing on approach with exact offset restore to `(9,11,9)`; smoke/test passes enter/exit offsets.
- HUD panel centered lower; prompt copy changed to one copyist.
- No collision, History/Hearth/Chronos/copy/progression/travel/save/profile authority changes.

## Capture reliability

- New unique directory per run: `user://ep48-captures/<timestamp>/`.
- `manifest.json` records candidate SHA, scene, viewport, player start and ordinary/test-only status.
- Retained run: `docs/assets/ep48-after/2026-12-05T23-37-00/`; manifest SHA `f350bbe`; worktree_dirty=true at capture because an older untracked run was present; final tree clean at `f5cc2d2`.
- Six motion frames 0.4s apart + crops/GIF; no stale filename reuse.

## Checkpoints

- **A — coherent character: PASS at inspection.** Mage reads as a stylized person with coherent head/hair/face/robe/sleeves/hands/feet and belongs to Atlas's character language.
- **B — working pose: PASS at inspection.** Hands on paper, head down, desk/ink/quill; unprimed crop reads “person writing/reading at a desk”.
- **C — meaningful motion: FAIL.** `Write` moves the right hand ~0.16m, but a fresh observer found the hand/pen/page effectively static across the 2.7s GIF; the ruled grid is not read as writing. At native 1280×720 the action is not recognizable without the HUD caption.

## Self-recognition / limits

- Native: copyist is secondary at right; player and Sigrid are larger in foreground; copyist dark blue/black under hall light. HUD carries the “copyist” word.
- Crop: coherent face/robe/paper/hands, head down; reads as “a person at a desk with a document”, not clearly as writing/copying.
- Quill is a desk prop, not physically held; hand moves over it. Independent fresh observers: one saw only “a person at a desk with a document”; another found no coherent motion in the GIF. Engineering recheck returned SOUND WITH CONDITIONS and kept the ink/camera/quill/contact conditions open.
- One action only; no complete Fair Copy, no collaborative preservation, no institution-wide claim.

## Engineering

- Ep48 focused test and the Archive smoke passed.
- `tests/play_ep48_copyist.gd`: unique capture dir/manifest; `CAMERA_ENTER=(4.2,5.8,4.2)`, `CAMERA_EXIT=(9,11,9)`, `ANIM current=Write playing=true`.
- **Full verifier `VERIFY_OK` at `f5cc2d2`, `WORKTREE_DIRTY=false`**.
- No independent engineering recheck; no performance measurement. Test now asserts panel visibility, reproduces camera restore, and records the actual git SHA; an older untracked run made the manifest's worktree_dirty true at capture, but the final tree is clean.

## Decision

Retain the adapted character and static working pose. Do **not** claim a recognizable writing action, visible ink progress, or a complete scene. A later attempt at a hand-held quill, growing ink stroke and stronger camera framing was **not retained**: the camera's own focus_offset overrode the intended 4.2 framing, capture became a wide shot, and no trustworthy action evidence was obtained. The tree was reverted to `ba5eb5e`.

Next bounded responsibility: **motion readability / presentation scale** for this one character, before two-character interaction or another Fair Copy attempt.

## Repositories

- Atlas runtime `f5cc2d2`; docs `8c9147b` + this record; clean. Not pushed, no Atlas PR, not merged. main `19a7c5a` / origin `6aa20c8`.
- OhMyGame PR pending.
