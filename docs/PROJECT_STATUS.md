# Project status

## Current concept

OptiSwarm is a synthetic educational comparison of ABC and PSO for locating a configurable network of 2–5 temporary emergency water stations in a fictional Bengaluru-inspired neighbourhood. Each optimizer candidate is a complete station network. Both algorithms use the same seeded demand, accessible candidate sites, evaluator, constraints and objective-evaluation budget.

## Implemented

- Four scenarios and seeded asymmetric population, density, water-demand and vulnerability values for 8–12 locality clusters.
- Road-proximity candidate parcels with synthetic costs and suitability; restricted compounds, lake and construction zones; station spacing, count and installation-budget repair.
- Shared normalized objective for distance, unmet demand, access disparity and installation cost; nearest-station assignments and community impact metrics.
- Independent ABC food-source phases and PSO velocity/personal-best/global-best search over full `2K` network vectors.
- Separate ABC/PSO settings; shared scenario, station count, demand and vulnerability weights, coverage threshold, detour, restrictions, cost budget, seed and evaluation presets.
- Paired interactive 3D neighbourhood maps with candidate parcels, cluster demand, restricted zones, multi-kiosk networks, coverage rings, assignment links, bees, particles, personal bests, trails and synchronized cameras.
- Inspectable clusters, candidate sites and kiosks; pause, resume, reset, replay and playback controls; convergence, final comparison, repeated-seed analysis, scenario lab and parameter playground.
- Responsive layout, dark/light theme, Results and How It Works pages.

## Modeling limits

The neighbourhood names are labels, not real locality positions. Population, coordinates, demand, vulnerability, candidate-site costs and suitability are simulated. Candidate accessibility is simplified to proximity to the illustrative street grid. Walking distances use a detour-adjusted Euclidean estimate rather than actual street routing. Coverage and unserved population are threshold-based estimates; no municipal, health or real service outcome is inferred.

## Validation

- `npm run test`: 16 tests passed, covering seeded scenarios, candidate accessibility, repair and constraints, shared objective components, threshold-only reporting, assignment metrics, ABC scout behavior, feasible multi-station ABC/PSO runs, reproducibility and exact evaluation budgets.
- `npm run lint -- --quiet`: passed.
- `npx tsc --noEmit`: passed.
- `npm run build`: passed; the `/` route prerenders as a static page.
- Browser-driven WebGL appearance and interaction were not smoke-tested; Three.js initializes client-side, while production build and type checks pass.
