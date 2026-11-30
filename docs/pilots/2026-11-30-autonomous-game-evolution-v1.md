# Autonomous game evolution v1: The Cinder Coast

**Date:** 2026-11-30
**Status:** Episode 23. Owner intent resolved to **authored journey with
expressive stewardship**. The experimental second watch, **The Cinder Coast**,
is implemented at `0af0d9f8e526f2225da306346c9b518e6d87f1d5`; it is locally
playable, agent-exercised, and **deferred from definitive adoption** pending
human evaluation. The preserved Episode 22 candidate `18cb573` / gameplay
`c09565b` remains the default watch and is not replaced.

**OhMyGame:** `ThorStarlord/ohmygame`, `dev` at
`7b90b6c8958d33d10069d3219cdfb81f96f7ba9a` before this episode.
**Lantern Keep:** `H:\GithubRepositories\lantern-keep-evolution`, branch
`evolution/episode-23`; original repository at
`H:\GithubRepositories\lantern-keep` remains on the Episode 22 candidate.
**Atlas Midgard:** `5aab42d`; PR #96 draft `4787d53`; preserved.
**Superhero-Netorare-Parody:** #355/#363/#364; preserved.

## Resume point and owner decision

The latest repository boundary was the merged Episode 22 documentation at
`7b90b6c8` (PRs #45 and #46). No Episode 23 artifacts existed. The owner then
resolved the one-journey-versus-multiple-expressions question:

> Lantern Keep should preserve its finite authored experience while developing
> meaningful differences in how the player exercises stewardship. A complete
> authored journey, mastery through repeated play, different interpretations of
> stewardship and context-sensitive expression are complementary. The player is
> a keeper, not a hero. Mastery should involve understanding the consequences of
> one’s priorities, not discovering one universally correct schedule.

This is the authoritative creative direction for this episode. It is not
re-opened here.

## Trajectory comparison

| Trajectory | Case for it | Why it was not selected |
| --- | --- | --- |
| **A. Deliberate preservation** | The Episode 22 game is complete and tuned; no human evidence supports expanding it | Does not test the resolved “different interpretations” half of the identity |
| **B. Existing-journey deepening** | Smallest surface; choices could be added to the original six nights | Would modify the preserved candidate and still provide one context; risk of repeating the original skeleton with more prompts |
| **C. Contextual diversification** | Preserves the original while adding a second complete context; highest potential for different stewardship decisions | Larger surface; risks a reskin if the new context does not change relationships |

**Selection: C, bounded as one contrasting watch rather than a campaign.**
The second coast reuses the weather spine and the existing keeper/task/resource
grammar deliberately, so the comparison remains legible. It changes the social
and economic pressure: a wreckers’ toll, a watch-gated refugee boat, and a
choice-aware convoy ending. The original watch remains the default.

## Pre-construction critique

An independent trajectory/design critic was asked to challenge the concept
before construction. It agreed that contextual diversification was the strongest
trajectory, but rejected the first Cinder design as a remix with two universal
plans, a backwards toll reward, an optional watch, and endings that did not
remember the choices. The construction responded to the specific findings:

- **Paying the toll no longer grants hope.** The toll now spends 3 stores and
  leaves the wall alone; defying costs 2 stores and 1 wall but gains 2 hope.
- **Sena’s Night-4 watch now gates the refugee boat.** A watchless path records
  “No boat came out of the fog” and skips the refugee choice.
- **The ending remembers both choices.** The Cinder ending prose and recap name
  the toll choice and the refugee choice.
- **The choice preview, convoy language and watch label were aligned.**
- **Remaining critique not fully resolved:** the weather spine is reused, and
  the five upgrades still function mainly as insurance. The slice is a
  contrasting watch, not a wholly new threat deck or a build-diversity game.
  Those limits are stated in the design and evidence rather than hidden.

The critic preferred a smaller toll-only probe before adding the refugee chain.
The construction retained both choices because the toll alone did not create a
second stewardship orientation in the first design trial; the second choice is
the smallest addition that made a contrasting path (pay/take vs defy/send)
observable. This is a deliberate scope risk, bounded to one second watch rather
than a campaign.

## Construction

The candidate adds a scenario layer, not a campaign framework:

- `createGame(scenario)` defaults to `lantern`; `cinder` is the second watch.
- Scenario-specific threat sequences and ending copy; the same three keepers,
  tasks and resource vocabulary, six nights and final convoy grammar.
- **Night 2 — The Wreckers’ Toll:** pay 3 stores (wall left alone) or defy
  (stores -2 to the floor, wall -1, hope +2). The normal Wreckers event is
  replaced by the choice; the choice is made before the day, and the day board
  switches to a settled toll card.
- **Night 4 — A Ship in the Dark:** the ship night is unchanged, but its preview
  says Sena must keep watch to spot the refugee boat. Sena’s `senaWatched` sets
  `refugeesAvailable` at the Night-4 upgrade; another keeper’s watch does not.
  A pre-gate save with only `watchUsed` is migrated once so it does not silently
  lose the boat.
- **The Refugee Boat:** if available, take them in (2 stores, hope +3, wall +1),
  share (1 store, hope +1), or send them on (hope -2, which can end the watch).
  The Cinder Storm then resolves normally. The three options are a stores-for-
  hope-and-wall trade; the final rules do not give Take a storm discount.
- **Cinder hope:** the second watch has a hope maximum of 14 rather than 12, so
  the refugee and watch benefits have room to matter instead of being swallowed
  by the cap.
- **Night 6 — The Relief Convoy:** the same 14-store provisioning lock, fleet
  watch and best-ending thresholds; convoy language and a state-aware,
  choice-aware closing account.
- **Separate saves:** `lantern-keep-save-v1` remains the original key;
  `lantern-keep-cinder-v1` is the second watch. Cinder play does not overwrite
  the original key. Continuing an older Lantern save may rewrite that key with
  the current schema, so “untouched” means not clobbered by Cinder play, not
  byte-for-byte immutable.
- **Choice UI and copy:** a mandatory overlay with focus routing, inert
  background, focusable unavailable options, Escape that does not dismiss the
  choice, and keyboard activation. The choice is recorded in the log and the
  ending recap. The Cinder help uses convoy language, the Night report names the
  actual watcher, and the toll card resolves after the choice.
- **Tests:** 22 passing, including Cinder threat/choice flow, Sena-only
  watch-gated refugee availability, a full Cinder best path, comparative
  take/share/send outcomes, early-ending prose, pre-gate save migration,
  scenario saves, state-aware ending prose and old-save compatibility.

## Evidence exercised

**Managed Cinder journey (final code):** pay the toll; Brass Lens; Sena watches
on Night 4; take the refugees in; Root Cellar; Night 6 forage/tend/watch the
convoy.

- **The Channel Holds:** 5 ships, 12 hope, 2 stores, 3 wall, 2 oil; 6/6 lit;
  Brass Lens and Root Cellar; 14 convoy provisions delivered, 2 remain. The
  subtitle is “The channel holds. The keep made room.”
- The ending remembers: “The Cinder Crew took their toll and left the wall
  alone. The survivors stayed and put their backs into the wall.”
- The Night-6 board shows “The convoy is here,” “Watch the Convoy,” the
  14-store provisioning lock and the “3 convoy ships saved” report. The managed
  journey log records “The lower store is nearly empty” and “14 stores; 2
  remain.”
- Managed session: `e23c72f6-f40b-4efb-945a-1fe09ebc4808`, 1280x800.

**Chrome checks:** the original title keeps a second-coast link; the Cinder
title is separate; choice focus starts on “Pay the toll”; Escape leaves the
mandatory choice open; Tab/Enter selects “Defy them”; the choice resolves to
stores 7, hope 8, wall 0; Leave/Continue restores Night 2; the lantern and
cinder saves remain separate (`scenario: lantern` and `scenario: cinder`).
The Cinder save/continue test and a full browser path to the ending pass.

A second Chrome path defied the toll and sent the refugees on. It reached
**A Cinder Mercy** with 5 ships, 9 hope, 5 stores, 1 wall, 2 oil; 6/6 lit;
Brass Lens and Root Cellar; 14 delivered/5 remain. Its reason was “The convoy
came in short on the wall,” and its prose remembered both choices. This is a
different ending and resource profile from the pay/take path, not just a
different line of text.

**Evidence:** `docs/evidence/episode-23/` contains the title, both choices,
the settled toll day board, the Night-6 board, the pay/take state-aware ending
and the defy/send alternate ending; provenance is pinned to `0af0d9f`.

## Comparative consequences

A proportionate engine sample (12,000 seeded random legal runs per watch, same
method) found:

| Watch | Light | Dim | Dark |
| --- | --- | --- | --- |
| Original Lantern Keep | 1,537 / 12,000 (12.8%) | 5,641 | 4,822 |
| The Cinder Coast | 1,221 / 12,000 (10.2%) | 7,621 | 3,158 |

The Cinder Coast is harder, not merely different. Forced choice policies in the
same sample produced these light rates (the refugee choice only occurs on paths
where Sena watched Night 4):

| Wreckers / refugees | Light rate |
| --- | --- |
| Pay / take | 8.4% |
| Pay / share | 9.2% |
| Pay / send | 9.2% |
| Defy / take | 10.9% |
| Defy / share | 12.3% |
| Defy / send | 12.6% |

The choices are not equivalent. Paying preserves the wall but spends stores;
defying spends wall and stores for hope. Taking refugees costs stores but gives
hope and wall; sharing spends less for less hope; sending them on preserves
stores but risks hope. A representative comparative test gives Take 9 stores /
11 hope / 3 wall, Share 10 / 9 / 2, and Send 11 / 6 / 2 before the same day, so
no option is strictly dominated after the storm resolves normally. The watch
path gates content: a watchless Night 4 skips the refugee choice entirely, but
watchless light paths still exist, so “load-bearing” is a content and
route-robustness claim, not a best-ending requirement.

**Upgrade limitation.** Targeted plans show a watch path with pay/share or
defy/take can reach the light ending under all six upgrade pairs; a watchless
forage path reaches it under only 2–3 pairs. The five improvements therefore
remain mostly insurance, as in the original. The slice does not establish full
build diversity or upgrade-dependent stewardship identities. That is a
limitation of this bounded construction, not a claim.

## Preparation and attention, not light continuity

The Cinder Coast does **not** test continuous beacon lighting and imposes no
minimum-lit-night threshold. Lighting remains a per-night decision through oil,
ships, hope and the choices.

The one continuity-like relationship is legible and previewed: Sena’s Night-4
watch reveals the refugee boat. If Sena does not watch, the choice does not
occur and the log says “No boat came out of the fog.” That is a preparation and
attention gate, not a lit-count gate. The original Episode 22 light-continuity
hypothesis therefore remains untested; the Cinder evidence supports only the
narrower claim that a previewed preparation gate can make attention
consequential. It does not establish that continuous lighting is the right
design.

## Human qualification status

**Outstanding.** No human has played the Cinder Coast or the retained Episode 22
game in this episode. Agent play, browser checks and managed capture are not
human evidence. A standalone non-leading protocol is in
`H:\GithubRepositories\lantern-keep-evolution\docs\evidence\episode-23\human-evaluation.md`;
the summary follows.

1. Play one watch of the original Lantern Keep, then one of The Cinder Coast if
   time allows. Do not read the design or pilot first.
2. Think aloud: “What is each keeper for? What did you choose each day, and what
   did you expect? At the toll and refugee choices, what did you do and why?
   Did the Night-4 watch matter? What did the ending say about your run?”
3. Record first-minute understanding, the choices, final stats, ending, any
   confusion or perceived unfairness, time taken, device and input method.
4. Check keyboard-only operation, 1280x800 and 740x360 layout, reduced motion,
   mute/audio behavior, and screen-reader output if available.
5. Ask what they would change first and what they would preserve. Do not supply
   the “correct” choices or the best-ending thresholds before play.

Definitive adoption is deferred until that evidence exists. The original remains
the default regardless.

## Final creative disposition

**Retain the Cinder Coast as an experimental second watch; defer definitive
adoption; preserve the original Lantern Keep.** The candidate is locally
playable, separately saved, documented and evidenced. It tests contextual
stewardship with real choices, a Sena-gated refugee chain and a state-aware
ending, but it reuses the weather spine and does not yet make upgrades
choice-dependent. It is a contextual variant with choice consequences, not proof
that the expressive-stewardship identity is fully realized. It is not a
replacement for the Episode 22 candidate and is not publicly released.

## Independent final review

Three independent reviews were run against the candidate. Their findings were
reconciled before the final evidence capture.

**Experiential critic (two complete Cinder watches; original title only; read
the source only after play). Verdict: retain, revise.** The toll and the Sena
watch gate were consequential; the critic could plan around the gate but found
“may reveal” too soft, the toll’s “will not forget” line promised retaliation
that never came, hope capped before some benefits, the convoy watch was a dead
action, and both light paths shared one headline. Fixes: the preview and help
now say Sena **must** watch; the toll says the Crew “will leave their marks”;
Cinder hope is 14; the light ending has a choice-dependent subtitle; the convoy
watch remains explicitly ceremonial rather than gaining a hidden effect. The
critic did not play the original beyond its title, so the original-versus-Cinder
comparison remains framing-only.

**Engineering critic (final tree, 22 tests, old Episode 22 save probe). Verdict:
retain with named fixes.** It found the evidence package stale, Take strictly
dominating Share through a Take-only storm discount, undocumented hope and storm
changes, a pre-gate Cinder save that could silently lose the boat, overbroad
test claims, Cinder help/report/toll-card copy leaks, and an inaccurate
shortfall description. Fixes: the storm discount was removed and a comparative
Take/Share/Send test added; Cinder hope 14 and the normal storm are documented
and tested; pre-gate saves migrate `watchUsed` once; full-watch, early-ending and
ending-prose tests were added; help, watcher naming and the settled toll card
were fixed; the Defy detail now says “to the floor.” The evidence was recaptured
at `0af0d9f` and now matches the code.

**Fresh Sensemaking beneficiary (no prior context; read the pilot, knowledge
pack and candidate). Verdict: retain as an experiment, defer adoption, preserve
the original.** It judged the Cinder a real contextual variant with choice
consequences, not proof of full contextual strategic expression: the weather
spine, upgrades and final provisioning grammar are inherited, the choices are
pre-day resource conversions, and “load-bearing” watch means content-gating and
route robustness, not necessary for the best ending. It also found the ending
choice-aware but not state-aware and the choice history only type-validated.
Fixes: the ending now uses the state-specific Episode 22 prose plus the choice
recap and a choice-dependent subtitle; choice history is validated for known
IDs, correct nights, duplicates, availability and consistency with
`choiceResult`; early endings omit the no-boat line. The beneficiary advised
against moving directly to Cross-Genre v2 and put the human gate first.

**Not established:** human comprehension or enjoyment, accessibility, the
original-versus-Cinder experiential comparison, or that the choices express
different stewardship priorities rather than a stores/hope/wall trade. The
upgrades remain mostly insurance; the weather spine is reused.

## Limits

- Agent evidence only: no human playtest, human accessibility audit or audible
  verification.
- One managed Cinder path plus two Chrome paths; not exhaustive coverage of all
  choices, upgrades or failures. Other-keeper watch paths were exercised in
  tests, not managed captures.
- The Cinder Coast reuses the original weather spine; its new grammar is the
  toll, the Sena-gated refugee chain and the state-aware ending.
- The five upgrades remain insurance; the slice does not claim build diversity.
- The final code is `0af0d9f`; the managed capture, both choices, the settled
  toll board, the Night-6 board and both endings are pinned there. The evidence
  is agent-run and one path is managed, not a full traversal.
- The Cinder is experimental and deferred; the original is the default.
- Managed playtest windows remain isolated; save/continue, keyboard and
  alternate-ending checks were separate Chrome evidence.
- The local branch is not a public release or deployment.
- A defensive `renderChoice` fallback for an unreachable corrupted choice state
  was not added; `deserialize` rejects that shape.

## Next frontier

The immediate next frontier is **human qualification of the retained watches**,
not another construction episode. The Cinder is complete enough to evaluate,
and every claim about comprehension, enjoyment, stewardship interpretation and
accessibility is still agent evidence.

The subsequent frontier is conditional:

- If a human playthrough shows the toll/refugee choices are experienced as
  different stewardship priorities and the ending matches the path, revise the
  Cinder narrowly—make one choice structurally consequential (for example, an
  upgrade that becomes choice-dependent, or a choice that changes Night-5
  preparation or the convoy demand) and re-evaluate.
- If the choices read as cosmetic, the Sena gate is missed, or “send them on” is
  obviously optimal, defer the Cinder as a variant/experiment and then consider
  **Cross-Genre Autonomous Game Construction v2**.
- Cross-Genre v2 is therefore a candidate after the Cinder gate, not an
  implication of this episode. The fresh beneficiary explicitly advised against
  moving there immediately.

## Artifacts

- `H:\GithubRepositories\lantern-keep-evolution`: branch `evolution/episode-23`
  at final code `0af0d9f`; evidence and docs in the following commits.
- `docs/evidence/episode-23/` — title, both choices, settled toll board,
  Night-6 board, pay/take ending and defy/send ending.
- `H:\GithubRepositories\lantern-keep`: preserved Episode 22 candidate
  `18cb573` / `episode-22-candidate`.
- OhMyGame pilot, knowledge and receipts: recorded in the Episode 23 PR.
