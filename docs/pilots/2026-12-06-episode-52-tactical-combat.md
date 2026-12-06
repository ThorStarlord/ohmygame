# Episode 52 — Tactical Combat Realization v1

**Status:** retained local candidate, **TACTICAL REALIZATION PARTIAL**. The courtyard exchange is materially more readable than Ep51; it is not yet a fully source-specific tactical instructor.

## Executive verdict

The strongest retained improvements:

- area warning is warm orange with a **contracting white timer ring** and a last-moment white rim/column;
- line warning is **cool blue**, shape-coded differently, with a moving sweep;
- Bombardier/Bulwark source cues are live-strike-derived (`THROW`/`LINE`) and colour-coded;
- outcome labels say **AREA MISS / AREA HIT / AREA BLOCKED / LINE HIT / LINE MISS / CANCELLED**;
- an actual player evade gets a cyan flash, ring and `EVADE` label;
- diagnostics exercise area hit/miss/barrier/cancel and line hit/miss;
- the prepared manifest is clean, records enemy IDs, action time and exact outcomes.

Remaining blockers:

- the line's dedicated blue pre-warning is not consistently recognized; the line still reads strongly only at its one-frame beam;
- outcomes resolve ~60–90 ms apart, so attribution remains partly label-dependent;
- an overlapping Reaver melee deals 8 unexplained by strike outcomes in the retained prepared run;
- result text can collide with nameplates/other text and linger over the action;
- the player's evade happens immediately on the first area frame, before a player could perceive the warning;
- ordinary traversal reached the courtyard, but the area there was cancelled and no strike outcome was established.

## Recovered starting state

- Atlas workspace: `H:\GithubRepositories\atlas-ep52`, isolated from Ep51 `1c6685f`.
- Ep51 runtime `21defc9`; full verifier `VERIFY_OK` at `f0b847e`.
- OhMyGame dev `fac5937a`; PR #94 merged; knowledge 159/217 systemic, 179/240 overall.
- Ep51 disposition accepted: macro-causal; source/timing/overlap weak.

## Retained implementation

- `game/scripts/runtime/area_strike.gd`
  - warm-orange fill/rim; `TimerRing` contracts from radius to centre on the strike's own progress.
  - white last-moment rim/beacon albedo (no ineffective emission-only change).
  - source ring at the Bombardier; larger projectile/core glow.
  - `resolved(hit/applied/absorbed)`; outcome labels `AREA MISS/HIT/BLOCKED`; `CANCELLED` label and signal on source death.
  - impact and label are independent nodes with independent lifetimes.
- `game/scripts/runtime/line_strike.gd`
  - cool-blue fill/edges/sweep, distinct from the area.
  - sweep bound to its own delay; `LINE` outcome label at the actual first hit; independent label lifetime.
  - `resolved(...)`.
- `game/scripts/world/combat_presentation.gd`
  - live-strike cue sync with colour-coded `THROW`/`LINE`;
  - cyan evade flash/ring/`EVADE` label;
  - red screen flash on actual player health loss;
  - marker beacon shortening; pulse cleanup.
- `game/scripts/player_controller.gd`: `evaded` only after a paid evade.
- Tests:
  - `tests/diag_ep52_scenarios.gd`: six isolated scenarios.
  - `tests/play_ep52_tactical.gd`: prepared courtyard capture, clean manifest, source/strike metadata, action event, outcomes, extra-damage accounting, camera positions, native frames.
  - `tests/play_ep52_ordinary.gd`: ordinary walk route.

No changes to damage, delay, radius, targeting, stamina, AI, encounter composition or core balance.

## Evidence

### Prepared courtyard

- `docs/assets/ep52-prepared/2026-12-06T11-35-33/`.
- 66 native 1280×720 frames; 640×360 GIF derivatives; `frames/` holds all native stills.
- Recording starts before pack start; pack at captured frame 2; Bombardier action captured (`action_started` through `node_added`).
- Area: 0 hits, 0 applied. Line: 1 hit, 16 applied. HP 100→92→76: the area resolves as a miss, the line hits for 16, and an additional 8 HP is **inferred** to be Reaver melee (not proven by a recorded source event).
- Evade: 1 executed; displacement recorded; payment and signal.
- Source metadata: `enemy.bombardier`, `enemy.bulwark`; line width/length/delay/damage recorded.
- `worktree_dirty:false`, `dirty_files:[]`.
- Key frames: `frame-2.png`, `frame-35.png` (white timer ring + blue line), `frame-40.png` (AREA MISS + blue line), `frame-45.png` (post-hit), `frame-50.png`.

### Ordinary route

- `docs/assets/ep52-ordinary/2026-12-06T11-21-29/`.
- 74 frames; real walk route with movement+basic attacks through approach/bridge into courtyard.
- The courtyard area appeared, the player evaded, and the area was cancelled before resolution; no strike outcome or damage was established there.
- This qualifies **entry**, not causal outcome.

### Diagnostics

`docs/assets/ep52-diagnostics.txt`:

- area_hit: 1 hit / 16 applied; HP 84.
- area_miss: 0 hits; HP 100; 2.4 m displacement.
- area_barrier: 1 hit / 0 health / 16 absorbed; barrier 4/20; HP 100.
- area_cancel: no outcome; cancelled=true; HP 100.
- line_hit: 1 hit / 16 applied; HP 84.
- line_miss: 0 hits; HP 100.

## Fresh observation

Fresh observer (prepared run; before the final label-ownership fix, which does not change the judged early/mid frames):

- **Warning:** large orange disc with a **readable contracting timer**; white impact column; baseline substantially worse.
- **Line:** cool/cream beam at resolution, but no dedicated readable pre-warning; `LINE` is mostly text.
- **Source:** Bombardier→disc and Bulwark→line are inferential without text; nameplates overlap.
- **Evade:** executed and perceptible (EVADE + stamina), but happens ~1 s before resolution and reads as an early action, not a response to a perceived warning.
- **Outcome:** −16 is visibly tied to the line beam and `LINE HIT −16`; −8 is unattributed (Reaver melee).
- **Verdict:** recognizable tactical exchange **partly**; meaningful improvement yes; attribution still text-dependent and the two resolutions are too close.

## Engineering

- Full verifier `VERIFY_OK` at `9c6be71`, `WORKTREE_DIRTY=false`; game runtime `b5859e6`.
- EP50 area smoke passes after separating impact and label lifetimes.
- No confirmed authority change.
- Open: line pre-warning legibility, Reaver damage attribution, label overlap, evade timing, ordinary outcome not established.
- The `TimerRing` is a thick contracting annulus; its outer edge can read as a shrinking danger boundary even though the red fill stays at full radius.
- Line source death is silent (no `LINE CANCELLED`), and the line harmful impact flash is still orange/gold while the telegraph is blue.
- The ordinary capture is a dirty pre-commit run with no resolved strike outcome (area cancelled); it qualifies entry and cancel vocabulary, not ordinary hit/miss.
- The six scenarios are diagnostic printouts, not asserting regression tests; the new checks are not registered in `verify.ps1`/`verify.sh`.
- The prepared health accounting records 8 HP not explained by area/line outcomes (Reaver melee).
- Source ring height should be checked against the actor root convention.
