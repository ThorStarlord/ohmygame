# Autonomous multi-Saga developmental progression v1: context, protection and return

**Date:** 2026-11-28
**Status:** Episode 20. Atlas candidate `feat/dev-scenario-entry` (draft PR #96)
stacked on PR #95/#94/#93; not merged into canonical `main`, not
human-qualified. OhMyGame changes merged into `dev`.

**OhMyGame:** `ThorStarlord/ohmygame`, `dev` at
`71cd7695f51d5ef9270d50d7da73dc407310c864`.
**Atlas Midgard:** runtime and docs `fe6245e`, `sourceDirty=false`; canonical
`main` `5aab42d03b16cb8467822f195a45daedb33c42cc`; PR #96 stacked on
#95/#94/#93.
**Preserved:** Superhero-Netorare-Parody #355 `e84b6122`, #363 `23b7f084`,
#364 `270150dc`; unchanged.

## The governing question

Episode 19 established that Riftbound is not a decision-level build and that
the Guardian protection expressions were a bounded capability proof. It
recommended a hold/protect demand in the Castellan. This episode deliberately
broadened the horizon:

> How do acquired capabilities remain meaningful across materially different
> Saga contexts, and how do earlier choices shape later possibilities?

The decisive loop is:

**Acquire → prepare → apply → travel → adapt → develop → return.**

## Resolved lifecycle integrity

The isolated progression laboratory previously had no successful exit. F8 now:

1. suppresses development progression,
2. restores the ordinary profile,
3. clears the scenario request and returns to the title.

Failure to restore keeps the isolated profile and reports the failure. F9
reloads and F10 resets keep isolation; travel between Sagas also keeps it.
Scene/profile tokens prevent an old completion from mutating a newly opened
profile.

`tests/smoke_dev_scenario_exit.gd`:

```text
DEV_SCENARIO_EXITED isolated_profile=dev-exit-test live_profile=local-primary
DEV_SCENARIO_EXIT_OK live_profile=local-primary revision=0
```

Managed F8 exit also returned to the title with `live_profile=local-primary`.

## Riftbound's inert interrupt promise

The +8 interrupt bonus was retired. Interrupt consumers check only
`interrupt_power > 0`, so the bonus could never change a legal interruption.
The imprint ID is unchanged; earned items and History remain. Riftbound is now
truthfully a Stability-only expression.

## The Warden protection context

The Chain Warden's Command Roar marks the lowest-health ally and empowers
nearby Reavers against that ally for 6 seconds. This is an authored protection
demand, not a Castellan-local proc setup.

The meaningful-prevention threshold was lowered from 8 to **4**. Marked Reavers
deal 8 base (10.8 empowered), so Intercept prevents only ~4.3; the old gate made
the authored context ineligible. Trivial hits below 4 still do not proc.

`tests/smoke_warden_protection.gd`:

```text
WARDEN_PROTECTION label=grace marked=Eira before=50 after=53
  event=Warden of Grace:16 restored to Eira
WARDEN_PROTECTION label=reprisal marked=Eira before=50 after=37
  event=Counterpressure Guardian:+25% damage for 3s
```

The same protection prevented 13 damage. Grace restored 16 and finished at 53;
Counterpressure restored nothing and finished at 37 while granting the damage
window. This is the first authored context with a clear
survivability-versus-offense divergence.

Grace remains **post-survival recovery**, not a lethal save. An ally at 10
health hit for 28 with Intercept dies and is not healed. Counterpressure's
guarded-phase effective damage is real but small: a controlled Shield Strike
measured 4.00 health damage without the buff and 5.00 with it (Castellan guard
×0.2). Its value rises in a vulnerability window, but the trigger is most
likely during guarded pressure.

Managed Warden runs established the mark and the successful-exit lifecycle:

```text
DEV_WARDEN_CAST cast=COMMAND ROAR mark=Sigrid
DEV_SCENARIO_EXITED isolated_profile=dev-warden-grace-managed live_profile=local-primary
```

The managed Intercept did not land on the marked ally; the headless Warden
probe supplies the expression comparison.

## Multi-Saga context

`tests/smoke_multi_saga_context.gd` earns Riftbound Grace, completes Silent
Archive through canonical milestone commands, applies Silence Resonance to the
same Core, prepares Archive Intel, verifies Causeway-to-Silent-Archive travel
authorization, changes scene, and returns.

Observed:

```text
MULTI_SAGA_CONTEXT_OK
preparations=[route_support, archive_intel, relief_support]
causeway_history=true silent_history=true commander=true archive_stability=1.15
```

The same Core held:

```text
imprint.riftbound.grace
imprint.silence.resonance
```

In Silent Archive:

- Riftbound expression resolver returned empty (dormant).
- Silence Resonance was the active expression.
- Damage taken 0.94; role gain 1.288 (Silence 1.15 × Wayfinder 1.12).

Back in Causeway:

- Riftbound Grace reactivated.
- Inactive Riftbound Mastery did not leak Stability.
- Silence Resonance was dormant.
- Both imprints and both Saga Histories survived disk reload.
- Archive Intel was available and selected at the Skald Archive Hearth.

This is contextual dormancy, not loss. It is the central multi-Saga
relationship of the episode.

The same earlier Histories also unlocked **Commander** training. The Commander
was trained through the canonical training source and selected successfully in
Silent Archive. This is a bounded cross-Saga developmental consequence: earlier
Saga completion changed the later context's available Job, not only a dormant
modifier. Archive Intel's stability 1.15 was active; its former inert +4
interrupt bonus was retired alongside Riftbound's unsupported +8.

## Travel, preparation and services

- Causeway-to-Silent-Archive travel requires `service.regional_travel` on the
  Causeway Hearth; the test verifies the real `SagaTravelArea` authorization
  and prompt before the scene transition.
- The headless First Journey exercises actual route-marker `saga_travel` input
  across Causeway, Silent Archive, Larkspur, Mossbell and Infinite Hunger:
  3/3 Sagas, zero defeats, console-clean.
- After both Hearths connect, Route Support, Archive Intel and Relief Support
  are available. Archive Intel was selected at the Skald Archive Hearth.
- History Archive and regional travel remain durable.

## Sensemaking and methodological adaptation

The prior systemic pack supplied:

- capability versus reachability;
- capability versus opportunity;
- a decision-level expression requiring a reachable opportunity and a
  meaningful alternative;
- the distinction between build description, availability, readiness and
  event report.

Episode 20 adds a context-specific candidate lesson:

> A capability's value depends on its relationship to the operating context.
> Ownership can persist while current effect is dormant; dormancy is not loss.
> Multi-context development is meaningful only when the active context changes
> the relevance, timing, safety margin or preparation value of the owned
> capability.

This is not a demand that every capability matter everywhere, and not a
justification for compulsory per-Saga loadouts.

## Independent review and reconciliation

**Fresh multi-context beneficiary (continuity, not yet development).** The
beneficiary judged the episode a verified continuity/scoping contract, not
developmental progression: the multi-Saga fixture assembled both histories and
dormancy is non-leakage rather than cross-Saga interaction. It identified the
strongest untested surface: History-gated Job training (Duelist/Arcanist/
Commander) and Archive Intel's actual effect. It also found Archive Intel's +4
interrupt bonus inert, the managed Warden proc absent, and the 8→4 threshold
fitted to the only authored hit.

Reconciliation:

- **Commander training** is now exercised after both Histories, and the trained
  Commander is selected in Silent Archive. This creates one real cross-Saga
  developmental consequence: earlier completion changes a later available Job.
- **Archive Intel's +4 was retired**; its stability 1.15 is measured. The
  description is now truthful.
- The Warden threshold remains 4 because the marked Reaver hit only prevents
  ~4.3; the once-per-Intercept lockout and Hold-the-Line exclusion do the
  anti-farming work.
- The multi-Saga fixture still prepares both histories; the training and later
  selection are real commits, but the campaign is not naturally played.

**Engineering critic (revise).** Findings and fixes:

- Stale verifier tests still expected `+8`; package 11/12/13 and Archive Intel
  tests now expect `0.0`.
- The completion token was not bound to a run; a monotonic `_run_token` is
  bound into the signal and checked with scene/profile/phase. Exit increments
  it and clears run fields.
- Hold the Line could satisfy the Intercept proc; `protection_info_for()`
  returns the applied kind, Combatant passes it, and the player requires
  `intercept`. Hold-the-Line-only and one-proc lockout are tested.
- Suppression metadata was lost after Saga travel; `tree_changed` propagation
  now marks every scene in an active run. The exit test travels and asserts it.
- `use_isolated_profile` could leave partial state on delete/load failure; it
  now stages and rolls back.
- Job-switch cooldown reset allowed proc farming; a 6-second expression lockout
  prevents repeated procs.
- Exit failure could restore twice; `_fail` accepts `skip_restore`.
- F8/F10/F9 race and incomplete field clearing are guarded; `_start` is
  dev-gated.
- Remaining: the exit test calls `_exit_scenario` directly rather than pressing
  F8; managed evidence still lacks the expression proc; counter damage is
  measured in its worst guarded case.

## Limits

- The multi-Saga test uses prepared Silent Archive milestones and a direct
  scene transition after checking travel authorization; it is not a naturally
  played Silent Archive campaign.
- The managed Warden run established the mark and exit, not a managed
  expression proc.
- The full First Journey is headless input-driven, not OhMyGame-managed.
- Counterpressure's effective damage is measured only in a guarded Shield
  Strike and one Warden context.
- Grace's lethal boundary is explicit; no rescue behavior was added.
- No human readability, natural-speed decision divergence or fun measurement.
- The protection callback remains an authoritative direct call, not a typed
  event bus.
- Companion disciplines are not applied by the runtime.
- The full verifier was not completed in the inherited environment; focused
  smokes and the full journey were run directly.

## Next developmental frontier

The next responsibility is **deeper multi-context development**: measure whether
the Commander Job unlocked by both Histories, or Archive Intel's stability
preparation, changes a later Silent Archive encounter decision rather than only
available configuration. If that link cannot be made consequential, the next
frontier is persistent companion development. Do not add another expression or
another Saga first.

## Artifacts

- `atlas-cross-engine-v3/docs/implementation/multi-saga-contextual-development.md`
- `atlas-cross-engine-v3/docs/implementation/guardian-build-expression.md`
- `atlas-cross-engine-v3/docs/assets/multi-saga-investigation/evidence-log.md`
- `atlas-cross-engine-v3/docs/implementation/distributed-tactical-responsibility.md`
- `atlas-cross-engine-v3/docs/implementation/castellan-branded-opening.md`
- Atlas PR #96 at `fe6245e`
- OhMyGame knowledge and receipts for Episode 20
