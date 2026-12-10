# Epoch V Exit Reconciliation → Epoch VI Transition

**Decision status:** adopted under the owner's 2026-12-10 direction ("Epoch VI —
World Continuity & Consequence, conditional on confirming the existing Epoch V
exit evidence"). The confirmation below is the reconciliation judgment.

**Basis:** Atlas `f0e1ff6` (runtime/tests), `25aef5e` (documentation), clean
exact-head local verifier, plus the source and test audit recorded in
`docs/analysis/2026-12-10-epoch-vi-developmental-program.md`.

## Exit condition (unchanged)

> Epoch V is sufficiently constructed when repository-owned runtime evidence
> demonstrates an operable local co-op path in which:
>
> - host and guest can enter the same bounded session;
> - both sides receive visible authoritative world/actor presentation;
> - the guest can move, use allowed abilities, and interact through host authority;
> - eligible participation rewards reconcile to the guest's own progression authority;
> - disconnect restores the released party seat/companion state;
> - client presentation does not gain Combatant, AbilityExecutor, encounter,
>   progression, or world-mutation authority.
>
> This exit condition does not require prediction, rollback, Internet traversal,
> relay infrastructure, matchmaking, or broad production networking.

No clause was broadened. The weak reading that would demand guest environment
parity, a two-process automated harness, a full Saga fought through guest input,
or a human session is **not** adopted; those are not named requirements.

## Clause-by-clause reconciliation

Evidence classes: **C** construction, **R** running-session, **O** ordinary
cooperative adventure play, **H** human qualification, **X** release readiness.
The clause requires a class-R demonstration; O/H/X are recorded separately and
are not exit requirements (human evidence is Epoch X).

| # | Clause | Strongest retained evidence | Class | Verdict |
| --- | --- | --- | --- | --- |
| 1 | Host and guest enter the same bounded session | `smoke_guest_replica_visibility.gd`: real `coop_host_view.tscn` + `coop_guest_view.tscn`, localhost ENet, admission, `guest_count()==1`, seat binding; registered `verify.ps1` | R | **Supported** |
| 2 | Both sides receive visible authoritative world/actor presentation | Host instantiates the real Ruined Causeway; guest receives authoritative actor identity, transform, rotation and health through the ordered replica → scriptless proxies; documented two-process windowed run shows both windows. Guest environment is a prototype ground plane, not Causeway geometry | R | **Supported for the authority/integration predicate** (see interpretation below) |
| 3 | Guest can move, use allowed abilities, and interact through host authority | Real movement intent → host validates → proxy follows; Shield Strike through host `AbilityExecutor`; Hearth rest through the registered interaction surface; forged/foreign/stale/illegal intents rejected | R | **Supported** (one ability slot and one interaction surface exercised) |
| 4 | Eligible participation rewards reconcile to the guest's own progression authority | Durable host Saga completion → eligibility → receipt → guest-owned `ProgressionService`: exactly +60 Gold, +3 Refinement Ore, one `coop_participation` History; no guest Saga/Hearth/world inheritance; HUD reports the applied result | R | **Supported** |
| 5 | Disconnect restores the released party seat/companion state | Transport stop → trusted peer evidence → seat release → `COMPANION` control, companion AI resumes, external movement cleared, host snapshot reports it; guest reports `session ended` and `is_joined()` false | R | **Supported** (abrupt disconnect only; no reconnect) |
| 6 | Client presentation gains no Combatant, AbilityExecutor, encounter, progression or world-mutation authority | Proxies are scriptless `Node3D` + one mesh child; guest protocol holds no session; durable progression keys rejected by the host snapshot; guest revision unchanged; rendering cannot move the host enemy | R | **Supported** (structural/negative; guest keeps only its own receipt-applying profile) |

### Clause 2 interpretation (decision)

The clause is read as the epoch's integration/authority predicate: **the guest
must receive a visible, authoritative presentation of the shared session's world
state, including actors, without gaining simulation authority.** The host
receives the authoritative world scene; the guest receives authoritative actor
presentation in authoritative world coordinates. The guest's view is deliberately
bounded: a neutral ground plane with party/hostile proxies, a fixed camera and a
status line — not a duplicate Causeway.

Guest environment parity is **not** claimed and is not treated as a clause
failure. Requiring it would add a presentation-content requirement the clause
does not name, and the epoch's purpose is operability and authority integration,
not visual parity. This judgment is recorded explicitly because the retained
automated smoke asserts actor presentation and absence of authority, not rendered
visibility; visibility rests on the documented two-process windowed run
(`docs/implementation/guest-replica-visibility.md`), which is not automated and
has no retained capture.

## Evidence classes explicitly distinguished

- **Repository construction:** present (code, registration, static contracts).
- **Running-session evidence:** present; one registered smoke drives the real
  host and guest scenes over localhost ENet in one process.
- **Ordinary cooperative adventure play:** **not present.** The host Saga is
  completed through the ordinary progression command path, not by fighting every
  encounter with guest participation. No in-game host/join menu; sessions are
  CLI-launched scenes.
- **Human qualification:** **not present** and not required for this exit.
- **Release readiness:** **not present** and not claimed.

## Transition decision

**Epoch V is reconciled: its named exit condition is satisfied at the required
repository-owned running-session evidence class.**

Effective 2026-12-10:

- **Current epoch:** Epoch VI — Consequential World.
- **Active Scale Frontier:** **C — World Continuity & Consequence.**
- **Scale D:** reconciled for the bounded local co-op path; held. Do not extend
  co-op infrastructure, prediction, Internet traversal, matchmaking or
  production networking by default.
- **Scale A/B:** hold.
- **Epoch VI exit condition:** adopted in
  `docs/analysis/2026-12-10-epoch-vi-developmental-program.md` and recorded in
  `STATUS.md`.

## What this transition does not claim

- No ordinary cooperative adventure playthrough.
- No human qualification, balance, feel, readability, attachment or release
  readiness.
- No guest environment parity, character meshes or animation.
- No two-process automated capture.
- No that the retained corrective responsibilities (Archive folio transaction,
  training transaction anomaly) are fixed.

## Consequences for the recording authority

- `STATUS.md` records the transition, the current frontier and the next bounded
  responsibility, and corrects the prior “every named exit-condition clause now
  has running-session evidence” overclaim to the precise clause-2 scope above.
- `ROADMAP.md` records Epoch VI as the current epoch and Scale C as the frontier.
- `docs/decisions/construction-scale-and-roadmap-model.md` updates the current
  epoch/frontier markers and adopts the Epoch VI exit condition; the historical
  Epoch V purpose and exit text are preserved unchanged.
