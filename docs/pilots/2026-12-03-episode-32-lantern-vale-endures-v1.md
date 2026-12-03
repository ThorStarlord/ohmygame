# Episode 32 Pilot — Lantern Vale Endures: Journey-Wide Homecoming

**Code:** `feat/episode-32-lantern-vale-homecoming` from Episode 31 docs pin `f943079` (code `cdbda31`); Episode 32 code `6d5e50d`, full verifier `VERIFY_OK`.
**Status:** candidate; not canonical, not published.

## Mission

Can the player experience Lantern Vale as one developing civilization rather than as three completed Sagas and four adjacent prototypes?

## What was actual before this episode

A legitimate title-to-ending run existed and worked. Its critical path bypassed Larkspur's civic circuit and Mossbell's ordinary/restoration work, and its ending was a fixed overlay with no hand-off into the ordinary life it claimed. The four regional consequence markers already existed at Larkspur, including the Mossbell provision marker.

## Travel finding

No gate defect was reproduced. Standing at Larkspur's `MossbellTravel` marker with a legitimate `service.regional_travel` profile produced the prompt and a successful actual V transition. The fresh-player failure was an approach/affordance/instrument problem, not evidence that `_travel_available()` was wrong.

The candidate widens the marker, adds a narrow path and a MOSSBELL MARKER sign, and adds invisible world bounds. It does not bypass authorization. Both actual directions are smoke-tested; a rendered natural journey travels Larkspur→Mossbell after the ending.

## Selected construction

Playable homecoming composed with ordinary life:

- after **LANTERN VALE ENDURES**, an optional **Walk the road home** returns to Larkspur's Hearth;
- the existing morning cart becomes the place where Causeway route, Archive request, Larkspur coordination and Mossbell measure are loaded together;
- the player steadies the measure; a second measure is offered and set back;
- the cart settles; companions who shared all three Sagas comment;
- the player can travel to Mossbell's post-Hunger restoration, to the Archive, or leave.

No new completion authority, no new Saga, no shipment system, no new persistence. The Archive item is a request; copies stay at the Causeway. The provision is marked by measure, not heaped.

## What was actually exercised

A rendered natural title-to-ending run with a legitimate two-companion expedition:

- title Begin, Causeway, Silent Archive, Larkspur, Mossbell Day, Infinite Hunger; 3/3 Sagas, 0 defeats;
- ending overlay with truthful all-three attribution and Walk the road home;
- Larkspur Hearth, steadying, second-measure refusal, actual Larkspur→Mossbell travel, post-Hunger Garden Terraces.

Captures: `docs/assets/ep32-homecoming/`.

Headless contracts:

- `smoke_ep32_homecoming.gd`: full/partial/solo, actual travel both ways, cart/measure visibility, steady/refusal, board, ending attribution/button, no profile write.
- `smoke_ep30_larkspur_civic.gd`: board contract restored.
- `smoke_package_16_larkspur_lived_expression.gd`.
- Full verifier: **VERIFY_OK** at `6d5e50d` with a clean worktree start; all registered checks and the title-to-ending bot playthrough passed.

## Fresh player

A fresh agent with a naturally completed profile (post-completion Larkspur bridge, no hidden state) reached Larkspur 6/6, traveled to Mossbell and back, and confirmed the Silent Archive marker. They found:

- the civic diorama readable but almost all agency resolves into the fixed card;
- the pre-fix raw `%s` road board (fixed afterward);
- map-edge gray void (bounds added);
- local circuit/renewal reset after travel (session-local, not changed into persistence);
- inert “no preparation chosen” status and narratively flat K at some stations (pre-existing, not this episode's scope);
- the homecoming cart not obvious at the shipped camera.

Their session predated the final staging, and its broken-board capture is preserved as pre-fix evidence.

## Independent criticism

- **Creative: PARTLY.** The structural move was right, but the cart practice was narration and labels, not a legible judgment; the road was a slab/teleport. The candidate then moved the cart above the card, reduced five labels to one, added the second-measure refusal/state, narrowed the marked path, added bounds, and aligned all-three attribution.
- **Engineering: SOUND WITH CONDITIONS.** It caught the intermediate board format/parse regression, a four-line board/card overflow, Chronos not cleared by Walk the road home, an empty provision post, and the porter animation being overwritten. The final board is three lines and retains the Episode 30 `ROAD BOX` contract; the card is resized; Chronos is cleared; the post is hidden when the cart carries the provision; the porter loop no longer overwrites the cart beat. It noted an asymmetry between the all-three ending gate and Hunger-only Hearth lines; both now use all three shared Sagas.

## What remains

- No human playtest, audio, production animation, or camera/UI pass.
- The card still covers the lower frame; world labels remain small.
- The homecoming is optional and session-local.
- The Hunger arena remains a separate encounter footprint.
- Larkspur circuit/renewal reset on travel remains a presentation limitation, not converted to persistence.

## Next responsibility

**Human qualification and creative production**, not another isolated feature. Put the full journey plus optional homecoming in front of a human player and address the recurring presentation ceilings: camera/HUD composition, world-label legibility, NPC/creature activity, audio, and the separate crisis/ordinary footprints. Further settlement/Saga content would increase surface area without resolving the main experiential limit.

## Stop reason

One coherent, meaningfully improved First Journey: the existing completion remains, the four regional competencies are loaded as one ordinary morning practice, travel/homecoming are actual, the ending is truthful about companions, and the next warranted work is experience qualification/production rather than another feature.
