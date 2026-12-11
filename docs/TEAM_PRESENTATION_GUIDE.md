# OptiSwarm — Complete Project Knowledge & Presentation Guide

> **Purpose:** Everything your team needs to understand, explain, demo, and defend **OptiSwarm** in tomorrow's presentation.

---

## 1. Elevator Pitch (30-Second Summary)

**OptiSwarm** is an interactive, browser-based educational simulator that compares two swarm intelligence algorithms—**Artificial Bee Colony (ABC)** and **Particle Swarm Optimization (PSO)**—on a multi-station **emergency drinking-water distribution network planning** problem.

During an extreme heat event, planners must decide where to place $K \in \{2, 3, 4, 5\}$ temporary water stations across a neighbourhood so that residents (especially heat-vulnerable populations) have short, equitable walking access while respecting road accessibility, restricted zones, minimum station spacing, and an installation budget.

> **Important Academic Disclaimer (State Clearly to the Professor):**
> The map uses Bengaluru locality names (e.g., Jayanagar, Indiranagar, Koramangala) **purely as illustrative labels**. All coordinates, populations, water demand, candidate sites, costs, and road axes are **synthetically simulated**. No real census, GIS, or road-routing data is used, and no real-world health or municipal outcomes are claimed.

---

## 2. Why This Problem? (Motivation & SDG Context)

- **Domain Problem:** Facility location / emergency resource allocation under heatwave stress. Placing stations solely at the geographic center or only near the largest cluster leaves vulnerable or peripheral clusters underserved.
- **Why Swarm Intelligence?** Even with 36 candidate sites and $K = 3$ to $5$ stations, the combinatorial search space grows rapidly ($\binom{36}{5} = 376{,}992$ combinations before constraints), and the objective balances four competing goals (average distance, unmet demand, equity/disparity, and cost). Metaheuristics like ABC and PSO explore this trade-off landscape without exhaustive enumeration.
- **Social Purpose:** Conceptually aligned with UN Sustainable Development Goals **SDG 3** (Good Health & Well-Being), **SDG 6** (Clean Water & Sanitation), **SDG 11** (Sustainable Cities & Communities), and **SDG 13** (Climate Action).

---

## 3. System Architecture & Codebase Map

OptiSwarm is a **100% client-side Next.js + TypeScript application** (no backend server, database, or external API). All optimization, simulation, 3D rendering, and analytics run deterministically in the browser.

| File | Role |
| :--- | :--- |
| [src/lib/neighbourhood.ts](file:///c:/Users/TIYASHA%20SARKAR/OneDrive/Desktop/PROJECTS/OptiSwarm/src/lib/neighbourhood.ts) | Synthetic neighbourhood generator (12 localities, 4 scenarios), 36 candidate sites, 3 restricted zones, feasibility & network repair (`repairNetwork`), shared objective (`evaluateNetwork`), and community metrics. |
| [src/lib/algorithms.ts](file:///c:/Users/TIYASHA%20SARKAR/OneDrive/Desktop/PROJECTS/OptiSwarm/src/lib/algorithms.ts) | Dimension-independent ABC and PSO optimization engines (`createOptimizer`, `optimizerStep`, `runProblemToCompletion`) with seeded PRNG streams and event logging. |
| [src/lib/objectives.ts](file:///c:/Users/TIYASHA%20SARKAR/OneDrive/Desktop/PROJECTS/OptiSwarm/src/lib/objectives.ts) | Deterministic Mulberry32 PRNG (`makeRng`) and retained 2D mathematical benchmarks (Sphere, Rastrigin, Ackley, Rosenbrock). |
| [src/app/page.tsx](file:///c:/Users/TIYASHA%20SARKAR/OneDrive/Desktop/PROJECTS/OptiSwarm/src/app/page.tsx) | Main application UI: **Simulation** controls, live playback loop, convergence & coverage charts (**Recharts**), **Results** page (Scenario Lab, Repeated-Run Analysis, Parameter Playground), and **How It Works** guide. |
| [src/components/Neighborhood3D.tsx](file:///c:/Users/TIYASHA%20SARKAR/OneDrive/Desktop/PROJECTS/OptiSwarm/src/components/Neighborhood3D.tsx) | Synchronized split-screen **Three.js** WebGL 3D neighbourhood renderer (ABC on left, PSO on right), smooth interpolation, coverage rings, assignment links, agent/trail overlays, and raycasted click inspection. |
| [tests/](file:///c:/Users/TIYASHA%20SARKAR/OneDrive/Desktop/PROJECTS/OptiSwarm/tests) | 16 automated unit tests (`npm test`) verifying determinism, evaluation budgets, scout replacement, repair constraints, and metric calculations. |

**Tech Stack:** Next.js `16.4.6` (Turbopack), React `19.3.0`, TypeScript `5`, Three.js, Recharts `3.2.1`, Lucide React.

---

## 4. The Simulated Environment (`src/lib/neighbourhood.ts`)

### 4.1 Map & Scale
- **Map Bounds:** $[0, 100] \times [0, 100]$ map units.
- **Distance Scale:** `1 map unit = 0.1 km` (`WALKING_SCALE_KM_PER_UNIT = 0.1`), representing a $10\text{ km} \times 10\text{ km}$ synthetic neighbourhood.
- **Road Grid:** Illustrative street axes run along $x \in \{12, 38, 64, 90\}$ and $y \in \{12, 38, 64, 90\}$.

### 4.2 Residential Clusters (8–12 Localities, Default 10)
Up to 12 localities are placed at fixed coordinates with base population (`760`–`1,660`) and base vulnerability $V_i \in [0, 1]$:
- Jayanagar, Basavanagudi, Malleshwaram, Rajajinagar, Indiranagar, Koramangala, HSR Layout, Vijayanagar, BTM Layout, Banashankari, Hebbal, Whitefield.
- For any chosen `seed` and `scenarioId`, `createScenario()` applies a deterministic variation ($\text{variation} = 0.88 + \text{rng}() \times 0.24$) to compute each cluster's simulated `population`, `density`, and `waterDemand`.

### 4.3 The Four Scenarios
1. **Balanced Demand (`balanced`):** Uniform multipliers ($1.0\times$) for population, priority, and access across all clusters.
2. **Dense Residential Area (`dense`):** Eastern and southern clusters (Indiranagar, Koramangala, HSR Layout, BTM Layout, Hebbal) have $1.4\times$–$1.8\times$ population and $1.1\times$–$1.15\times$ priority.
3. **Heatwave Emergency (`heatwave`):** Population stays baseline, but heat-vulnerable clusters receive higher demand priority (e.g., Koramangala $1.7\times$, BTM Layout $1.6\times$, HSR Layout $1.55\times$).
4. **Unequal Access (`unequal`):** Introduces cluster-specific `accessFactor` penalties ($A_i$ up to $1.30\times$ in Whitefield, $1.22\times$ in Hebbal) to simulate longer effective walking effort in poorly connected areas.

### 4.4 Candidate Installation Sites & Restricted Zones
- **36 Candidate Sites:** Arranged in a $6 \times 6$ grid at $x, y \in \{8, 24, 40, 56, 72, 88\}$.
  - **Road Accessibility:** A site is `accessible` only if its distance to the nearest road axis is $\le 8$ map units.
  - **Synthetic Cost & Suitability:** Each site has a fixed cost of `1`, `2`, or `3` credits (`1 + (i % 3)`) and a suitability score between `0.60` and `0.92`.
- **3 Restricted Zones** (can be toggled on/off via *Installation suitability*):
  1. **Private compound** at $(50, 25)$, size $14 \times 17$
  2. **Neighbourhood lake** at $(20, 78)$, size $17 \times 13$
  3. **Construction zone** at $(78, 61)$, size $12 \times 16$

---

## 5. Mathematical Model (Key Formulas for the Professor)

### 5.1 Decision Vector & Canonicalization
A candidate network of $K$ stations ($K \in \{2, 3, 4, 5\}$, default $K = 3$) is represented as a $2K$-dimensional continuous vector:
$$S = [(x_1, y_1), (x_2, y_2), \dots, (x_K, y_K)] \in [0, 100]^{2K}$$
- During optimization, station slot order $(1 \dots K)$ is preserved so particle velocities and bee differences remain meaningful.
- For display and final comparison, `canonicalizeNetwork()` sorts stations by $(x, y)$ so equivalent unordered networks are labeled consistently (`S1, S2, S3`).

### 5.2 Effective Objective Demand ($W_i$)
Each cluster $i$'s weight in the objective combines simulated population $P_i$, demand intensity $q$ (default `1.0`), scenario priority $R_i$, vulnerability $V_i \in [0, 1]$, and vulnerability priority $v$ (default `1.5`):
$$W_i = P_i \cdot \left(\frac{P_i}{1000}\right)^{q - 1} \cdot R_i \cdot \left[1 + (v - 1) V_i\right]$$

### 5.3 Estimated Walking Distance ($d_i(S)$)
Each cluster $i$ is assigned to its **nearest** station $j$. Its estimated walking distance in km is:
$$d_i(S) = \min_{j \in \{1 \dots K\}} \| (x_j, y_j) - (X_i, Y_i) \|_2 \times 0.1 \times \text{detour} \times A_i$$
where `detour` defaults to `1.18` (adjustable from `1.00` to `1.35`) and $A_i$ is the scenario's access factor for cluster $i$.

### 5.4 Shared Minimized Objective ($J(S)$)
Both algorithms minimize the exact same normalized scalar score $J(S)$:
$$J(S) = 0.45\,D + 0.25\,U + 0.20\,I + 0.10\,C$$

| Term | Weight | Formula & Meaning |
| :--- | :---: | :--- |
| **$D$ (Average Distance)** | `0.45` | $\dfrac{\sum_i W_i d_i}{\sum_i W_i} \Big/ d_{\max}$ — Normalized demand-weighted average walking distance. |
| **$U$ (Unmet Demand)** | `0.25` | $\dfrac{\sum_i W_i \cdot \mathbf{1}[d_i > 2.5\text{ km}]}{\sum_i W_i}$ — Share of effective demand farther than the fixed `2.5 km` planning target (`ACCESS_TARGET_KM`). |
| **$I$ (Access Disparity)** | `0.20` | $\dfrac{\sqrt{\sum_i W_i (d_i - \bar{d})^2 / \sum_i W_i}}{d_{\max}}$ — Normalized demand-weighted standard deviation of walking distance (equity term). |
| **$C$ (Installation Cost)** | `0.10` | $\dfrac{\sum_{j=1}^K \text{cost}(\text{site}_j)}{3K}$ — Total synthetic cost divided by the maximum possible cost ($3K$). |

> **Watch Out (Common Question!):**
> `d_max` is $\sqrt{2} \times 10 \times \text{detour} \times \max_i A_i$ km (the diagonal of the $10 \times 10\text{ km}$ map after modifiers).
> Also, the **Convenient walking threshold** slider (default `1.5 km`) affects **reported coverage metrics only** (`coveredResidents`, `coverage`, `unservedResidents`, and the 3D coverage rings)—it does **not** change $J(S)$, which always uses the fixed `2.5 km` planning reference for $U$.

### 5.5 Feasibility & Network Repair (`repairNetwork`)
Because ABC and PSO propose continuous coordinates in $[0, 100]^{2K}$, every proposed vector passes through `repairNetwork()` before evaluation:
1. Iterates through station slots $n = 0 \dots K-1$.
2. Filters candidate sites that are:
   - Road-accessible (`accessible === true`),
   - Outside restricted zones (if enabled),
   - Not already selected by an earlier slot,
   - At least `minSpacing` (`12` map units) away from already-selected stations,
   - Affordable while reserving at least `1` credit for each remaining station ($\text{cost} \le \text{remaining} - (K - n - 1)$).
3. Snaps slot $n$ to the **nearest** feasible candidate site (or cheapest feasible site as fallback).

---

## 6. How the Two Algorithms Work (`src/lib/algorithms.ts`)

### 6.1 Artificial Bee Colony (ABC)
In ABC, each **food source** is a complete $K$-station network ($2K$ coordinates). Each cycle runs three phases (stopping immediately if the shared evaluation budget is reached):

1. **Employed Bee Phase:**
   - Every food source $i$ picks a random peer $k \neq i$ and generates a candidate:
     $$x_{\text{cand}} = x_i + \phi \cdot (x_i - x_k) \cdot \text{perturbation}, \quad \phi \sim U(-1, 1)$$
   - Repairs and evaluates $x_{\text{cand}}$.
   - **Greedy selection:** If $J(x_{\text{cand}}) < J(x_i)$, replace $x_i$ and reset `abandon[i] = 0`; otherwise keep $x_i$ and increment `abandon[i]++`.
2. **Onlooker Bee Phase:**
   - Computes selection fitness for each source relative to the colony's current best $v_{\min}$:
     $$\text{fitness}_i = \left(\frac{1}{1 + v_i - v_{\min}}\right)^{\text{selectionPressure}}$$
   - Performs $n$ fitness-weighted roulette-wheel selections, perturbing and greedily updating the chosen source.
3. **Scout Bee Phase:**
   - Any source with `abandon[i] >= abcLimit` (default `18` cycles) is abandoned and replaced by a newly randomized, repaired feasible network.

**Default ABC Controls:** `colonySize = 12` bees, `selectionPressure = 1.0`, `abandonment = 18` cycles, `perturbation = 1.00`.

### 6.2 Particle Swarm Optimization (PSO)
In PSO, each **particle** is a complete $K$-station network with a $2K$-dimensional velocity vector $v_i$, a personal best network $p_i$, and awareness of the swarm's global best $g$.

1. **Velocity & Position Update (per dimension $j$):**
   $$v_{i,j} \leftarrow \text{clamp}\Big(\omega \cdot v_{i,j} + c_1 r_1 (p_{i,j} - x_{i,j}) + c_2 r_2 (g_j - x_{i,j}),\; [-v_{\max}, v_{\max}]\Big)$$
   $$x_{i,j} \leftarrow \text{clamp}(x_{i,j} + v_{i,j},\; [0, 100])$$
   where $v_{\max} = \text{maxVelocity} \times 100$ (default `0.16 * 100 = 16` map units/step) and $r_1, r_2 \sim U(0, 1)$.
2. **Repair & Memory Update:**
   - Repairs $x_i$ to a feasible network and evaluates $J(x_i)$.
   - Updates personal best $p_i$ if $J(x_i) < J(p_i)$, and global best $g$ if $J(x_i) < J(g)$.

**Default PSO Controls:** `swarmSize = 12` particles, `inertia` ($\omega$) `= 0.72`, `cognitive` ($c_1$) `= 1.49`, `social` ($c_2$) `= 1.49`, `maxVelocity = 0.16`.

---

## 7. Fair Comparison & Visualization Design

1. **Exact Budget Parity:** Both algorithms stop at the exact same objective-evaluation budget (`Quick: 360`, `Standard: 720`, `Detailed: 1,440`). Note: 1 ABC generation uses up to $2 \times \text{colonySize}$ evaluations (employed + onlooker, plus any scouts), whereas 1 PSO generation uses $\text{swarmSize}$ evaluations—so comparing by **evaluations** (not generations) is essential for fairness.
2. **Deterministic, Independent Random Streams:** Both use `makeRng` (Mulberry32) derived from the user's `seed`, but salted separately (`0x13579BDF` for ABC, `0x2468ACE0` for PSO). Re-running the same seed reproduces the exact same numbers.
3. **Genuine Convergence Plots:** Every point on the convergence line chart (`Best-So-Far Objective Value` vs. `Objective Function Evaluations`) comes from actual evaluations.
4. **3D Visualization (`Neighborhood3D.tsx`):**
   - Uses Three.js scissor/viewport rendering to show **ABC (left)** and **PSO (right)** on the exact same 3D neighbourhood with synchronized `OrbitControls`.
   - Smoothly interpolates (`lerp`) agent markers between real successive states for visual clarity; **playback speed (`0.5×`–`4×`) never alters the optimization math**.
   - Shows: buildings, parks, road grid, restricted zones (striped), candidate sites (green hexagons = accessible, grey = too far), clusters (colored by vulnerability), bees/food sources (ABC), particles/personal-best rings/trails (PSO), proposed water kiosks, coverage rings, and nearest-station dashed assignment lines.

---

## 8. Application Pages & Analysis Tools

1. **Simulation Page:**
   - Configure **Community Scenario** (scenario, clusters `8–12`, stations `2–5`, installation budget `K–15`, demand intensity, vulnerability priority, walking threshold, detour factor, restricted parcels toggle, evaluation budget, random seed).
   - Configure **ABC** and **PSO** hyperparameters independently.
   - Control playback (**Run New Comparison**, **Pause/Resume**, **Replay Saved Seed**, **Reset**, **Speed**), inspect any cluster, candidate site, or kiosk by clicking it in 3D, and watch live metrics + convergence.
2. **Results Page:**
   - **Final Networks Table:** Side-by-side comparison of `J(S)`, station coordinates, weighted avg walking distance, covered/unserved residents, worst-served cluster, max distance, access disparity (weighted SD), installation cost, feasibility (`Yes/No`), and evaluations.
   - **Convenient Access Bar Chart:** Residents within threshold per locality for ABC vs. PSO.
   - **Scenario Lab:** Re-runs the exact same seed, budget, and parameters on another scenario to show how demand geography changes the optimal network.
   - **Repeated-Run Analysis:** Runs **5, 10, or 20 paired seeds** (`seed + 1 ... seed + N`) and reports Best, Worst, Mean, Median, Std. Deviation, Avg. Evaluations, Avg. Runtime (ms), and descriptive win rate.
   - **Parameter Playground:** One-at-a-time sensitivity test comparing a **Lower** vs. **Higher** setting for `PSO inertia` (`0.40` vs `0.98`), `PSO social` (`0.70` vs `2.30`), `ABC abandonment` (`8` vs `48`), or `ABC colony size` (`8` vs `32`).
3. **How It Works Page:** Concise reference cards for ABC, PSO, the shared objective, control effects, and SDG framing.

---

## 9. Verification & Current Status

Running `npm test` executes `tests/*.test.ts` and passes **16 / 16 unit tests**, covering:
- Deterministic reproducibility and independent ABC/PSO random streams
- Exact evaluation-budget enforcement
- ABC employed/onlooker exploration and scout replacement after `abcLimit`
- Feasible multi-station network optimization for both ABC and PSO
- Network repair (station count, spacing $\ge 12$, budget, road access, restricted zones)
- Threshold-only reporting vs. objective-affecting controls, canonicalization, and 2D benchmark optima.

---

## 10. Suggested 5-Minute Presentation Flow

1. **Problem & Motivation (45s):** Introduce emergency water-point placement during heatwaves, why it's a multi-objective constrained spatial problem, and clearly state the synthetic educational nature of the Bengaluru-inspired model.
2. **Model & Constraints (60s):** Show the **Experiment Configuration** panel—explain $K$ stations, 36 candidate sites, restricted zones, detour-adjusted walking distance, and the 4-term objective $J = 0.45D + 0.25U + 0.20I + 0.10C$.
3. **Live 3D Comparison (90s):** Click **Run New Comparison** on default `Balanced Demand` (seed `2026`). Point out ABC (employed/onlooker/scout food sources on the left) vs. PSO (particles, velocity trails, personal bests on the right), click a cluster or kiosk to show the inspector, and watch the live convergence curve drop.
4. **Results & Deeper Analysis (75s):** Switch to **Results**. Walk through the comparison table (highlighting not just $J$, but worst-served cluster and access disparity), the per-cluster bar chart, and run **Repeated-Run Analysis (10 runs)** or **Scenario Lab** (`Heatwave Emergency`) to show how results vary across seeds and geographies.
5. **Takeaways & Limitations (30s):** Summarize when ABC's scout diversification helps vs. PSO's momentum/memory, and reiterate limitations (Euclidean detour vs. real road graph, synthetic data).

---

## 11. Likely Professor Q&A (Cheat Sheet)

- **Q: Why do you repair continuous coordinates to discrete candidate sites instead of using a purely discrete/binary optimizer?**
  - *A:* Standard ABC and PSO are defined in continuous space ($\mathbb{R}^{2K}$). Keeping continuous positions and velocities preserves each algorithm's native update equations (perturbation and momentum), while `repairNetwork()` acts as a deterministic feasibility projection onto valid road-accessible, budget-compliant sites without duplicates or crowding.
- **Q: Why does ABC sometimes do better than PSO (or vice versa) on different seeds?**
  - *A:* Neither algorithm is universally superior (consistent with the No Free Lunch theorem). With a tight evaluation budget (`720`), PSO can converge quickly via global-best attraction, while ABC's onlooker selection + scout replacement helps escape local optima when particles prematurely cluster around a suboptimal network. That is why we include **Repeated-Run Analysis** (5–20 paired seeds) and **Parameter Playground**.
- **Q: Why is the `Convenient walking threshold` (`1.5 km`) different from the `2.5 km` in the objective $U$?**
  - *A:* `2.5 km` is a fixed planning reference so the optimization objective $J(S)$ stays comparable when a user adjusts the reporting threshold (`1.0–3.0 km`) to inspect how many residents fall within stricter or looser walking limits.
- **Q: How do you ensure the comparison between ABC and PSO is fair?**
  - *A:* Both receive the exact same scenario, demand weights, candidate sites, repair rules, objective function, and **total objective-evaluation budget** (not generation count, since ABC evaluates roughly $2\times$ colony size per cycle while PSO evaluates $1\times$ swarm size). Their PRNG streams are seeded from the same base seed but salted independently.
- **Q: What happens if the installation budget is too low for the chosen number of stations?**
  - *A:* The UI enforces `installationBudget >= stationCount` (since the cheapest candidate sites cost `1` credit each), and `repairNetwork()` reserves at least `1` credit per remaining station so a feasible network is always guaranteed.
