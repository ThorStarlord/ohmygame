# Episode 34 Pilot — Mossbell: The Living Body of a Concept

**Code:** `feat/episode-34-mossbell-brambleback`, branched from Episode 33 documentation pin `2712ed5` (Episode 33 code `5830cd4`). Episode 34 code `e8d93cc`.
**Status:** local candidate; not canonical, not published, not pushed. Full verifier `VERIFY_OK` at code `e8d93cc` with `WORKTREE_DIRTY=false`. Atlas canonical `main` untouched.

## Mission

Can an autonomous creative developer make a familiar living creature express a Concept's transformation through its recognizable form, movement, behavior, and relationship with its environment?

## Recovered foundation and revision reconciliation

- OhMyGame `dev` was at `32f19f8` (PR #61 merged), clean, 74 systemic claims / 149 relations, 94 / 170 overall.
- Atlas Episode 33 worktree was at `2712ed5`, clean. `git diff 5830cd4..2712ed5` is exactly eight documentation/evidence files: no gameplay or asset code. The claimed code / verifier / documentation separation holds.
- Atlas local `main` is `19a7c5a` (PR #81, a divergent KayKit visual branch); `origin/main` is `6aa20c8` (PR #101). The local-vs-remote discrepancy is real. Neither branch was reset or overwritten; the Episode 34 candidate starts from the Episode 33 documentation pin `2712ed5`, not from either main. PR #96 and older candidates were not touched.
- No earlier Episode 34 existed. Work began from `2712ed5`.

## Actual three-state baseline

Episode 31's intact construction was exercised through its existing rendered probes. The Brambleback was a **single 2.4×1.4×1.5 box** with a name label in ordinary Mossbell and a separate box in Hunger; the feeding loop moved the whole box, and restoration added beds/bell/notes without changing the animal. No Mossbell audio existed. The HUD was a 900 px-wide bottom card and the camera was the fixed 10/12/10 day view.

Baselines: `docs/assets/ep34-before/00-ordinary-baseline.png`, `01-hunger-baseline.png`, `02-restored-baseline.png`.

## Selected artistic direction

The canonical species is a **sturdy six-legged working/transport animal** with broad feet, barklike protective plates, seasonal moss/lichen and a working harness. The production direction is a stylized low-poly articulated body, not realism: warm timber/olive materials, a heavy barrel body, a visible head/neck, six legs, bark plates, moss, harness and tail.

The same body carries three conditions:

- **Ordinary:** bark, moss, harness; purposeful approach, eating, settle, deliberate refusal.
- **Infinite Hunger:** the same body with luminous overgrowth and amber eyes; it moves from feed pile to feed pile and never settles.
- **Living Restoration:** the ordinary body with a retained luminous scar and the Greenward bell; it can settle again.

## What was constructed

### Creature

`game/scripts/world/brambleback_body.gd` builds an articulated low-poly Brambleback:

- barrel body, belly, five bark plates and moss patches;
- neck/head, snout, eyes, ears and bramble horns;
- **six** articulated legs (hip/knee/broad foot), with walk phases and a folded resting posture;
- chest/girth straps, saddle pad, harness rings, side bag and a leaf-tipped tail;
- condition-specific overgrowth (tendrils, fruit, spines, amber eyes) or three retained scar blooms.

It has **no collision objects** and writes no state. It is built once on `configure`, not twice.

### Ordinary feeding, settling, refusal

`MossbellOrdinaryPractice` now:

- stages the animal in front of the trough on the camera-visible side;
- approaches over 70 frames, lowers the head into the trough, dips three times while feed roots disappear;
- moves to the straw mat, lowers/flattens the body, folds the legs, holds a resting posture, and reports `ONE MEASURE · RESTING · RECOVERY`;
- guards refusal so a second offer happens once; the animal rises, turns its body/head away, shows a second basket, and reports `ENOUGH · TURNS AWAY`;
- rings the bell only when it is actually visible in the tree (the ordinary state no longer rings the history-gated bell).

The established interaction and session-local semantics are unchanged; no profile is written.

### Infinite Hunger

The forager is rebuilt around the same articulated body in `Condition.HUNGER`: amber eyes, luminous tendrils/spines and a visible six-legged silhouette. It seeks three overfull troughs, lowers its head to feed, then moves again; it never enters the resting pose. A broken/overgrown fence and the shared Greenward well repeat the ordinary yard vocabulary.

The existing combat encounters, HP, Unsated, boss behaviour and progression are untouched.

### Living Restoration

The same day scene after genuine Infinite Hunger History shows the scar bed, measured beds, records and Greenward bell. The Brambleback body is restored with three retained luminous scar blooms; feeding rings the bell and it settles again. The difference is expressed through the same pen, trough, mat, animal and changed practice, not a reset.

### Camera and interface

Mossbell uses its own focus point at the yard (8.0→7.6 offset, FOV 62) and a narrower **560 px** left reading column (440–696): title 446, body 480–598, companion 602–650, prompt 654–682. The animal remains to the right of the panel. The HUD body is shorter than the Larkspur card and the panel is distinct in width. In Hunger the combat HUD is untouched except a small F9 audio line; no focus camera is applied to combat.

### Original audio

`tools/generate_ep34_audio.py` synthesizes nine original mono WAVs: day ambience, hunger ambience, breath, feed, eating, settle, refuse, seek and bell. No samples or licensed recordings. `MossbellAudio` uses 2D ambience and 3D creature/trough/bell/seek sources, loops breath/seek, uses **F9** for local mute (**M remains `item_refine_quality` and is untouched**), preserves the prior Master mute on entry and restores it on exit. The Larkspur audio now also preserves and displays a prior mute rather than globally unmuting.

## Evidence

- Before: `docs/assets/ep34-before/`.
- After stills: `docs/assets/ep34-after/00-ordinary-yard.png` … `22-restored-resting.png`.
- Motion: `day-feed-motion.gif`, `hunger-seeking.gif`, `restored-recovery.gif`.
- Audio: `docs/assets/ep34-audio/00-ordinary-feed-capture.wav`, `01-hunger-seeking-capture.wav`, `02-restored-bell-capture.wav`, plus the ordinary waveform.

The captures are **prepared-state** evidence: ordinary/Hunger use an isolated test profile with the Causeway and Archive Sagas; restored uses the naturally completed local profile. They are not a naturally played three-state route. The Hunger capture is made from outside the Creature Yard trigger with HP 100; no encounter proxies are in frame.

Audio captures are real Master-bus output: 8.17 s RMS 0.0172 peak 0.081, 1.86 s RMS 0.0076 peak 0.049, 5.15 s RMS 0.0274 peak 0.192. Bell correlation is present; feed/eating/refusal/seek are **not** independently demonstrated by correlation. No one listened.

## What fresh observers actually recognized

- **fresh-player-34b** (pre-late-fix): recognized a large six-legged draft beast with tan carapace, green pads, head/antennae and harness; saw stand→lie→rise/turn; call the yard a coherent routine. Feeding, recovery and much of refusal remained text-dependent. Hunger looked like a different creature behind a giant glowing orb (a scale bug, fixed afterward); restored was recognizably the same animal, with the bell more legible than the scar. HP fell in Hunger because the observer entered the encounter; the final capture avoids that.
- **fresh-player-34c** (pre-final proportions/audio/bell): saw three near-side legs consistent with six, but not positively six; head hidden by trough/handler; rest readable, refusal weak, feeding/recovery text; Hunger still not recognized as the same animal. It also noted label overlap and the fixed camera limit.
- **fresh-player-34d** (targeted build): resolved a heavy harnessed animal; at most four legs; feeding weak, rest readable, refusal weak/textual, Hunger not recognizable; panel clear but props/sign/shadow hide legs.
- **fresh-player-34e** (final current build): could not count six legs at native distance; harness read as straps/pad but not a functional rig; rest strong, feeding weak, refusal moderate/weak, seeking not visible, recovery mostly text; Hunger recognizable mainly by shared yard/trough/harness, though it first reads as a broken cart; props consistently hide the legs/head. This is the strongest and most current negative evidence: the production is a real animal but not yet a legible six-legged working creature at gameplay distance.

## Independent criticism and repairs

- **Creative — PARTLY.** The box was replaced by a real articulated animal, but at native distance it reads as a brown mass; six legs were not legible; refusal still needed text; Hunger/restored differences were partly props/bell/text. Repairs: longer/spread legs, higher body/head, visible feeding side, larger scar, narrower HUD, refusal guard, visible bloom scaling, and recaptured evidence.
- **Engineering — NOT SOUND initially; SOUND WITH CONDITIONS after recheck.** It caught the bloom/eye scale bug (giant orb), inverted eating pitch, Hunger yard/ground/trigger/audio mismatch, repeatable refusal, hovering feet, double body build, stale evidence and a shallow gate. Recheck confirmed the four blockers closed. Its conditions were walking-foot clearance, feeding capture timing, stale evidence, a performance budget, smoke coverage and clean verification; all but the universal budget were repaired. Final verifier is `VERIFY_OK` at `e8d93cc`.
- **Surviving limitations:** the six-leg silhouette is still not fully legible at 1280×720; the head/legs are often behind the trough/handler/fence; feeding, refusal nuance and recovery remain partly textual; Hunger’s same-species recognition is weaker than day↔restored; the scar is subtle; the final fresh observer still could not count six legs.

## Performance and lifecycle

Rendered GL-compatibility measurement on this machine: day **1042 draw calls** with the creature vs **829.5** hidden (+212.5, about +26%); Hunger yard 1048; `process_ms` fixed at 15.0 and does not discriminate. Ten load/free cycles showed object delta +2 and orphan delta 0. The Episode 34 smoke reports 4 ObjectDB / 2 resource warnings at exit, consistent with the pre-existing audio pattern. No frame-time regression was measured.

## Human-ready delivery

Bridge-free entry (`tests/ep34_mossbell_entry.gd`) supports:

```powershell
cd H:\GithubRepositories\atlas-ep34
.\.tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --path . --script res://tests/ep34_mossbell_entry.gd -- ordinary
# or -- hunger / -- restored
```

It uses an isolated in-memory prepared profile and saves nothing; restored prefers `user://ep32_completed`. A genuinely clean initial profile is available by launching the game normally and choosing Begin.

Neutral playtest: describe what the animal appears to be doing, what changes between conditions, what you hear, what is hard to see or understand, and whether you would stay. Do not disclose the intended interpretation.

**Human qualification remains outstanding.** No human saw or heard the candidate. The final agent observer still could not resolve six legs; this is a measured boundary, not a claim of success.

## Disposition

**PARTLY.** The Brambleback is no longer a box and its ordinary stand→lie→refuse sequence is visibly staged; restoration retains a scar and bell; Hunger has the same brown working body under luminous growth. But at the shipped camera the animal still reads as a heavy harnessed mass rather than a legible six-legged worker; feeding and recovery remain largely text; and the final fresh observer could not count six legs. This is a real production increment, not yet an embodied one.

The strongest next responsibility is **human qualification composed with integrated audiovisual identity** — not another Mossbell feature. If human access is unavailable, the next production subject should be **expressive companion/character identity**, not a fourth Saga.
