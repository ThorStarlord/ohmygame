# Autonomous game refinement v1: Lantern Keep

**Date:** 2026-11-30
**Status:** Episode 22. Lantern Keep final candidate
`18cb573b6e889aef8f0e4e3e62c5d736a760925f` (gameplay
`c09565b46145d119463d54a96cd164cbe635a88c`); visual evidence commit
`18cb573b6e889aef8f0e4e3e62c5d736a760925f`; preserved Episode 21 baseline
`episode-21-baseline` at `367bc57dc05d6f3e6e3b596f7877aea2fa3d34d6`.
Locally playable and managed-playable; not published and not human-qualified.
OhMyGame documentation changes merged into `dev` (revision recorded below).
Atlas Midgard and the preserved Superhero-Netorare-Parody candidates are
unchanged.

**OhMyGame:** `ThorStarlord/ohmygame`, `dev` at
`f65b1423d2311ca88f494704810617f951b423db` before this episode.
**Lantern Keep:** `H:\GithubRepositories\lantern-keep`, refinement branch
`refine/episode-22`; candidate worktree
`H:\GithubRepositories\lantern-keep-refine`.
**Atlas Midgard:** canonical `main`
`5aab42d03b16cb8467822f195a45daedb33c42cc`; PR #96 draft
`4787d53f58d0a08ed4fc20ba2d10c2c4c7ce97`, stacked on #93–#95; preserved.
**Preserved Superhero-Netorare-Parody:** #355, #363, #364; unchanged.

## The governing question

Episode 21 ended with a complete six-night lighthouse game and a next
responsibility aimed at the quality of the first and second playthrough. The
governing question for Episode 22 is:

> How can Lantern Keep become a more compelling expression of stewardship
> under scarcity while remaining a coherent, understandable, complete game?

The mission is refinement, not expansion. More nights, another lighthouse,
combat, classes, meta-progression, procedural worlds, multiplayer or a large
inventory would change what the game is. The work is to deepen the existing
relationship between the light, the keep, the sea and the fleet.

## Starting state and preservation

The reported state was verified rather than assumed:

- OhMyGame `dev` was `f65b1423`, with Episode 21 PRs #42–#44 merged.
- Lantern Keep `master` was `367bc57`, the documented final revision after the
  Episode 21 balance and presentation work.
- Atlas `origin/main` was `5aab42d`; PR #96 was still a draft at `4787d53`.
- No OhMyGame pull requests were open.

The Episode 21 candidate was preserved without rewriting its history:

- annotated tag `episode-21-baseline` at `367bc57`;
- branch `baseline/episode-21` at the same commit;
- branch `refine/episode-22` for the refinement;
- candidate worktree `H:\GithubRepositories\lantern-keep-refine` on
  `refine/episode-22-candidate`.

The baseline rules, tests, evidence and design rationale remain available at
the tag. The refinement was developed separately and merged into
`refine/episode-22` only after candidate tests and journeys passed.

## Fresh-player investigation of the baseline

A fresh agent context played the preserved baseline through the managed
OhMyGame Web runtime. It was given the player-facing game and operating
instructions only: not the winning schedule, the expected upgrade pair, the
internal balance work or the prior critics' conclusions. It played two complete
watches and then reported. This is agent evidence, not human playtesting.

**First watch: discovery and triage.** The title and How to Play established
the keeper role, the six-night clock, the three keepers, the resource ledger and
the best-ending thresholds. The player chose Tend/Forage/Watch on Night 1,
mended before the Wreckers on Night 2, used the fog watch on Night 3, saved a
ship on Night 4, absorbed the Long Storm on Night 5 and brought stores to the
fleet on Night 6. Brass Lens and Spare Cask produced **The Light Holds** with
5 ships, 12 hope, 2 stores, 2 wall and 3 oil. The player reported real tension
around the Night-3 oil/hope squeeze and the Night-6 store drop, and identified
the tend slot as the central choice: one of three keepers must give up their
specialty yield every night.

**Second watch: mastery and a solved schedule.** The player deliberately
avoided Brass Lens and chose Storm Shutters and Root Cellar. Tending rotated
across Sena, Mara and Ivo. The watch still reached **The Light Holds** with
3 ships, 12 hope, 3 stores, 3 wall and 1 oil. The key test succeeded: the lens
was not required if both ship nights were lit. The second watch used the same
weather, the same task grammar and the same improvements-as-insurance logic;
the player described it as a mastery/victory lap, not a different expression of
stewardship. The two endings used identical prose despite different stores,
wall, oil and ships.

The fresh player found several presentation problems that became refinement
inputs:

- The fleet's 14-store consumption read like a failed threshold until the
  ending; the ending's “stores left” was post-consumption. The report should
  distinguish delivered from remaining.
- Improvements are chosen after the night report, although “at nights 2 and 4”
  and the improvement log label suggested before the night. Storm Shutters
  could not help the Wreckers that prompted the choice.
- Specialist card text (“Salvage +1 timber”) looked like a bonus on top of the
  button total rather than the included total.
- Task buttons printed nominal yields even when the resource cap made the
  effective gain smaller.
- Ship acquisition was opaque until the first ship event; Sena's forecast was
  a nice reward but not a reliable explanation.
- The ending had no run recap, so different paths collapsed into the same text.
- In the live accessibility tree, background task buttons remained reachable
  behind the night report, and improvement glyphs polluted accessible names.

**What was actually binding.** The tend slot was the strongest constraint.
Oil was the beacon floor. Stores were the explicit finish line, but the fleet
consumed them at the end, making the requirement a pre-consumption threshold.
Hope was the easiest resource to refill through Sena and the fog. Wall was a
threshold resource, not a constant maintenance demand. Timber was a means.
Ships were a threshold earned only on lit ship and fleet nights. The title's
“decide what it is for” was realized mainly as deciding what to sacrifice to
keep the light, not as several mechanically distinct stewardship orientations.

**Limits of this investigation.** Both watches reached the best ending, so the
player produced no direct evidence of a failed or mixed first playthrough. Two
watches cannot prove the authored weather order beyond the observed sample. The
player did not test screen readers or human keyboard ergonomics. It did not
read the source or design documents before reporting.

## Strategic systems investigation

A second independent context examined the preserved baseline's engine,
strategy space, upgrades, forecast and stewardship orientations. It was
read-only. It used a line-for-line reimplementation validated against the real
engine on 19,432 night resolutions with zero mismatches, exact enumeration,
a 200,000-run random-policy sample and a 300,000-path uniform sample of light
paths. The counts below are engine-level, not human-play observations.

**Only hope ends a run early.** Oil and timber gate task availability. Wall
changes the Wreckers' store loss at wall 2+ and otherwise matters at the ending.
Stores fall only to the Wreckers, the Long Storm and the fleet. The beacon is
checked as the final night's light, not as a count of lit nights. A path can
therefore keep the light only on the last night and still reach The Light Holds;
one such lens+cellar path ends with 8 hope, 2 wall and 3 ships.

**No strict constant plan wins, but a one-night variant does.** 0 of 60 strictly
constant assignment plans reached The Light Holds; 18 were legal and all ended
dim or dark. However, variant **B** —

> Nights 1–5: tend / forage / salvage. Night 6: mend / tend / watch.

— reached The Light Holds under all six upgrade pairs. Under Brass Lens + Root
Cellar it ended with 5 ships, 8 hope, 2 wall and 4 stores; under Storm Shutters
+ Signal Bell, 3 ships, 11 hope, 3 wall and 0 stores. It survived 263–295 of 300
one-night changes on nights 1–5 (88–98%). The Episode 21 conclusion that a
constant loop fails was true only for the exact loop it tested. A different
constant arrangement plus a final-night repair won.

**The winning space was broad, but the salient strategy was shallow.** Under
lens+cellar, 4.037B of 18.586B legal assignment sequences reached light (21.7%);
under shutters+cask, 1.008B of 18.653B (5.4%). A 300k uniform sample of light
paths produced 289k distinct four-night prefixes. That breadth is mostly
tolerance: many paths work, but the salient one is a default rotation plus a
final patch. The per-night light rates (about 11–47%) show choices are not
literally irrelevant, but they do not establish distinct stewardship strategies.

**The orientations shared one skeleton.** The Navigator (ships/light) maximum
was exactly B. The Protector (survivors/wall) maximum was B plus a Night-5 mend.
The Provider (stores/fleet) maximum was B with a final forage substitution. The
maximum-hope path was B plus watches. Each orientation was intelligible as an
intention, and each accepted different risks in principle, but the same B
satisfied all of them. The differing outcomes were mostly final resource margins
and upgrade caps, not different decisions.

**Upgrades were differentiated by difficulty and padding, not identity.** Lens
removed the Night-4 tend obligation and doubled ships; Cellar supplied the
14-store margin; Shutters, Bell and Cask mainly raised caps and final surplus.
The same B won with every pair. There was a real trade-off inside that: lens+
cellar was the strongest pair overall but the most rigid at the final night;
shutters+bell had more final-night freedom and a lower overall light rate.

**The forecast was dead information.** The day board already shows tonight's
threat and preview. The forecast appears only in the night report, after the
assignment. The only decision before the next day board is the improvement
overlay. At Night 2 the forecast reveals the Hush before the Lens/Shutters
choice, which has no meaningful interaction; at Night 4 it reveals the Long
Storm before Cellar/Bell/Cask, a weak tilt. Otherwise the next day's board gives
the same threat for free. Keep Watch was effectively a hope action, with a
first-playthrough hint.

**The root cause was the universal final-night repair.** B won because Night 6
could simultaneously tend the beacon, mend the wall (Mara +2) and watch for hope
(Sena +2). That one night repaired both deferred maintenance obligations. The
first five nights could therefore be a default rotation. Single-task locks were
insufficient: locking only mend shifted the repair to Night 6's watch; locking
only watch shifted it to Night 6's mend; two deviations were needed either way.
Locking both closed the loophole.

**Tested alternatives.**

| Alternative | Result | Why it was rejected |
| --- | --- | --- |
| Strict constant plans only | 0 light | Already false: variant B wins with a final repair |
| Hard steady-light (4–5 lit nights) | B still wins; light rate 21.7% → 16.8% | Adds constraint without changing the skeleton |
| Light-dependent watch | Reinforces tend+watch or leaves forecast dead | Does not fix the final repair or information value |
| Stores upkeep −1/night | B still wins; light rate 1.6% | Tightness without a new decision |
| Stores upkeep −2/night | B fails; only 103k light paths | Brutally tight; a grind, not expression |
| Wall decay −1 from Night 3 | B fails; 0.95% light rate | Maintenance treadmill |
| Fleet needs 16 stores | B still wins | A higher final check, same structure |
| Fleet-night lock: tend/forage/salvage only | B invalid; closest light path two changes away; 743.8M light paths remain | Selected |

The fleet-night lock was chosen because it is one rule and one UI line, adds no
content or state, forces wall and hope to be settled before the fleet arrives,
and preserves the final night's real question: light the beacon and decide what
to give the fleet. A ceremonial **fleet watch** was added so the third keeper
has a meaningful no-resource assignment and the choice to leave the light dark
survives.

## Refinement selection

The selected responsibility was a bounded package:

1. **Make the fleet night a provisioning lock.** On Night 6, only Tend, Forage,
   Salvage and Watch the Fleet are available. Mend and the weather watch are
   closed. Wall and hope must be settled by Night 5.
2. **Make the closing account answer the state.** The fleet reports stores
   delivered and remaining; the ending reports improvements, nights lit and the
   delivered/remaining provisions; the light-ending prose reflects the store,
   wall, ship, hope and late-light state; the dark prose distinguishes a full
   store from a thin one.
3. **Repair the evidenced presentation gaps.** Improvement timing is described
   as after the night; specialist copy says the task totals include the
   specialty; task previews show effective capped yields; the help text explains
   ship acquisition and the fleet accounting; improvement glyphs are hidden from
   accessible names.
4. **Strengthen accessibility where it affects operability.** Focus is routed
   into dialogs and views; backgrounds are inert; Escape closes help and restart
   confirmations but not mandatory night/upgrade dialogs; unavailable tasks are
   focusable `aria-disabled` controls with a visible reason and a status notice.
5. **Preserve existing saves.** `nightsLit` is optional in the save schema; an
   old save loads with `nightsLit = null`; Night-6 mend/watch assignments are
   cleared on load; the save version does not break. A legacy null re-save was
   found to fail the integer check and was fixed at `5e10da2`.

The following were considered and rejected or deferred:

- a hard steady-light requirement (adds constraint, not a new decision);
- light-dependent watch hope (pushes play toward a rigid tend+watch loop);
- stores upkeep, wall decay or a 16-store fleet (tightness without expression);
- more nights, upgrades, resources or a new subsystem (expansion without
  necessity);
- procedural threats (destroys the authored preparation and the readable
  forecast relationship);
- a mandatory explicit provisioning decision on Night 6 (would add a
  last-minute mechanic; the fleet watch already gives the finale a deliberate
  third assignment and the delivery accounting makes the cost visible).

## What changed in play

The candidate was exercised through the managed runtime and through real
Chrome. The managed evidence was recaptured at the final gameplay commit
`c09565b` (evidence `18cb573`).

**Managed light journey.** Night 1 salvage/forage/tend; Night 2 mend/tend/watch
with Brass Lens; Night 3 salvage/forage/tend; Night 4 mend/tend/watch with Spare
Cask; Night 5 salvage/forage/tend; Night 6 forage/tend/fleet watch.

- Night 6 exposed mend as focusable but unavailable: “The fleet is already in
  sight; the wall must hold as it is.” The reason is in the accessible name and
  the status notice, and the threat preview says the wall cannot be mended. The
  weather watch was gone; the fleet watch was offered and labelled
  “Ceremonial · no effect.” The Tomorrow panel said “The fleet is here.”
- The Night-6 report stated: “The keep gives them 14 stores; 0 remain. 3 fleet
  ships saved.” The fleet's total was 5 ships after the ship night.
- **The Light Holds**: 5 ships, 11 hope, 0 stores, 3 wall, 3 oil; Brass Lens and
  Spare Cask; 6/6 nights lit; 14 provisions delivered, 0 remain.
- The ending prose reflected the thin stores and the full ship answer.

**Managed dark journey.** The same first five nights, then Night 6
forage/salvage/fleet watch with no keeper tending the beacon.

- **The Long Dark**: 2 ships, 7 hope, 14 stores left, 3 wall, 5 oil; 5/6 nights
  lit. The dark prose said the stores were full and no one came to eat them.
  Leaving the light dark remained an available, intelligible choice; the fleet
  watch moved no stores.

**Chrome comparison.** A Shutters+Cellar light path ended with 3 ships, 11 hope,
3 stores, 4 wall and 1 oil, with 3 provisions remaining. It produced a different
ending recap and prose from the Lens+Cask path. The improvement-timing and
capped-yield copy was visible; the trait text said the task totals include the
specialty.

## Accessibility and persistence evidence

Real Chrome execution at 1280x800 and 740x360 established:

- initial focus lands on Begin the watch; Enter activates it;
- after starting, focus lands on the first task; Enter selects it and focus
  returns to the task; `aria-pressed` is true;
- an unavailable task is focusable and exposes `aria-disabled`, its reason in
  the accessible name/title, and a visible status notice when activated;
- committing opens the night report, sets the game background inert and moves
  focus to the dawn action;
- Escape closes How to Play and the restart confirmation, but does not close
  the mandatory night report;
- the dawn action remains inside a 740x360 viewport, with a scrollable night
  card and a sticky footer;
- local storage survives a real Chrome process restart: a Night-2 save was
  restored to Night 2 with the same resources;
- a legacy save without `nightsLit` loads, re-saves and reloads at Night 2 with
  `nightsLit = null`, after the `5e10da2` fix.

Managed playtest windows remain isolated by design. The cross-process result is
ordinary-browser evidence, not managed-window evidence. No human accessibility
audit, screen-reader pass or audible verification is claimed.

## Baseline versus candidate

| Dimension | Baseline `367bc57` | Candidate `c09565b` |
| --- | --- | --- |
| First-play discovery | Fresh agent found role, tend slot and tradeoffs; both watches light | Same core discovery; fleet lock does not change the opening |
| Second-play mastery | Solved schedule; improvements as insurance; identical ending text | Still a mastery path, but the final repair is closed and the ending distinguishes paths |
| Constant/near-constant plan | Variant B wins under all six pairs | B invalid; wall/hope must be settled by Night 5 |
| Final-night decision | Tend plus mend/watch repair; third keeper often decorative | Tend/forage/salvage/fleet watch; stores and light are the question; third keeper can watch |
| Fleet accounting | 14-store need then consumption; easy to read as failure | Delivered/remaining explicit in report and recap |
| Upgrades | Same B with all pairs; patch-the-tightest-resource | Same pair breadth, but timing and effective yields are clearer; Cellar/lens trade-off remains |
| Forecast | Dead after the first read; hope action | Unchanged (not part of this refinement); still a hope action |
| Ending | Same prose for different states | State-specific prose; improvements, nights lit, provisions |
| Accessibility | Focus loss, no Escape, disabled tasks skipped, background reachable | Focus routing, inert backgrounds, Escape on cancellable dialogs, focusable disabled reasons |
| Persistence | In-window continue; cross-process unverified | Chrome process restart passes; legacy save round-trip passes |
| Tests | 12 | 13 including fleet lock and legacy-null round-trip |

The candidate does **not** establish that Lantern Keep now has several
mechanically distinct stewardship builds. It establishes that the most
egregious final-repair loophole is closed, that the finale and closing account
answer the player's actual state, and that the previously documented
presentation and accessibility defects that affected operability are repaired.
The authored weather, the task grammar and the improvement cadence remain the
same. A second watch can still converge on a reliable rotation.

## Final independent review

The retained candidate received independent experiential and engineering
reviews after the fleet-night lock, closing account and accessibility changes.
The experiential critic played two complete managed watches; the engineering
critic reviewed `9a5597e`, `5e10da2` and `a15ac8f`, with targeted probes. Their
consequential findings were reconciled in `c09565b`, and the managed evidence
was recaptured at `18cb573`.

### Experiential review

The critic played two complete six-night watches:

| Run | Plan shape | Result |
| --- | --- | --- |
| 1 | Tend/forage/watch opening; mend before Wreckers; salvage for oil; forage on the fleet night | **A Dim Mercy** — 6/6 lit, 3 ships, 7 hope, 0 stores, 2 wall, 4 oil; 12 delivered / 0 remain |
| 2 | Tend every night; mend on Nights 2 and 5; forage to 14 stores; fleet watch on Night 6 | **The Light Holds** — 6/6 lit, 5 ships, 12 hope, 1 store, 3 wall, 2 oil; 14 delivered / 1 remain |

The two endings felt genuinely different. The “two ships turn for the far
port, looking for a meal” line in A Dim Mercy was the strongest moment; “Every
hull that could answer did” felt earned after provisioning from Night 1. The
closing account was the refinement's strongest part.

The critic's consequential findings and dispositions:

1. **The best ending tolerates a mostly dark watch.** Reachable best endings
   with 3/6 or 4/6 lit nights had equal or better counted resources than the
   all-lit path, and a 4/6-lit ending rendered “No one had to be told to keep
   the light” next to the late-light acknowledgment. **Disposition:** the light
   gate was reconsidered and rejected. A 4+ lit requirement would remove some
   dark strategies and add a final check without creating a new decision; the
   late light remains a deliberate expression of what the light is for. The
   light ending now uses the subtitle “Kept when it mattered.” and never uses
   the steady-watch hope line when `nightsLit < 6`. Tests cover the late light
   and the lit-but-zero-hope dark variant.
2. **The fleet lock improves the finale but mostly by restriction.** The critic
   would keep the lock; the final night is a provisioning audit rather than a
   new decision. **Disposition:** retained. The lock closes the final repair and
   forces wall and hope to be settled by Night 5; the drama is in the preceding
   nights. This is accepted as the intended shape, not claimed as a new
   final-night mechanic.
3. **The fleet watch is a mechanically unearned no-op.** It is strictly
   dominated by forage or salvage when those are useful and “The fleet is
   counted” implied an effect it did not have. **Disposition:** retained as a
   deliberately ceremonial action and relabelled “Ceremonial · no effect” in
   the task, yield preview and help. It is the third assignment that lets a
   player commit a dark final night under the lock; removing it would remove the
   dark choice, and giving it a resource effect would make it another mandatory
   task.
4. **Night 6 still said “Tomorrow — Unknown — Sena can see it.”** **Disposition:**
   fixed. The final board says “The fleet is here / The light and the stores are
   the whole of it.”
5. **A Dim Mercy joined shortcomings with commas** (“hope, provisions”).
   **Disposition:** fixed with an “and” list formatter.
6. **The remaining presentation limitations** are small task text, help only
   from the title, no undo after commit, and no human accessibility audit. These
   remain explicit limits; none is a mechanical defect.

The critic also reported managed-interface selector/testId and coordinate-click
oddities. These are harness behavior, not confirmed game defects; the same
buttons work through ordinary selector clicks and keyboard activation in the
Chrome checks.

A targeted closure check at `c09565b` confirmed the five named issues closed and
found no new blocker. The late-light ending was reproduced at 4/6 lit and read
consistently. The Night-6 section heading remains literally “Tomorrow,” now
followed by “The fleet is here”; the misleading invitation is gone. Small task
text, help only on the title, no undo after commit and the absence of a human
audit remain explicit limits.

### Engineering review

The engineering critic's findings and dispositions:

1. **Blocker: a legacy save without `nightsLit` loaded once, then became
   unreadable after re-saving** because `null` failed the integer check at
   `9a5597e`. **Disposition:** fixed at `5e10da2`; a real Chrome profile loaded,
   re-saved and reloaded the legacy save at Night 2 with `nightsLit = null`.
2. **Dark ending prose/subtitle/lighthouse contradicted a lit-but-zero-hope
   state, and early endings described a fleet that had not arrived.**
   **Disposition:** `endingFor` now branches on `beaconLit` and `lastNight.night`;
   the subtitle, reason, text and lighthouse rendering distinguish an early
   ending, a lit-but-empty keep and a dark fleet night. Tests cover all three.
3. **Old Night-6 day mend/watch assignments were silently cleared.**
   **Disposition:** the migration now adds a visible “The fleet night rules
   changed…” notice to the keeper's log; old `Improvement:` log entries are
   labelled “Dawn”; a legacy Night-6 fixture is tested.
4. **A crafted save could bypass resource prerequisites.** **Disposition:** day
   saves now reject tend at zero oil and mend below two timber or at the wall
   cap; night/upgrade/ending saves keep their historical assignments. Tests
   cover the two named cases.
5. **`nightsLit` could be spoofed above the current night or overflow to an
   unsavable 7.** **Disposition:** saves reject `nightsLit > night` and the
   increment clamps at 6; tests cover the impossible save.
6. **State-specific prose defects:** zero stores said “nearly empty,” the dim
   ending said “the fleet makes do” even when fully provisioned, and the dim
   text could double-space. **Disposition:** fixed; the fleet event is neutral
   when supplied, the final ship event says “fleet ships,” and the dim reason
   uses natural list grammar.
7. **Test coverage was narrower than the claims.** **Disposition:** the existing
   13 tests now assert the documented best-path values, forced Night-6
   mend/watch no-ops, unlit `provisions: null`, the empty-store note, the
   impossible `nightsLit`, infeasible day saves, the legacy Night-6 migration,
   late-light prose and the early/lit-dark variants. The suite remains 13
   test blocks; the assertions are substantially broader.
8. **Remaining minor issues:** the save schema stays at version 1 despite new
   fields; local save strings are rendered as HTML (a crafted local-save
   self-XSS surface); `savedShips` and `provisions` are not bounded; small task
   text, help only on the title, and no undo remain. These are recorded as
   limits rather than expanded in this bounded refinement.

### Review verdict

Both critics found the candidate preferable to the preserved baseline, with
named fixes. The fixes are implemented at `c09565b`; the evidence was
recaptured at `18cb573`; the suite passes 13/13; the managed light journey
(5 ships, 11 hope, 0 stores, 3 wall, 3 oil, 6/6 lit, 14/0 provisions) and dark
journey (2 ships, 7 hope, 14 stores, 3 wall, 5 oil, 5/6 lit) still hold.

Targeted closure checks then re-ran the named findings at `18cb573`:

- the experiential check reproduced the 4/6-lit ending and confirmed the
  late-light prose, Night-6 panel, fleet-watch label, Dim grammar and Long Storm
  preview fixes, with no new blocker;
- the engineering check re-ran the suite (13/13), confirmed the legacy save,
  ending prose, migration notice, feasibility, `nightsLit` bound, prose and
  evidence fixes, and returned **retain as-is** with no new blocker.

The engineering check noted non-blocking residuals: an unlit fleet night with
hope already at zero names hope rather than the dark beacon; one dark-ending
fixture omits `lastNight.night: 6` and therefore exercises the early branch; the
keeper's log and ships delta remain generic; the README still says “At nights 2
and 4” in one place; and schema hardening/versioning remains partial. None
changes a gameplay outcome, save compatibility or the retained candidate. The
final candidate is agent-qualified, not human-qualified.

## Sensemaking retrieval and application

The semantic CLI was available and used, resolving the Episode 21 limitation.
The supported command was:

```text
python -m sensemaking_skills.cli semantic workspace-query
  --repo H:\GithubRepositories\ohmygame-dev
  --ref f65b1423d2311ca88f494704810617f951b423db
  --operation search --query-text "<question>" --limit N --json
```

CLI version: `1.0.0rc5.dev0`. The derived index was
`C:\Users\Admin\AppData\Local\sensemaking-skills\index\a8c07ea665454562\f65b1423d2311ca88f494704810617f951b423db.sqlite`,
built from the committed revision. The query reported
`semantic_truth_established: false`, `action_authorized: false`, and that
declared authorities and authored edges are source claims, not verified truth.

The first query for “strategic expressiveness dominant repeatable plan
culmination” returned:

- `lesson:dominant-repeatable-plan-needs-a-binding-constraint`
  (`declared`) — the binding-constraint diagnosis;
- `lesson:culmination-needs-a-decision-not-only-a-check` (`declared`) — the
  finale should decide, not only confirm;
- `lesson:build-capability-needs-opportunity-and-choice` (`declared`) — the
  capability/opportunity/choice/consequence structure;
- `observation:ep21-independent-review-balance-revision` (`observed`) — the
  remaining regular schedule;
- `lesson:investigation-needs-temporal-opportunity` (`declared`) — context for
  the managed-session limits.

The second query for “presentation accessibility save persistence focus
disabled” returned `observation:ep21-save-and-presentation-defects`,
`lesson:presentation-constraints-are-gameplay-constraints` and
`lesson:persistence-validation-needs-cross-field-invariants`.

**Application judgments.**

- **Applied:** the dominance lesson directly motivated the search for a
  near-constant winning policy; the systems investigator found B and the final
  repair. The culmination lesson supported making the fleet night a
  provisioning decision and reporting the delivery. The presentation lesson
  supported the closing account and the accessibility work. The persistence
  lesson supported the cross-field and legacy-save checks.
- **Adapted:** the Atlas-derived capability/opportunity/choice structure became
  a question about whether a legal light path was a meaningful stewardship
  alternative, not a build capability. The temporal-opportunity lesson was
  adapted to the managed session's expiry and the decision to reopen rather
  than claim continuity.
- **Rejected:** Atlas combat, Saga, Stability, composition and Godot-specific
  evidence were not imported. The Episode 21 recommendation to add a mid-run
  decision shape was re-evaluated; the fleet lock was smaller and addressed the
  actual final-repair mechanism.
- **Extended:** the new claims distinguish feasible strategic breadth from
  expressive alternatives, and identify the final-night repair as a mechanism
  that can collapse deferred pressure.

The retrieval was lexical (`search_mode: ranked_lexical_tokens_any`), not a
semantic similarity judgment. A hit is a discovery candidate, not verified
applicability. The applicability judgments above are the agent's, and they are
recorded as such.

**Formal validation.** The supported command

```text
python -m sensemaking_skills.cli semantic knowledge-proposal-check
  --repo H:\GithubRepositories\ohmygame-dev
  --proposal H:\GithubRepositories\ohmygame-dev\.sensemaking\knowledge\systemic-game-development.json
  --json
```

returned `SEMANTIC_KNOWLEDGE_PROPOSAL_VALID`: `valid: true`, 30 claims checked,
60 relations checked, 6 existing cross-pack endpoints checked, 0 affected
incoming relations, all local evidence paths resolved, and
`semantic_truth_established: false`. The check validates the authored schema,
paths and relation endpoints; it does not establish semantic truth, owner intent
or behavioral correctness. The pack now holds 30 claims and 60 relations
(17 observed, 13 declared). This resolves the Episode 21 limitation in which the
formal proposal check was not run.

### Fresh beneficiary applicability check

A fresh beneficiary then read the pilot, the 29-claim pack, both receipts,
`DESIGN.md` and `README.md`, and used the semantic CLI at `27dfa58f`. It found
seven of the eight Episode 22 claims sound at their stated scope, and the
final-review observation overbroad on commit coverage: the exhaustive reviews
covered `9a5597e`/`5e10da2`/`a15ac8f`, while only targeted closure checks
covered `c09565b`. The final-review claim is narrowed accordingly.

It recommended a **bounded evolution decision**, not a standing AGE v1 program:

- gate the decision with one human playthrough and accessibility check of the
  current candidate;
- if that confirms the expression gap is player-facing, build one
  second-coast/threat-grammar slice that preserves the six-night, authored,
  no-combat identity;
- keep “light continuity consequences” as an explicit hypothesis, not a
  premise;
- do not add nights, resources, upgrades, meta-progression or procedural
  content.

It identified the unresolved owner intent — one complete authored journey plus
mastery replay versus multiple meaningful stewardship expressions — as the
claim that most changes the recommendation. The design documents currently say
the former; the tagline and governing question imply the latter. That question
is recorded as an open owner-intent boundary for the evolution mission, not
decided here.

## Methodological understanding

Episode 22 supports three bounded additions and one correction:

1. **Strategic expressiveness is relational, not a path count.** A game can
   have millions of legal winning paths and still have one salient skeleton.
   The relevant evidence is whether different coherent priorities encounter
   contextual constraints that change earlier commitments, risk, upgrade value
   and the meaning of the ending. Feasible, legible and attractive alternatives
   are separate. This is a diagnostic, not a design law; a deterministic puzzle
   may legitimately have one solution.
2. **A universal final repair can collapse deferred pressure.** Binding ending
   thresholds are not enough if one final turn can satisfy several neglected
   obligations. The design must change what can be deferred and when it must be
   settled. A ceremonial no-op alternative can preserve a deliberate dark or
   opt-out choice while closing the repair loophole.
3. **Finite authored games can value mastery without replay diversity.** A
   second watch that becomes a victory lap is not automatically a failure for a
   one-journey game. Discovery value, mastery value, expressive value and
   replay value are different claims. If the game promises replayability or
   multiple stewardship expressions, the second watch must expose a different
   meaningful priority, not merely different insurance.
4. **The Episode 21 “constant plan fails” conclusion was scope-limited.** It was
   true for the tested constant loop, not for every constant arrangement plus a
   final repair. This is a correction to the claim's scope, not a refutation of
   the binding-constraint lesson.

The new claims remain **declared** or **observed**, not semantic truth. The
counts are engine-level at one revision; the fresh-player and critic reports
are agent evidence; no human comprehension, enjoyment or accessibility
qualification was measured.

## OhMyGame capabilities and limits

Reused without product changes:

- project registration and the managed desktop runtime;
- static Web preview and `game_use` open/inspect/act/capture;
- semantic/selector clicks, waits, screenshots and page snapshots;
- local save through the game's own storage;
- the conversation-scoped managed playtest window.

The managed bridge again demonstrated that a `game_use` session can expire
between work periods. The bridge recovered by reopening the project; the
expired session was not treated as a game defect. The managed runtime remained
unable to establish physical keyboard or screen-reader behavior in this
episode, so those checks were run in real Chrome and reported separately.

No OhMyGame product code change was warranted. The durable OhMyGame outcome is
the Episode 22 pilot, the extended knowledge pack, the receipts and the
documentation index entry. This keeps infrastructure work from displacing the
game refinement.

## Limits

- Both fresh-player watches reached the best ending. There is no observed
  first-play failure, mixed ending or recovery journey from the fresh player.
- The fresh player and both final critics are agents. Their reports are not
  human playtesting, human comprehension or human accessibility evidence.
- The managed candidate journeys are two agent journeys at 1280x800. The
  browser journeys and accessibility checks are separate Chrome evidence.
- The final managed evidence is at `18cb573` (gameplay `c09565b`). The
  late-light and early/lit-dark ending variants are covered by tests, not by
  the four managed captures.
- The systems counts come from a validated reimplementation, not the shipped
  engine for the exhaustive enumeration; the 19,432-resolution validation and
  the shipped-engine journeys limit, but do not eliminate, implementation-drift
  risk.
- The forecast remains dead information after the first read. This episode
  deliberately did not fix it because the fleet lock and the closing account
  were the stronger, smaller responsibilities; the forecast is a candidate for
  a later evolution, not a mandatory refinement.
- The authored weather order is fixed. A second watch can still converge on a
  reliable rotation; the refinement does not claim build diversity.
- Focus is routed into dialogs and the background is inert; an explicit Tab
  loop within the dialog was not implemented, so focus can still leave the page
  to browser chrome. No human keyboard or screen-reader audit was performed.
- No audible verification, human accessibility audit or release qualification.
- The game is a local playable candidate, not a public release.

## Next frontier

**Autonomous Game Evolution v1** is the strongest next responsibility. The
refinement has made the existing game more coherent; the next question is what
Lantern Keep should become, not how to polish the same six nights again.

The most consequential opportunity is not more content. It is a **deeper
stewardship trajectory**: a small number of authored situations in which the
player's interpretation of stewardship (the light, the survivors, the keep, the
fleet) changes what they prepare for and what they are willing to sacrifice,
without turning the game into a combat RPG or a procedural sandbox.

The evidence supports a **bounded evolution decision**, not a standing program.
The strongest specific candidate is **one second authored coast/scenario with a
different threat grammar**, gated by a human playtest and accessibility check of
the current candidate. If that check confirms the expression gap is
player-facing, the slice should preserve the six-night, authored, no-combat
identity and should treat “light continuity consequences” as an explicit
hypothesis to test, not a premise. An explicit ledger of what the light cost the
coast is a smaller variant of the same question. It should not start by adding
nights, resources, upgrades, meta-progression or procedural content.

A second credible direction is **deliberate preservation**: keep Lantern Keep
as a small complete game and build the next game where the same creative and
evidence discipline can be applied to a different experiential question.

The evolution decision should compare:

- a deeper stewardship simulation with a few new contextual pressures;
- a different authored journey or a small campaign of distinct watches;
- a richer relationship with the coast and the fleet through state-specific
  events and endings;
- preserving Lantern Keep and constructing another game.

The unresolved owner-intent question is whether Lantern Keep is meant to be
**one complete authored journey plus mastery replay** or a game that delivers
**multiple meaningful stewardship expressions**. The design documents currently
say the former; the tagline and governing question imply the latter. That
question should be answered before a second scenario is treated as a committed
direction. The selection should turn on what would change the player's
relationship with the responsibility of keeping the light, and on whether the
existing game's finite scope is already its strongest expression. That is a
strategic creative decision, not an automatic continuation of refinement.

## Artifacts

- `docs/pilots/2026-11-30-autonomous-game-refinement-v1.md`
- `.sensemaking/knowledge/systemic-game-development.json` (30 claims, 60
  relations; 17 observed, 13 declared; semantic proposal check valid)
- `.sensemaking/receipts/2026-11-30-autonomous-game-refinement-v1.session.yaml`
- `.sensemaking/receipts/2026-11-30-autonomous-game-refinement-v1.query.yaml`
- Lantern Keep `H:\GithubRepositories\lantern-keep`: baseline tag
  `episode-21-baseline` at `367bc57`; refinement `refine/episode-22` at
  `18cb573`; candidate tag `episode-22-candidate`; candidate worktree
  `H:\GithubRepositories\lantern-keep-refine`; managed evidence `18cb573`;
  tests 13/13.
- Lantern Keep `docs/evidence/episode-22/` (fleet lock, fleet report, light and
  dark endings, provenance).
- OhMyGame Episode 22 documentation PR #45, merged at
  `9a58a08c2adbfe86c77feb056e2561ff48cf9b8b`; beneficiary follow-up PR
  recorded after merge.
