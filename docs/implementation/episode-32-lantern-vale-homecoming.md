# Episode 32 — Lantern Vale Endures: Journey-Wide Homecoming

**Status:** candidate implementation on `feat/episode-32-lantern-vale-homecoming`, branched from Episode 31 documentation pin `f943079` (code `cdbda31`); Episode 32 code verified `VERIFY_OK` at `6d5e50d`. Not canonical, not published.

## Governing objective

Develop the existing First Journey into one coherent experience in which ordinary life, disruption, restoration, accumulated accomplishments, regional relationships, and culmination reinforce one another.

The selected construction is **playable homecoming composed with ordinary life**, realized at Larkspur's Hearth after the existing ending. It does not replace the ending or add completion authority.

## What the player-facing journey already was

The existing First Journey has a legitimate title, Begin/Continue, three Sagas, Hearth services, travel, companions, retry, History, a **LANTERN VALE ENDURES** epilogue, and a saved world that remains open. The title-to-ending actual-input bot completes it naturally.

But its critical path goes:

`Causeway → Silent Archive → Larkspur (travel only) → Mossbell Day (travel only) → Infinite Hunger → ending UI`

The optional Larkspur civic circuit and Mossbell ordinary/restoration work are bypassed. The ending is an informational overlay; after closing it the player remains in the Hunger arena. Nothing sends them into the ordinary life the ending claims. The four regional consequence markers exist in Larkspur, but the ending does not lead there.

## Travel boundary

**Finding:** no game-side travel gate defect was reproduced. With a legitimate profile whose `hearth.causeway_camp` has `service.regional_travel`, standing at Larkspur's `MossbellTravel` area at `(0, 0.9, 19)` produced `active=Player`, prompt `V | Travel to Mossbell`, and a successful scene change. Mossbell's `ReturnLarkspur` also worked.

**Disposition:** the fresh-player failure is best explained by approach/affordance/instrument positioning, not `_travel_available()` or Hearth authorization. The marker sat at the far south edge of Larkspur, its sign was easy to miss, and its 4×4 trigger did not cover the nearby approach. The Episode 32 candidate therefore:

- widens the Larkspur marker to a 7×3×5 trigger at `(0, 1.2, 18.5)`;
- adds a narrow pale-stone path from the Hearth approach to the marker;
- renames the guide sign `MOSSBELL MARKER`;
- adds invisible world bounds so the player cannot wander into the gray void at the diorama edge.

`_travel_available()`, the source Hearth, and `service.regional_travel` remain unchanged. Actual Larkspur→Mossbell and Mossbell→Larkspur travel is asserted in `smoke_ep32_homecoming.gd`.

## Selected creative relationship

The ordinary morning cart at Larkspur's Hearth already exists: bread, fire, child, elder, porter, steward, route slip, Archive request, and a cart. After the relevant Sagas, the cart becomes the place where the four regional competencies are **loaded together as ordinary work**:

- **Connection** — a Causeway route slip is on the cart;
- **Understanding** — the Archive request is a question, not the crossing copies;
- **Cooperation** — the porter, steward, cook, child and elder are already working;
- **Sustenance** — a Mossbell measure is marked, not heaped.

The player can **steady the measure while the porter lifts**, and can attempt a **second measure**; the porter sets it back. The cart settles. The Hearth card, the three-line road board, the state label and the second-measure result are separated in the shipped frame; the fixed camera and lower card remain limits. This is session-local; nothing is written.

The cart is not a new shipment system, economy, resource, or persistence layer. It reads existing `WorldConsequenceCatalog` state and the completed profile. The Archive item remains a request; the copies stay at the Causeway. No delivered shipment history or off-screen visit is invented.

## Culmination and completion

- **Existing completion authority is untouched.** `PrototypeJourneyStatus` still derives completion from authentic Saga mastery/History. No new flag, reward, boss, Saga, or required post-completion work.
- **Ending attribution** now requires shared History in all three Sagas for each named companion. A companion who shared only the final Saga is not credited with three communities.
- **The ending remains complete** with or without companions; solo falls back to “Guardian and the people of Lantern Vale.”
- **One optional button, “Walk the road home,”** returns to Larkspur's Hearth. “Continue exploring” and “Return to title” remain. A player who stops at the ending has legitimately completed the journey.
- **The homecoming is optional.** The player can observe, steady, attempt excess, read the board, travel to Mossbell's post-Hunger restoration, travel to the Silent Archive, or leave.
- **No compulsory attendance, recap, reward, maintenance, streak, or return-exclusive content.**

The ended text says “visit a Hearth” rather than “rest at a Hearth,” because the Larkspur Hearth is a coordination place, not a rest service.

## Construction

- `game/scripts/world/larkspur_homecoming.gd` — conditionally adds the route slip, Archive request tag, Mossbell measure and single state label to the existing `RouteCart`; hides the old provision label; stages the cart clear of the HUD card; enacts steadying and second-measure refusal; no profile writes.
- `game/scripts/world/larkspur_morning_circuit.gd` — Hearth table/board now include the provision; homecoming steady/refusal; shared three-Saga companion gating; board retains the Episode 30 “ROAD BOX” contract while adding PROVISION.
- `game/larkspur_commons.tscn` — wider travel marker, narrow path and MOSSBELL MARKER sign, invisible world bounds, moved MeasuredProvision site, HUD body/companion/prompt spacing.
- `game/scripts/world/prototype_journey_ui.gd` — all-three shared-history attribution; optional Walk the road home button; truthful Hearth wording.
- `tests/smoke_ep32_homecoming.gd` — actual travel both ways, full/partial/solo homecoming state, cart/measure, steadying, second-measure refusal, board, no writes, ending attribution/button.
- `tests/play_ep32_first_journey_homecoming.gd` — a rendered natural title-to-ending bot that presses the real ending button, walks to the Hearth with actual input, steadies, refuses a second measure, travels to Mossbell with actual V, and reaches the post-Hunger Garden Terraces. It preserves the naturally completed profile in `user://ep32_completed` for the post-completion bridge.
- `tests/ep32_larkspur_bridge.gd`, `tests/ep32_bridge_cmd.py` — player-facing post-completion bridge at port 8812; loads the natural completed profile; no hidden state; live profile restored on quit.
- `scripts/verify.ps1/.sh` — Episode 32 smoke registered.

## Evidence

- **Natural full journey:** title entry, all three Sagas through actual combat/input, 3/3, 0 defeats, ending, homecoming button, Larkspur Hearth, steady, second-measure refusal, actual Larkspur→Mossbell travel, post-Hunger Garden. Captures in `docs/assets/ep32-homecoming/`.
- **Actual travel smoke:** both directions, legitimate service/profile; no bypass.
- **Full/partial/solo smoke:** cart/measure absent before Hunger; companion attribution truthful; no profile writes.
- **Fresh post-completion player:** reached Larkspur 6/6, traveled to Mossbell and back, confirmed Silent Archive marker. They experienced the pre-fix raw `%s` road board (fixed afterward), panel occlusion, map-edge void (bounds added), and the state reset on travel (session-local). Captures in `docs/assets/ep32-fresh-player/`.
- **Creative critic:** **PARTLY** before the final staging pass; core valid, but the cart was not legible and the competencies read as a list. This candidate moved the cart clear of the card, reduced five labels to one, added the second-measure refusal, narrowed the path, added bounds, and aligned all-three attribution.
- **Engineering critic: SOUND WITH CONDITIONS.** It caught the intermediate board format/parse regression, the four-line board/card overflow, Chronos not cleared by Walk the road home, the empty provision post, and the porter animation being overwritten. The final board is three lines and retains the Episode 30 `ROAD BOX` contract; the card is resized; Chronos is cleared; the measure site is hidden when the cart carries it; the porter loop no longer overwrites the cart beat. Both Episode 30 and Episode 32 smokes pass.

## What remains unqualified

- No human readability, enjoyment, attachment, or ordinary-play claim.
- No audio; the bell and cart have no sound.
- The cart animation is small and the HUD still covers the lower portion of the frame; a production camera/UI pass remains future work.
- Larkspur's civic circuit and renewal priority remain session-local; travel starts a new scene/morning and resets them. The state reset was not converted into durable state.
- The homecoming is a post-completion option, not a mandatory scene; a player can end the journey without seeing it.
- The Hunger arena remains the existing encounter footprint.
- The natural homecoming run used a legitimate two-companion expedition and all-Saga History; the solo/partial variants are smoke-tested, not fully played.
- Canonical adoption and publication are separate authority.

## Next developmental responsibility

**Human qualification and creative production.** The strongest next step is not another isolated feature. It is to put the complete journey plus optional homecoming in front of a human player and address the recurring presentation ceilings the fresh/critics identified: the large fixed HUD, small world labels, inert NPC/creature animation, no audio, and the separate crisis/ordinary footprints. This is now more valuable than another settlement or Saga increment.

## Episodes 28–32 trajectory

- Causeway's connection, Archive's understanding, Larkspur's cooperation and Mossbell's sustenance now meet in one ordinary morning load.
- The strongest retained decisions: visible work, local competence, measured care, truthful world-state consequences, and optional homecoming.
- The recurring weakness: the fixed camera and card-based interaction still make much of the experience read as authored text beside props.
- The integrated candidate justifies continuation only if the next work improves how the existing journey is **experienced**, not how many features it contains.
