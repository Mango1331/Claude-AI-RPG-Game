# Tactical Simulation Lab · research prototypes (A0 .311)

**Research code, not product.** Branch `experiment/tactical-simulation-lab` (from A0 .311 `5beeb9e7`). Nothing in
`src/`, `content/`, `tests/` or `tools/sim/combat.mjs` is changed; no merge intended. Report and plan (German):
`recherche/AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/` on `main`.

Node >= 22, no dependencies, no network, no model calls.

| File | What |
|---|---|
| `gateway.mjs` | Engine gateway on the core path (`initEncounter` → `runCombat`): `build`, `candidates`, `step`, `view` (HUD only), `fork` (NEW dice stream; without a seed = perfect information, upper bound only), `play`, `applyOverlay` (research foe behaviour via the narrated intents the engine already honours). Potions are real objects; their use is booked here because `persistCombat` is not on this path. |
| `policies.mjs` | Player policies: `novice`, `greedy`, `klite` (V2 K order), `kplus` (tempo check + one-step engine verification), `utility` (one-ply, race value — negative result), `rollout` (policy rollout, optional portfolio of base policies, optional perfect information), `hybrid` (kplus, portfolio rollout only at critical decisions). Risk profiles `PROFILES`. |
| `scenarios.mjs` | T1 scenario set (mid-difficulty cells + two hopeless fights) |
| `exp_decisions.mjs` | T1 decision quality: `node exp_decisions.mjs 30 out.json [scenarioFilter] [policy,list]` |
| `exp_hybrid.mjs` | T1 for the hybrid policy: `node exp_hybrid.mjs 30 out.json [profile]` |
| `exp_behaviour.mjs` | T2 flee thresholds and T3 foe behaviour overlays vs. the productive baseline: `node exp_behaviour.mjs 30 out.json [t2|t3]` |
| `exp_quick.mjs` | Smoke: all policies, 10 fights |
| `bench_core.mjs` | Throughput of the core path, fork cost and size |
| `bench_v2.mjs` | Throughput of Simulator V2 (.277) on this checkout; `V2_SIM=<main>/recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim` |
| `bench_parallel.mjs` | worker_threads scaling: `node bench_parallel.mjs 4 400` |

Known limits:
- core path only: no `combatTurn` opening or joiners, no XP or loot;
- one foe kind per fight;
- class starter gear;
- the overlay intent is set before the PC's step, so foes react one Turn late;
- rollouts use the true foe profiles (information level L2) with new dice;
- small samples (n = 30).

Seeds 9000+ are paired across policies.
