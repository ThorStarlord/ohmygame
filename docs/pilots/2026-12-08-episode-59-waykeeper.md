# Episode 59 — Heroic Development: Waykeeper Interpose

**Status:** retained local candidate, **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests pending final commit.

## Executive verdict

A concrete Causeway-to-protection development now exists.

After the ordinary **Bridge rescue**, the Causeway History `history.causeway.waykeeper_rescue` is present. When the player next orders a companion to **Protect**, that companion receives a one-time **20-point, 6-second barrier** — the Waykeeper interpose. The capability is persisted by History, requires no new progression field and is spent once per scene instance.

This is not new equipment or a stat: it changes the practical value of the existing **Protect** command and gives the player a reason to choose protection over Focus.

## Implementation

- `PrototypeCompanionController.set_protect` checks the rescue History.
- If present and not yet used, the companion gains a **20 barrier / 6 s**.
- `_waykeeper_gift_used` prevents repeated refills within the same scene.
- No new ability, item, profile field, UI or damage change.
- The capability is dormant without the rescue History.

`EP59_WAYKEEPER_OK`.

## Practical relationship

- **With rescue:** Protect grants the companion an opening barrier; the player can choose Protect to keep a companion contributing through a dangerous opening.
- **Without rescue:** Protect behaves exactly as before.
- **Later contexts:** the same capability applies in Archive or Hunger encounters; no Saga-specific gate.
- Alternative builds remain: Focus, Hold, direct combat and Job-specific approaches are untouched.

## Limits

- The capability is proven with a prepared rescue History, not a single ordinary Causeway-rescue-to-later-encounter run.
- No ordinary capture of the barrier in a later Saga.
- The 20/6 values are a first-pass balance; no comparison against Counterpressure/Warden of Grace builds.
- No companion-specific feedback beyond the existing barrier visual.
- No fresh/human review.
- **Full verifier `VERIFY_OK` at `3699a83`, `WORKTREE_DIRTY=false`.**

## Verification

- `EP59_WAYKEEPER_OK`.
- **Full verifier `VERIFY_OK` at `3699a83`.**
- Prior Causeway, Archive and Hunger checks preserved.
