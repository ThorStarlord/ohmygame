# Build expression and developmental opportunity v1: Riftbound and the Guardian

**Date:** 2026-11-28
**Status:** Episode 19. Atlas candidate `feat/dev-scenario-entry` (draft PR
#96) stacked on PR #95/#94/#93; not merged into canonical `main`, not
human-qualified. OhMyGame changes merged into `dev`.

**OhMyGame:** `ThorStarlord/ohmygame`, `dev` at
`705eedb7cf1060a94179c0df6eb3463034bef2d0` before this episode's docs and
knowledge commit.
**Atlas Midgard:** runtime evidence `e3707cc`, `sourceDirty=false`; docs and
captures `13b3da5`; expression-family legacy-adapt fix `13994ef`; Hearth
cycling `6df4cc6`. Canonical `main`
`5aab42d03b16cb8467822f195a45daedb33c42cc`; PR #96 stacked on #95/#94/#93.
**Preserved:** Superhero-Netorare-Parody #355 `e84b6122`, #363 `23b7f084`,
#364 `270150dc`; unchanged.

## The inherited question

Episode 18 established that Riftbound Mastery is earned, applied, visible,
persistent and reload-stable. It did not establish that it changes a decision.
The mission was to move from **persistent build configuration** to
**persistent build expression**:

> Develop a coherent relationship between acquired capabilities, meaningful
> tactical opportunities, player decisions, and subsequent developmental
> possibilities.

Four forms were distinguished: numerical, tactical, transformative and
developmental expression. Numerical progression was not assumed to be shallow;
a threshold, timing relationship or opportunity cost can make a coefficient
matter.

## Riftbound investigation

### Mechanical contribution

| Effect | Owner | Actual use |
| --- | --- | --- |
| Role-resource gain ×1.12 | Wayfinder Core | Guard/Spirit/Momentum gain |
| Stability damage ×1.25 | Riftbound Mastery | Player-originated Stability damage |
| Interrupt bonus +8.0 | Riftbound Mastery | Added to abilities with `interrupt_power > 0` |

`CastellanBoss.receive_ability_hit` breaks an interruptible cast when
`interrupt_power > 0.0`; the Warden and other interruptible enemies do the
same. There is no required-power threshold. Shield Bash's 40 and Riftbound's 48
resolve the same cast. **The +8 is mechanically present and tactically inert.**

The Stability bonus is real but narrow. A solo Shield Strike applies 14
baseline and 17.5 with Riftbound, breaking 320 Stability in 23 versus 19 hits.
In the controlled post-opening probe with the full party and the player idle,
Stability broke at about 28.2 s baseline and 28.5 s with Riftbound. At the later
Castellan cast both configurations arrived with **Stability 116 and boss health
87**, and Sigrid's Disrupting Arrow covered the cast for the same 4-second
window.

### Managed A/B

Two isolated profiles earned the Castellan clear through the same accept-first
route, then used F10 to preserve the profile and re-entered the encounter.
Only the imprint differed:

| Profile | Imprint | Revision | Later cast | Cover |
| --- | --- | --- | --- | --- |
| `dev-rift-base` | none | 7 | index 2, grace 0.60 | Sigrid, 4.0 s |
| `dev-rift-build` | Riftbound Mastery | 8 | index 2, grace 0.60 | Sigrid, 4.0 s |

The captures show the same party, the same build summary (or none), the same
later cast and the same cover. No `DEV_EXPRESSION` event exists in either
session (the evidence revision used the earlier `DEV_KEYSTONE` marker).

An additional controlled active-player probe used Shield Strike every 1.0 s
while the party fought. Both configurations broke Stability at 7 s and defeated
the boss at 13 s with 12 player attacks. The 1.25 multiplier did not cross the
party-level threshold at that cadence, so the idle-player result is not the
whole explanation.

### Verdict

Riftbound Mastery is an **incremental contextual modifier**, not a
decision-level build. The limitation is layered:

- **Threshold limitation:** the Stability bonus crosses a solo action-count
  threshold but not the party-level threshold.
- **Responsibility displacement:** companion Stability pressure and Sigrid's
  cover resolve the later cast before the player's modifier can matter.
- **Dominance limitation:** the 4-second interrupt is better than the 2-second
  Stability cancel and is available through the companion.
- **Inert modifier:** the interrupt bonus has no threshold consumer.
- **Build-layer mismatch:** Riftbound is a coefficient bundle, not a
  rule-changing choice.

This is a negative result for Riftbound's decision-level expression. It is not
mission failure; it selects the construction responsibility.

## Construction: Guardian protection expressions

Rather than increase the modifier or redesign the encounter, the Riftbound
contextual unlock became a **family** with three mutually exclusive
expressions:

| Expression | Rule | Tradeoff |
| --- | --- | --- |
| Riftbound Mastery | Existing Stability ×1.25 and interrupt +8 | No protection conversion |
| **Warden of Grace** | A meaningful Intercept protection restores 16 health to the protected ally, once per Intercept | −15% outgoing damage |
| **Counterpressure Guardian** | A meaningful Intercept protection grants +25% outgoing damage for 3 s, once per Intercept | No restoration; the window must be used |

The expressions are stored on the equipped Evergreen Core. Applying one removes
the other family imprint; the earned family, History, Mastery and unlock are
never removed. At a Hearth, `C Adapt Build` cycles the earned family, so the
choice is reversible and does not create a second save authority.

### Why these expressions

They preserve the Guardian's PRESERVE identity and the Vanguard's existing
Guard, Intercept, Shield Bash and Major. They do not import Acolyte Spirit,
Mend or Sanctuary, and they do not add a second resource loop. They change what
the player watches and spends:

- Grace watches ally health and spends Intercept on a rescue;
- Counterpressure watches a committed hit and spends Intercept to open a damage
  window.

The canonical design examples are Warden of Grace and Counterpressure Guardian.
This is a bounded executable slice, not the complete character-scoped
keystone/skill-transformation system.

### Authority and safety

- The trigger is a real `Combatant.take_damage` prevention, not a HUD event.
  `Combatant` computes the actual party-protection multiplier, identifies the
  winning protector, and calls the player only when at least 1 health damage
  was prevented and the ally survived.
- The player conversion requires Intercept to be active on that ally, at least
  8 damage prevented, and one proc per Intercept. Trivial hits, self-protection
  and post-defeat hits do not trigger.
- Grace heals the protected ally only. Counterpressure uses the Vanguard damage
  path. No new ability, resource, hotkey, schema, reward path or mid-combat
  respec.

## Managed build-expression investigation

All runs used the OhMyGame desktop, daemon, preview, playtest IPC and
`game_use open visible:true` at 1280x720. Source `e3707cc`,
`sourceDirty=false`; build `index.pck`
`158D8544DB3B51FF2DD1612AD33ACDEC60276628D734E1179F9011D744A4AB14`.

The two expression sessions used the same first-cast timing: Challenge to
generate Guard, accept the first cast, and Intercept the lowest-health ally
before the Rupture strike.

```text
DEV_KEYSTONE expression=Warden of Grace detail=16 restored to Sigrid
DEV_KEYSTONE expression=Counterpressure Guardian detail=+25% damage for 3s
```

The captures show the active build summary and the proc feedback. Grace's
player gave up 15% damage and restored 16 health to Sigrid. Counterpressure's
player gave up restoration and gained a 3-second +25% damage window. The
decision difference is the **timing and purpose of Intercept**: rescue versus
conversion.

This is an investigator-chosen policy, not a human preference measurement. It
demonstrates that the two builds produce different consequences from the same
protection opportunity; it does not prove that a player would find the choice
clear or satisfying.

## Independent review and reconciliation

Three bounded reviews were commissioned.

**Fresh beneficiary (bounded capability, not the answer).** Retrieval confirmed
the pinned pack has no build-expression claim. The beneficiary judged the
expressions a real capability/presentation improvement but not an answer to
Riftbound's decision-level deficit. Its strongest points:

- The Castellan's demand set has interrupt and stabilize, but **no
  hold/protect demand**; the protection expressions answer a demand the
  encounter does not clearly make.
- The Riftbound A/B used an idle player. The party-level equivalence was only
  established for passive play. An active-player probe was added; at a
  Shield-Strike-every-1.0 s cadence both builds still broke at 7 s and killed
  at 13 s, so the confound did not rescue Riftbound at that cadence.
- Grace is post-survival recovery, not a lethal save: the callback does not
  fire if the ally dies. The 8-damage threshold is also knife-edge against a
  20-damage hit when the ally guards.
- Counterpressure's +25% is health damage only and is most valuable in a
  vulnerability window, but its trigger is an ally taking a hit, which is most
  likely in the guarded phase. The effective-damage alignment is unmeasured.
- The exemplar remains a loadout choice more than a new in-combat decision
  structure; the managed Intercept was an investigator policy.

**Systemic pack reviewer (retain, revise, narrow).** The reviewer found that
the Episode 18 coverage line is composition-level and does not call the full
`can_cover_interrupts` predicate; only the later-cast notice is readiness-aware.
The capability-cue lesson therefore remains a design requirement, not a
demonstrated property. It also found the "systemic quality" lesson too broad
and the Episode 19 extension conflating managed, native and test evidence. The
pack was revised: configuration-dependent (not composition-dependent) routes;
separate reach/presence/exercise/outcome; a narrower relational-evidence lesson;
cue classes for availability, build description and event report; and explicit
evidence layers for Episode 19. The pack remains declared/observed.

**Engineering reviewer (revise, then fixed).** It found:

- **High:** off-Saga Riftbound expressions remained active because
  `active_guardian_expression()` did not filter by `active_saga_id`. Fixed;
  the HUD now uses a generic active-Saga resolver, and a cross-Saga test
  asserts no heal in the Silent Archive context.
- **High:** family exclusivity could be bypassed on load or by direct imprint
  add; `active_modifiers` applied stacked family imprints. Fixed at load, at
  direct add, in both adaptation commands, and in modifier resolution; stale
  data normalizes to the last expression of the family.
- **Medium:** the expression gate used Saga completion while the legacy gate
  used the unlock registry, and mastery unlocked only Mastery. Fixed: mastery
  unlocks the whole family, both writers gate on the family-unlock predicate,
  and the test asserts all three family members are earned.
- **Medium:** there was no ordinary player path to the new expressions at the
  reviewed revision. Fixed with Hearth `C Adapt Build` cycling the earned
  family.
- **Medium:** protection tie selection was group-order dependent and the
  callback accepted any source. Fixed with a stable instance priority and a
  non-self hostile-source check; the callback remains an authoritative direct
  call rather than a typed event bus, which is a documented prototype limit.
- **Medium:** `reload_scene` retained a stale request and a completion from an
  old scene could mutate a newly opened profile. Fixed by refreshing the
  request on every start and checking scene/profile identity before applying a
  completion.
- **Low:** the build line was Guardian/Riftbound-specific and omitted the
  trigger threshold. Fixed with the generic active-Saga resolver and summaries
  that state the 8-damage/once-per-Intercept conditions.
- **Low:** "keystone" naming conflated a contextual expression with a
  character keystone. Renamed to expression terminology; the evidence log
  records the old `DEV_KEYSTONE` marker.

Residual limits after reconciliation: the protection callback is not yet a
typed combat-event bus; equal-protection credit uses instance ordering rather
than semantic priority; successful scenario exit does not restore the live
profile (the dev page ends instead); Counterpressure's effective damage and
Grace's lethal boundary are unmeasured; no human readability or preference
evidence exists.

## Sensemaking retrieval and methodological adaptation

The Episode 18 fresh beneficiary established that the reviewed pack has no
systemic, composition or progression claims. It distinguished
investigator-side reachability from player-side route opportunity and proposed
the capability/reachability lesson. Episode 19 extends that reasoning with:

- **Capability** — what the build can do.
- **Opportunity** — whether the encounter presents conditions where it matters.
- **Choice** — whether exercising it is preferable to a meaningful alternative.
- **Consequence** — what changes because the choice was made.

Riftbound has capability (Stability ×1.25, interrupt +8) but no opportunity for
the interrupt bonus and no choice advantage for the Stability bonus under
companion pressure and cover. The Guardian expressions create a capability,
an opportunity (the boss strike), a choice (spend Intercept now, on whom, for
what), and a consequence (restoration versus damage window).

A new candidate lesson is preserved with conditions and a ceiling:

> A build capability expresses tactically only when the encounter presents an
> opportunity where exercising it is preferable to a meaningful alternative;
> otherwise the capability remains configuration.

This is not a claim that every build must change every encounter, or that
numeric progression is shallow.

## Persistent consequences

The Guardian expressions persist on the equipped Core and survive F10 and
reload. Applying one replaces the other family imprint without deleting earned
History, Mastery or the unlock. The player can switch at field crafting, so the
anti-regret direction is preserved.

The investigation did not construct permanent branching histories. The
Riftbound family is one earned unlock with reversible expressions.

## OhMyGame capability

No new OhMyGame product code was required. The existing `game_use` surface
handled scenario entry, real input, console markers, captures and source
identity. The game owns the build, profile and protection semantics. This is a
capability-reuse result.

## Limits

- No human playthrough, readability or preference measurement.
- One character, one Job, one encounter family, one controlled lifecycle.
- The expression is a contextual-imprint exemplar, not full character-scoped
  transformative buildcraft, keystone UI, per-character loadouts or the full
  typed-event composition system. The protection callback is an authoritative
  direct call, not yet a typed event bus.
- The exemplar's in-combat decision structure is limited: the expressions
  change the payoff and timing of Intercept, but they remain a loadout choice
  and the managed Intercept was an investigator policy.
- Companion disciplines are not applied by the runtime.
- The Riftbound A/B is a controlled scenario; the active-player probe used a
  fixed Shield-Strike cadence, not natural input. No natural first-journey
  sample.
- The 2 s later-cast Stability cancel remains contract-only.
- The full verifier was not completed in the inherited environment; focused
  smokes and the full journey were run directly.

## Next developmental frontier

The strongest next responsibility is the **Castellan's opportunity structure**,
not another expression. The encounter's authored demands are interrupt,
Stability and accept; its protection opportunity is incidental. The Guardian
expressions answer a hold/protect demand the encounter does not clearly make.
The next slice should construct or identify a bounded hold/protect demand that
the Guardian's Intercept answers and that the 4-second interrupt, Stability
break and companion cover cannot fully pre-empt. If that demand cannot be made
legible or is always pre-empted, the next responsibility is persistent
companion development or multi-Saga progression, not more Vanguard imprints.

The active-player Riftbound probe and the natural-speed expression test remain
prerequisites for claiming decision-level build expression. The current
evidence establishes capability, presentation, persistence and a differentiated
consequence; it does not establish a human-selected tactical divergence.

## Artifacts

- `atlas-cross-engine-v3/docs/implementation/guardian-build-expression.md`
- `atlas-cross-engine-v3/docs/assets/build-expression/evidence-log.md`
- `atlas-cross-engine-v3/docs/implementation/distributed-tactical-responsibility.md`
- `atlas-cross-engine-v3/docs/implementation/castellan-branded-opening.md`
- Atlas PR #96 at `13b3da5` (runtime evidence `e3707cc`)
- OhMyGame knowledge and receipts for Episode 19
