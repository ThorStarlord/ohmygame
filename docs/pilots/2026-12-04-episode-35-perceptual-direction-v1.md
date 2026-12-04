# Episode 35 Pilot — Perceptual Direction and Integrated Audiovisual Identity

**Code:** `feat/episode-35-perceptual-direction`, branched from Episode 34 documentation pin `303c274`. Episode 35 code `700e6e0`; documentation/evidence `bc458c9`.
**Status:** local candidate; not canonical, not pushed. Full verifier `VERIFY_OK` at `bc458c9`, `WORKTREE_DIRTY=false`.

## Mission

Can an autonomous creative developer direct player perception and attention sufficiently well that existing artistic intentions become meaningful experiences rather than technically functioning but weakly perceived representations?

## Recovered foundation

Episode 34 was recovered at `303c274`, clean; code `e8d93cc`; full verifier `VERIFY_OK`; fresh reports consistently recognized a heavy animal, strong rest, weak feeding/refusal, no six-leg count, and Hunger only partly the same. Episode 33's Hearth left the porter at ~45 px, back to camera, with the cart lift carried by a label.

The shared perceptual limitation was not absence of expression. It was **composition and attention**: foreground fence/handler/trough, harsh merging shadows, subject orientation, competing labels, a large panel, and a camera placed so diagnostic anatomy fell below native resolution.

## Diagnosis before construction

Actual runtime stills and fresh reports supported:

- **Supported:** foreground rail/yard geometry and the handler/trough occluded the animal's legs/head; the dark shadow merged legs into the body; the static name/state labels competed with the subject; the HUD covered the lower-left player/straw; the porter was turned away with invisible hands.
- **Weakened:** “the camera alone is responsible.” A closer camera made the body larger but the head/trough still merged and the player/HUD began to cover the scene. Staging and subtraction mattered more than distance.
- **Rejected:** adding another creature, more props, more labels, or more animation duration. Also rejected: a compulsory cinematic or a special inspection-only view.

## Selected production composition

One primary subject: the existing **Brambleback Yard**. One bounded transfer: the existing **Larkspur porter/cart**.

### Brambleback Yard

- Removed the front fence rail; kept the back rail and side posts behind the animal.
- Turned the animal side-on (`rotation.y = PI/2`) so head, legs and trough are a side profile rather than a foreshortened mass.
- Moved the trough east of the animal at `(13.9, 3.6)` and the handler behind at `(14.8, 1.4)`, out of the camera-to-subject line.
- Moved the rest mat west `(11.4, 2.4)` and kept the straw read.
- Added a light earth **subject pad** under the animal and a warm, shadowless **Omni fill** at `(13.2, 2.4, 3.9)`.
- Camera focus moved from 7.6/9.4/FOV62 to **7.0/8.7/FOV58** — closer, but the gain comes from staging, not zoom alone.
- The HUD narrowed from 520 to **480 px**, keeping the animal and the player to its right.
- Removed the static `BRAMBLEBACK` and `ONE MEASURE · WAIT · RECOVERY` world labels; kept one state label (`FEED · WATCH` / `RESTING` / `ENOUGH · TURNS AWAY`) and the HUD title.
- Preserved the feeding approach, head dip, rest, guarded refusal and all state authority.

### Larkspur transfer

- Hearth focus moved from 8.0/10.0/FOV60 to **7.2/9.2/FOV56**.
- Porter moved from `(5.0, 9.25)` to `(6.1, 8.5)`, beside the cart, and rotated to a three-quarter orientation toward the camera/cart rather than standing with his back to the camera.
- No mechanical copy of the creature framing; the Hearth keeps its civic table, card and warm working light.

## Evidence

- Before: `docs/assets/ep35-before/` (Episode 34 stills plus Episode 33 Hearth porter).
- After: `docs/assets/ep35-after/` (current Brambleback yard/eating/resting/refusal/Hunger/restored and the closer Hearth porter).
- Fresh: `docs/assets/ep35-fresh-player/` (35a Mossbell, 35b Hearth).

The after stills show the animal substantially larger and side-on; the trough and handler are no longer directly between camera and body; the background rail is behind; the subject pad and fill separate the body from grass and shadow; the panel is narrower.

## What fresh observers recognized

- **fresh-player-35a (Mossbell, current-ish):** found the animal after exploring; read “heavy barrel-bodied draft animal … clearly a working beast,” head lowered into the trough, then **lying on the straw mat** after L1, then **turned away** after L2. World labels `RESTING — MEASURE, REST, AND RECOVERY` / `ENOUGH — TURNS AWAY` made the state legible. Hunger was “recognizably the same kind of beast” — same barrel torso, low posture, trough, stubby legs, gold back growth. Weakest: head/legs/harness merge into brown-green shapes at native resolution; the panel covers the lower-left player/straw; the yard is hard to find.
- **fresh-player-35b (Larkspur, before the porter reorientation):** saw the porter at the cart's far edge, back to camera, hands invisible, ~45 px; L1 lifted the cart ≈17 px and settled; the world label changed `ROUTE · REQUEST · MEASURE` → `LOADED BY MEASURE`; L2 only changed the label to `ENOUGH · ONE MEASURE`. The action was panel/world-label carried rather than visible acting.
- **Not yet independently observed:** the final porter reorientation, the final 480 px Mossbell HUD, and the current side-on composition at its final camera values. This is a real evidence boundary.

## Criticism and remaining limits

- The animal is larger and side-on, but its head, six legs and harness still merge at native resolution. Six-leg counting remains weak evidence; the stronger result is that **standing, resting and turning away** are now readable without asking the observer to enumerate anatomy.
- Hunger retains the same barrel/trough/low posture and reads as the same kind of animal under gold growth; it is not a fully resolved same-individual recognition.
- Feeding contact/chewing remains subtle; recovery remains partly text/pose.
- The HUD still covers lower-left ground at close angles.
- The Larkspur porter transfer is a plausible correction (side/three-quarter body, hands/load clear of the chair) but was not re-observed after the change.
- No audio was changed. Episode 34's captured non-silent audio remains technical evidence, not listening qualification.
- No human qualification.

## Authority and disposition

No new Saga, state, currency, persistence, generalized camera, or perceptual framework. Existing completion/travel/History/Chronos/feeding authority preserved.

**Disposition: PARTLY, but a real perceptual improvement.** The same artistic content is now staged so that standing/rest/refusal and a heavy working animal are more recognizable; the primary error was composition, not missing art. The unresolved boundary is fine anatomy and feeding contact at native distance, plus the unobserved final Larkspur transfer.

The strongest next responsibility is **expressive companion and character identity**, with human qualification composed in; another Mossbell asset pass would not address the remaining perceptual limit.

## Human-ready inspection

```powershell
cd H:\GithubRepositories\atlas-ep35
.\.tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --path . --script res://tests/ep34_mossbell_entry.gd -- ordinary
# -- hunger / -- restored
```

Larkspur post-completion: `tests/ep32_larkspur_bridge.gd` or the normal completed profile. The entry writes nothing; use a clean profile for Begin.

## Receipt

- Branch `feat/episode-35-perceptual-direction`; worktree `H:\GithubRepositories\atlas-ep35`
- Code `700e6e0`; parent Episode 34 docs `303c274`
- Full verifier: `VERIFY_OK` at `bc458c9`, `WORKTREE_DIRTY=false`.
- Atlas local main `19a7c5a`, origin main `6aa20c8`; both preserved
- OhMyGame PR pending
