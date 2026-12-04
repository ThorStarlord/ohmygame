# Episode 36 Pilot — Expressive Character Identity

**Code:** `feat/episode-36-companion-identity`, branched from Episode 35 documentation pin `11ce3e2`. Episode 36 code `39a3c7f`; documentation `pending`.
**Status:** local candidate; not canonical, not pushed.

## Mission

Can an autonomous creative developer make a character recognizable not merely through their model, name, dialogue, or combat class, but through their distinctive way of participating in the world?

## Recovered foundation and Episode 35 closure

Episode 35 was recovered at `11ce3e2`, code `0871e8f`, verifier `a94a7cf`, `VERIFY_OK`, clean. Atlas local `main` `19a7c5a` and `origin/main` `6aa20c8` remain preserved; PR #96 and historical candidates untouched.

The narrow Episode 35 provenance gaps were closed against actual source and evidence:

- **Porter:** final position `(5.5,12.2)` north of the cart, rotation `PI` (south/camera-facing), carried sack forward; camera `7.6/9.6/7.6` FOV58. The current after still shows the porter at the cart side. **No fresh observer saw this final repair**; the prior 35b observation is pre-change. This remains an evidence boundary.
- **Brambleback:** final rest keeps PI/2 side-on, one visible state label, HUD panel 480 with 464 text, front posts removed, 1.1-unit approach, refusal `-1.25` away from the trough, bell at `(10.8,4.9)`. Current after stills show these. **No fresh observer saw every repair**; 35a is pre-final.
- **Motion GIFs:** the Episode 35 implementation record said no new motion was generated. That statement is stale: `day-feed-motion.gif`, `hunger-seeking.gif` and `restored-recovery.gif` were regenerated from the final motion run. The Episode 36 record does not rewrite the historical note; it records the correction.
- **Performance:** Episode 35's engineering critic measured day **962** draw calls vs **792** hidden, Hunger **921.8**, `process_ms` fixed at 15.0 — lower than Episode 34's 1042/829.5/1048. This is a local rendered observation, not a universal budget.
- **Final receipt:** Episode 35's code `0871e8f`, verifier `a94a7cf`, docs `11ce3e2`, `VERIFY_OK`.

No complete Larkspur or Mossbell episode was reopened.

## Canonical character authority

The governing visual model is **Person first. Job second. Context adapts. History accumulates.**

### Sigrid

Lantern Vale route steward and field guardian. Ordinary work keeps people connected before danger becomes exceptional: route inspection, convoy planning, shelter, evacuation, infrastructure safety, practical coordination, recognizing small defects that become serious. Her persistent motion identity is **INTERCEPT** — notice who is exposed, move first, keep the route open. Her tension is responsibility and autonomy: protecting people without controlling every risk.

Production anchors: practical field layers, route equipment, maintained protection, sturdy travel construction, grounded posture, decisive orientation, readable commitment.

### Eira

Lantern Vale archive field reader and public educator. Ordinary work turns remembered danger into usable preparation: archive triage, public teaching, incident reconstruction, hazard records, field notation, interpretation, selecting what must be preserved. Her persistent motion identity is **ANTICIPATE** — notice failure before crisis, preserve what can still be preserved, make the lesson usable. Her tension is knowledge and responsibility: sharing dangerous knowledge when secrecy creates fragility and openness creates risk.

Production anchors: practical educator clothing, maintained records and signaling tools, attentive posture, precise movement, preparatory gestures, deliberate orientation.

Distinguished here:

- **Canonical identity:** the established docs above, recovered.
- **Selected production:** personal layers and a bounded Hearth moment; not a new canon.
- **Implemented runtime:** the existing KayKit Barbarian/Mage actors, now with procedural personal overlays and an authored presentation.
- **Existing prototype presentation:** shared low-poly models, name/HUD, existing Job tactics.
- **Unqualified:** human recognition, attachment, full Job/controller identity.

## Actual baseline

The existing Hearth at 1280×720 presented two shared KayKit bodies: Sigrid as a Barbarian with a bear hat, Eira as a Mage with a violet hat; at gameplay distance they read as generic class figures. The HUD named them; the player had no way to see route-steward or field-reader work. Episode 35's Hearth composition had a porter and NPC work but no companion ordinary activity.

Baseline evidence: `docs/assets/ep36-before/`.

## Selected production

### Personal visual layer

`CompanionPersonalVisual` is an original procedural, presentation-only layer over the shared KayKit bodies. It does not replace the gameplay actor, collision, controller, Job runtime, weapons or animations.

**Sigrid**
- The Barbarian hat and head are hidden; a personal face, auburn hair cap/fringe, braid and eyes replace the bear-warrior silhouette.
- Wide shoulder mantle, high collar, split long coat panels, route belt/buckle, maintained route case on the back-left hip, brass route badge, boot cuffs.
- Held folded route map attached to the left hand bone during the ordinary moment.

**Eira**
- The Mage hat is hidden; white hair bun and thin reading spectacles remain personal.
- Ochre scarf with falling tail, apron, shoulder satchel and strap, record tube, ink-dark fingertips.
- Held notebook and pencil attached to the left hand bone during the ordinary moment.

Both retain the shared body and Job weapons underneath. This is deliberately an achievable low-poly production increment, not a claim of final character fidelity.

### Hearth ordinary moment

`CompanionHearthMoment` attaches to the existing Hearth `L` interaction. It:

- runs only when both **present, free-AI** companions exist; a human-controlled companion is never moved;
- stages Sigrid and Eira at the table, faces them inward, and shows a route strip plus an incident ledger on the table;
- hides Job hats/heads but keeps the personal body, tools and silhouette;
- shows nameplates and two alternating short exchanges:
  - Sigrid: “East span is holding water.” / “Close it before the next convoy.”
  - Eira: “Three reports agree. That is a pattern.” / “I will write it once, for the next steward.”
- retargets the existing fixed camera to the table for the bounded moment, then restores the player target;
- cancels on player departure or hostile proximity and restores AI following;
- writes no profile, History, roster, relationship or quest state.

This is a presentation, not a new dialogue, relationship or scheduling system.

## What the companions express

- **Sigrid** notices the physical exposure and converts it into a route decision: the map, route case, mantle and forward lean support a person who inspects and closes a span. Her line is an operational judgment, not a request for Guardian approval.
- **Eira** notices that three reports agree and turns that into preserved guidance: the notebook, record tube, spectacles and scarf support a reader who compares evidence and writes for the next steward. Her line is an interpretive judgment, not exposition for the player.
- **Relationship:** Sigrid acts on the exposure; Eira preserves the pattern. Neither orders the other; neither performs all the work; neither line is addressed to the Guardian. The exchange is complementary, not mutual admiration.
- **Ordinary competence:** both are working at a civic table with their own tools, not waiting for combat.

## Fresh recognition

- **36a** (before name/head/camera fixes): saw four NPCs but could not match the SIGRID/EIRA plates to readable bodies; the lines were unattributed and the table group read as a coordinated station, not a conversation. It identified the player, a baker, a runner, a watcher and pot figures. **Strong negative evidence.**
- **36b** (before the final camera retarget): could not resolve a body speaking either line; the EIRA plate sat over a green lamp. It saw bread, peel, loaves and a warm workplace, but the companions remained names without readable bodies.
- **36c** (camera/name/spacing build before the final table anchor): saw five non-player figures and, during L, matched the **SIGRID** tag to the seated route-slip reader with the tan pack/bedroll, and the **EIRA** tag to the dark-bob figure at the Morning Board. It read the call-and-response (close the span / write it once) as implicit, but noted the two never face each other and that Eira looked child-sized and held a green-orb dipper — actually her still-visible combat staff. It also noted speaker attribution is text-only and the table group is crowded. The staff is now stowed only for the ordinary moment and restored for combat; this repair is not independently re-observed.

The first two fresh reports establish that **construction alone did not make the companions perceptible**; the repairs (own faces, hidden class hats, nameplates, table camera, spacing) were responses to that evidence, not pre-planned polish.

## Post-criticism repairs

- **Table anchor:** the actual Hearth table is at `z=11.0` with its top at `y=0.81`, not the aisle point `z=9.15`. The moment now targets the real table; marks sit north of it and settle to about `z=9.9` against the table collision; props sit on the 0.81 m top.
- **Staging height:** marks are at `y=0.85`, matching the companion ground height; the smoke awaits physics and checks XZ plus Y. It passes both default and `--fixed-fps 60`.
- **Camera:** `set_presentation_target` no longer resets focus weight, removing the ~17° zoom-out pulse at begin/finish.
- **Authority:** the moment refuses unless both companions are in FOLLOW with no focus/protect target, so HOLD/FOCUS/PROTECT intent is never erased or silently relocated.
- **Scale:** party visuals increased from 0.75 to 0.92, reducing the child-sized read against the 1.08 Hearth NPCs.
- **Eira's staff:** hidden only during the ordinary moment; combat visibility restores on finish.
- **Still unresolved:** the personal clothing layer remains a fixed child of the model rather than the skeleton; Sigrid's replaced head is smaller than the hidden KayKit head; Eira's hair bun is still inside the Mage head; faces/gestures remain minimal. The final table-anchored composition and the stow/restore were not independently observed.

## Criticism and limits

- The base body remains a shared KayKit silhouette; personal identity is carried by head, hair, clothing masses, tools and staging, not by a bespoke character rig.
- Faces are minimal; hands and exact contact remain small at native distance.
- The Hearth moment is a **posed tableaux with short lines**, not full conversational animation; the camera retarget is a bounded presentation and must not become the only way the characters are visible.
- The camera/name build was observed by 36c, but the final table anchor, scale, staff stow and authority guard were not independently re-observed.
- No combat scene was captured; personal layers persist through the existing actor, and `smoke_ep36` checks a Job change, but tactical readability is not established.
- No new audio. No human visual, auditory, attachment or comfort judgment.
- Performance cost of the personal meshes was not separately measured; they are low-poly boxes/cylinders with no shadow changes.

## Independent criticism

- **Creative critic — PARTLY.** Two distinct silhouettes and two complementary judgments are real, but at 1280×720 the pair are small, minimally faced figures whose identity is carried mainly by names, color and HUD. The Hearth staging was anchored at the aisle, not the real table; props floated; profession was costume + text rather than conduct; the fixed 9 s tableau and floating lines did not show mutual attention.
- **Engineering critic — NOT SOUND, then conditions.** Blocking: the staging marks were at `y=0` and the smoke sampled before physics; the camera focus reset pulsed ~17°; HOLD/FOCUS companions were moved and lost targets. Major: the personal layer was fixed to the model rather than the skeleton, Sigrid's head was scale-mismatched, and Eira's hair was inside the Mage head. The blocking staging/camera/authority conditions and party scale were repaired in `39a3c7f`; the personal-layer attachment and exact head/hair scale remain unresolved, so the engineering verdict is **not rechecked to SOUND**.

## Disposition

**PARTLY.** Sigrid and Eira now have distinct personal silhouettes, own heads/hair, profession-readable tools and a bounded shared situation where their different attention is visible. But at native 1280×720 they remain small, minimally faced figures at a crowded table; the exchange is carried significantly by nameplates and lines; the camera retarget helps but risks inspection framing. The result is a genuine character-production increment, not yet two fully embodied people.

The strongest next responsibility is **Expressive Combat Production**: the same companions already have distinct tactics, but their combat commitment, attention and mutual support remain largely mechanical; making that visible at gameplay distance is the next place where identity can become conduct rather than costume.

## Human-ready inspection

```powershell
cd H:\GithubRepositories\atlas-ep36
.\.tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --path . --script res://tests/ep32_larkspur_bridge.gd
```

The prepared completed Larkspur profile is an in-memory prepared state; it saves nothing. Walk to the Hearth, press L, watch the table for 8–10 seconds. Use the normal First Journey for clean-profile verification. No audio claims.

## Receipt

- Branch `feat/episode-36-companion-identity`; worktree `H:\GithubRepositories\atlas-ep36`
- Code `39a3c7f`; parent Episode 35 docs `11ce3e2`
- Full verifier `VERIFY_OK` at `d1a45c1`, `WORKTREE_DIRTY=false`
- Atlas local main `19a7c5a`, origin main `6aa20c8`; preserved
- OhMyGame PR (Episode 36 pilot/implementation/evidence/knowledge)
