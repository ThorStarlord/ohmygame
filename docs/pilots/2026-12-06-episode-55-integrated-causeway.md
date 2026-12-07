# Episode 55 — Integrated First Journey Production v1: The Road Must Open

**Status:** retained local candidate, **INTEGRATED ADVENTURE PARTIAL**.

## Executive verdict

The strongest adventure-level change is at the Causeway's **return**: once the road-relit consequence is active, the crossing is no longer only a label. Two handcarts and four Waykeeper travellers visibly use the bridge, while the HUD reads “THE ROAD ENDURES — Neighbors and supplies can travel again.” Before restoration the same bridge is empty.

This materially improves the chapter's **crisis-to-restoration-to-ordinary-life** relationship. It does not complete the adventure: encounter progression remains the existing five encounters, the player's combat/command agency is unchanged, and there is no ordinary post-completion traversal capture.

## Baseline adventure

- Full ordinary First Journey playthrough via real input: Causeway Approach, Bridge, Courtyard, Elite, Boss, travel; then Silent Archive, Larkspur, Mossbell Hunger; **3/3 Sagas, finished, 0 defeats**.
- The Causeway already has a coherent route and varied encounter composition; no new encounter redesign was warranted for this bounded pass.
- Before this episode the Causeway restoration was represented by consequence labels/posts (“Carts cross the Causeway again”) but **no carts or people crossed**.
- Return scene before restoration: bridge empty, no traffic.

## Selected creative direction

**Make restoration visible as resumed ordinary movement.** The player has reopened the crossing; the proof is not a completion badge but neighbors and supplies using it.

No new economy, shipment system, reputation, currency or mandatory return obligation was added.

## Implemented improvement

- New presentation-only `CausewayTraffic` node in `ruined_causeway.tscn`.
- Two handcarts and four Waykeeper figures move along the bridge between the gate and approach.
- Carts carry crates; one traveller carries a warm lantern.
- Traffic appears only when `consequence.causeway.road_relit` is active; hidden in Chronos historical context; no collision or progression authority.
- Existing `ConsequenceRoadRelit` post/label remains as supporting text.

## Evidence

- `docs/assets/ep55-return/2026-12-06T22-52-41/`:
  - `before.png` — empty bridge, no History.
  - `after-01.png` / `after-02.png` — restored return, cart and travellers on the bridge.
  - `road-endures.gif` — three-frame supplement, not continuous motion.
  - `manifest.json` — prepared return state, traffic visible, six children, road consequence active.
- Prepared return state; not ordinary traversal.

## Engineering

- `tests/smoke_ep55_traffic.gd` asserts:
  - no traffic before restoration;
  - traffic appears after the five Causeway encounters are recorded;
  - traffic hides in Chronos historical context;
  - traffic returns when history is cleared.
- Registered in `scripts/verify.ps1`.
- Episode 54 Protect/outcome regression checks retained.
- **Full verifier `VERIFY_OK` at `90f06ab`, `WORKTREE_DIRTY=false`.**

## Limits

- Encounter progression and player agency unchanged.
- No new companion participation in this pass.
- Return capture is prepared, not ordinary.
- Traffic is simple primitive art; no cart/animal animation beyond linear movement and walking bob.
- The road-relit consequence is still driven by profile History, not a player-driven repair interaction.
- No human or fresh final observation.
