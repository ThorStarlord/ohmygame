# Episode 29 — Long-Horizon Autonomous Game Development v1

**Date:** 2026-12-02
**Status:** Episode 29. Two connected construction increments on one evolving
Atlas Midgard First Journey candidate: a restored Silent Archive reading room,
then the Archive's four fair copies arriving at the Ruined Causeway. The
candidate is local; canonical Atlas `main` is untouched. No human, ordinary-play
or canonical-adoption claim.

**OhMyGame:** `ThorStarlord/ohmygame`, `dev` at
`a6fb72597ad7d25ea2088e6138e24cbb2e4acdb6` (Episode 28 PRs #55/#56 merged).
**Atlas canonical:** `main`
`6aa20c8ea0a5bade61e39f634573d78309898cfb`; PR #96 `4787d53`; Episode 27
consolidation `3acbd12`; Episode 26 candidate `94ad1bb`.
**Episode 29 candidate:** `feat/episode-29-living-journey` at code tip
`71e03bb` (first increment `da9db62`; intermediates `e2cdbbf`, `78af1ad`),
docs pin `0b6a66b`, based on Episode 28
`49cb02d`/`ada60b2`, itself based on `6aa20c8e`.
**Preserved:** canonical Atlas `main`; PR #96 stack; Episode 27 consolidation;
Episode 26 candidate; Tide House; Lantern Keep; Cinder; Superhero; the composed
`integration/first-journey-development` candidate and `feat/first-journey-remembered-road`.

## Working foundation

The candidate is the Episode 28 living-continuity First Journey, not the older
First Journey draft stack. Episode 28 is based directly on canonical
`main@6aa20c8e` and contains the Causeway return visit. The composed integration
branch and stacked PR #96 combat/Core candidate were inspected and deliberately
preserved separately: they add a large equipment/preparation surface and their
own unverified qualification boundary, and the selected Archive/Causeway
relationship does not require them. The Episode 27 PartyCoverage consolidation
remains preserved on its draft-stack base. Nothing was blindly merged, rebased or
cherry-picked. The remembered-road candidate's optional F1 reading was not
adopted; the reading room and copyist are newly constructed on the Episode 28
foundation.

## Trajectory

Lantern Vale should increasingly feel like one inhabited region whose restored
places become ordinary practices that circulate:

- the **Causeway** moves people, provisions and copies;
- the **Silent Archive** turns recovered memory into usable knowledge and fair
  copies;
- the copies travel the restored route;
- **Infinite Hunger / Mossbell** remains the next place where subsistence and
  ordinary provision could complete the circuit.

Episode 29 develops the Archive's present practice and then the copies'
destination. It does not add another Saga or a generalized economy.

## First increment — the Archive reading room

After the Silent Archive's own History is real, a warm reading room appears in
the Archive hub: a working table, two readers, a lamp, a public account board,
shelves, paper and a wrapped stack of fair copies. The reader and copyist work by
lamplight; a hand and pen move across the table. `L` reads the public account:

> "The Archive did not survive because one person remembered it. It survived
> because its readers kept making copies."

With both Sagas remembered, the margin note reads:

> "Four fair copies for the crossing. The Waykeepers asked for the road account
> first."

Sigrid and Eira speak only with their individual shared Archive History. A
strained Archive Hearth rations the lamps; Chronos hides the room. The reading is
optional and repeatable and writes no profile state.

**Fresh-player session.** A delegated fresh-player agent with a prepared save
(both Sagas) found the reading room, read the public account, and understood
the four copies for the crossing. It called the account and the two companion
lines the only moments with a voice. It then found the hub otherwise dark and
inert, could not read the tiny consequence-post label, found the HUD still said
"Clear both wings to converge," had to discover travel by accident (V alone did
nothing; V-then-L eventually reached Larkspur), and said it would not return to
the Archive hub on that evidence. It was interested in Larkspur's Morning
Circuit and would return there. This is agent evidence, not human evidence.

The session changed the second responsibility. The open question was no longer
"what does the Archive say?" but "where do the four copies go?" The session also
exposed concrete obstructions: the invisible travel affordance and the stale
completion-blind Archive instructions.

## Second increment — the copies arrive

When both Sagas are remembered, a copyist from the Archive appears at the
Ruined Causeway beside the blue-covered Archive load: a blue pennant, a
satchel, a small desk, wrapped fair copies and a delivery note. `L` reads:

> "Four copies came over the crossing: the road account, the shelter list, the
> Archive index, and one for the readers at the crossing. The Waykeeper asked
> for the road account first."

Sigrid and Eira speak only with their individual shared Archive History. A
strained Archive Hearth adds "The last dry set until the Hearth is steady
again." Chronos hides the copyist. The copyist is not another logistics choice;
the Causeway already has the Waykeeper's loaded/carry question. The second
increment uses delivery, reading and the movement of copies — a different
grammar — to turn two Saga completions into one route.

**Supporting repairs.** The first session's concrete obstructions were addressed
where they block this relationship:

- every `SagaTravelArea` now builds a visible world sign (`V | DESTINATION`);
- the restored Archive hub's instruction line becomes "Silent Archive |
  Restored | Reading room at the hub" instead of the stale clear-both-wings
  line;
- the Causeway reader is placed away from the Hearth/travel centers, and the
  Causeway evidence avoids the travel-prompt overlap.

The P/F1/companion-key behavior and the Larkspur Morning Circuit's response to L
were recorded as instrument/surrounding-game limitations, not repaired here.

## What actually happened

- **Archive smoke:** `EP29_ARCHIVE_READING_OK`; seven rendered prepared-state
  captures.
- **Causeway copy-arrival smoke:** `EP29_CAUSEWAY_COPIES_OK`; six rendered
  captures.
- **Focused regressions:** Episode 28 return visit, world consequences,
  first-playable scene, First Journey route topology, Chronos scene and
  companion roster authority all pass. The input-driven First Journey bot
  playthrough passes.
- **Full exact-head verifier:** `VERIFY_OK` at the final code tip `71e03bb` with a clean worktree, on Godot 4.7.2; both Episode 29 smokes, the Episode 28 smoke and the full existing suite passed. `VERIFY_OK` was also obtained at `78af1ad` before the final staging repairs. Pre-existing engine warnings/leaks did not change the terminal result.
- **Second fresh-player session:** a second delegated agent started at the
  Causeway on `e2cdbbf`, saw the copyist, blue pennant, satchel and
  `ARCHIVE COPIES` load, read the Waykeeper's two-load question and chose
  "Archive copies first." It did not read the delivery note: L worked for the
  Waykeeper's two presses and then stopped responding to later L prompts
  (Copyist, Larkspur). The smoke and rendered harness do open the note, so this
  is recorded as bridge input friction, not a proven game defect. The travel
  signs were visible and V eventually worked near the Larkspur sign. Larkspur's
  Morning Circuit stayed 0/6 and its grey-box presentation broke momentum; that
  is surrounding-game/instrument evidence, not this increment's design.
- **Independent creative criticism:** `COHERENT WITH CONDITIONS` at
  `e2cdbbf`: the two increments were one journey in fiction, but the copyist
  overlapped the Waykeeper, the visuals showed three copies while all text said
  four, the Archive source stack remained after delivery, and the reading panel
  clipped its longest states. The candidate separated the interaction volumes,
  made the copyist reflect the Waykeeper's session-local choice, added a fourth
  copy and removed the source stack after delivery, made the hub line
  delivery-aware, and fitted the panel. A re-check at `78af1ad` called the
  four-copy material set resolved and the panel mostly resolved, but found the
  blue load still visible after "archive copies first" and the copyist still
  staged away from it. The final `71e03bb` hides the load and its label
  explicitly on that choice, moves the copyist to a lane-edge desk with accurate
  wording, and tests both branches; a final narrow re-check is pending.
- **Independent engineering criticism:** `SOUND WITH CONDITIONS` at `e2cdbbf`
  with no blocking defect. It reproduced the Waykeeper/copyist overlap (one L
  press drove both panels), the global Archive HUD replacement dropping combat
  instructions, travel signs advertising V in Chronos/locked routes, panel
  clipping, and the three-vs-four copy mismatch. The candidate fixed the HUD,
  signs, copies and panel; a residual overlap remained at `78af1ad` because the
  player body radius extended the effective ranges. The final `71e03bb` moves
  the copyist to 6.0 m separation and tests both choice branches. The final
  narrow re-check closed the residual overlap and the load/label condition:
  `SEPARATION=6.0166`, only one interaction at the former double-trigger point,
  the archive-first load and label hidden, the crossing-first load present, and
  the panel at 430–679px with F1 clear. Updated verdict: **SOUND**, pending the
  full verifier record for the final commit (now `VERIFY_OK` at `71e03bb`).
- **Final creative re-check** at `71e03bb` passed all three narrow items: the
  camp-choice visual contradiction, the staging text and the panel fit. The
  copyist now feels part of the camp choice at the prototype bar — the load
  disappears, the prompt/note change with the same choice, and the desk is
  staged at the lane's edge. It remains read-only and capsule-static, and the
  900px/12px card is still large, but no blocking issue remains.

## What the increments establish

- The Archive's restoration now has a present-day practice, not only a label.
- The Causeway's blue load has a source (the Archive's four fair copies) and a
  visible destination (the copyist at the crossing).
- The relationship is authored from existing History and Hearth state; it adds
  no profile field, service, reward, quest or persistence.
- The travel signs and completion-aware instructions respond to an actual
  fresh-player obstruction.
- The two increments use different place-grammars: reading/copying at the
  Archive, delivery/route at the Causeway.

## What they do not establish

- No human readability, attachment, enjoyment, accessibility or ordinary-play
  recognition.
- The fresh-player session was prepared-state and did not reach the second
  increment.
- No claim that the four-copies relationship is noticed without reading both
  panels.
- The readers and copyist are capsules; only the hand/pen moves.
- The Archive hub remains a sparse grey platform; the room is a warm authored
  alcove.
- No audio, production animation, canonical adoption or release readiness.

## Next frontier

The strongest immediate responsibility is **actualizing Larkspur's Morning
Circuit**. The first fresh player found the six-stop civic premise the most
promising thing in the build and said they would return to it, but L produced no
visible change and the counter stayed 0/6; the second player also found it
promising but inert. That is a concrete obstruction and a development
opportunity at the region's hub — the place where Causeway messages, Archive
copies and ordinary civic life could meet. **Infinite Hunger / Mossbell ordinary
provision** remains the next regional completion after that, closing the
Causeway–Archive–Mossbell circulation. Human qualification remains separate.

## Provenance

- **Atlas:** `feat/episode-29-living-journey` at code tip `71e03bb` (first
  increment `da9db62`; intermediates `e2cdbbf`, `78af1ad`; docs pin `0b6a66b`), based on Episode 28
  `ada60b2`/`49cb02d` and canonical `6aa20c8e`.
  `docs/implementation/episode-29-archive-reading.md`,
  `...-causeway-copies.md`; `docs/assets/ep29-archive-reading/` (seven captures,
  evidence log, manifest); `docs/assets/ep29-causeway-copies/` (six captures,
  evidence log, manifest); `docs/assets/ep29-fresh-player/` (first fresh-player
  session). Local review/player worktrees are investigation instruments.
- **Preserved:** canonical Atlas `main`; PR #96 `4787d53`; Episode 27 `3acbd12`;
  Episode 26 `94ad1bb`; Tide House `541fa7cd`/`ad31296f`/`2429582`; Lantern Keep
  `18cb573`; Cinder `b4f0caa`/`6a9cceb`; Superhero #355/#363/#364;
  `integration/first-journey-development` and `feat/first-journey-remembered-road`.

## Decision trace

| Decision | Alternatives | Warrant | Outcome |
| --- | --- | --- | --- |
| Use Episode 28 as the working foundation | Compose the draft combat/Core stack; start from integration branch | Episode 28 is canonical-main-based and already contains the living Causeway; the draft stack is large and unverified; the selected relationship needs no combat/Core surface | Selected |
| Develop the Archive first | Causeway polish; Larkspur circuit; companion biography | Archive has authoritative present-practice direction and no current people; the blue load had no source | Selected |
| Make the Archive grammar reading/copying, not another choice | Two-worker crate question | Avoid repeating Episode 28's logistics grammar; the Archive's identity is knowledge/interpretation | Selected |
| Add the copies-at-Causeway increment | More Archive content; F1 recap; Larkspur circuit repair | The first session's open question was where the copies go; the Causeway blue load already exists; the second gives it destination | Selected |
| Address travel signs and stale instructions | Leave as surrounding-game limitations | The fresh player nearly concluded travel was broken and saw a stale objective; both block the cross-Saga relationship | Selected as supporting repairs |
| No new persistence/reward | Currency, quest, copy counter | Continuity is the value; no FOMO/first-clear duplication | Selected |

## Stop reason

The bounded mission is complete. One coherent Atlas foundation was selected
(Episode 28, based on canonical `6aa20c8e`), the older draft stack and integration
candidate were preserved rather than forced in, and two consequence-connected
increments were constructed on the same candidate: the Archive reading room and
the Archive's four fair copies arriving at the Causeway. The first increment's
fresh-player session changed the second responsibility: the player understood
the four copies and left for Larkspur, so the second increment answered "where do
they go?" and added the travel signs and completion-aware instructions that the
session showed were missing. The copyist then became part of the camp's
session-local choice: the blue load disappears when the archive copies go first,
and the copyist's note reports the chosen priority. The final code tip
`71e03bb` passed the full exact-head verifier with a clean worktree; the evidence
manifests verify against committed blobs; independent creative and engineering
criticism closed their blocking conditions. Human, ordinary-play, audio,
production-animation and canonical-adoption claims remain outstanding.

## Claim ceiling

Two connected increments on one local Atlas candidate, seven plus six
prepared-state captures, two Episode 29 headless contracts, one full exact-head
verifier at the final code tip, two delegated fresh-player sessions (the second
did not read the delivery note because of bridge L friction), and independent
creative/engineering criticism. No human readability, attachment, enjoyment,
accessibility, ordinary-play recognition, audio, production animation, canonical
Atlas merge or publication.
