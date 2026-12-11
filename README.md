# OptiSwarm

**OptiSwarm: Intelligent Emergency Water Distribution Network Planning Using Artificial Bee Colony and Particle Swarm Optimization**

> Two swarm algorithms. One synthetic neighbourhood. Better access through thoughtful placement.

## Motivation

During an extreme heat event, residents may need convenient access to temporary drinking-water points. OptiSwarm is an educational planning simulator: it compares two swarm algorithms as they select a small network of station sites to improve access across residential clusters.

The map is Bengaluru-inspired by locality names only. **All coordinates, population values, demand, candidate sites, costs and access conditions are simulated.** It does not use Bengaluru census, GIS or road-routing data.

## Run locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Choose a scenario, seed, cluster count, station count and installation budget. Configure ABC and PSO independently, then start the comparison. Both receive the same scenario, demand, candidate sites, constraints, evaluator and evaluation budget. Use the paired 3D views to orbit, zoom, pan, switch camera angle, inspect clusters, follow each search and see assigned coverage. Results contains the final networks, convergence, repeated runs and parameter/scenario experiments.

## Optimization model

A candidate solution is a set of `K` station coordinates, where `K` is 2–5. For each cluster, the evaluator assigns demand to its nearest station. Distances use Euclidean map distance × `0.1 km` per map unit × an adjustable detour factor and the scenario's synthetic access factor. They are estimates, not road-route distances.

The shared minimized score is:

`J(S) = 0.45D + 0.25U + 0.20I + 0.10C`

- `D`: demand-weighted average nearest-station distance, normalized by the maximum map distance.
- `U`: demand share farther than a fixed 2.5 km planning reference; the user-selected threshold is used for reported coverage only.
- `I`: demand-weighted standard deviation of cluster distances, normalized by the map distance, to represent unequal access.
- `C`: total synthetic installation cost divided by the maximum cost for the selected station count.

Demand weights combine simulated population, scenario priority, population intensity and vulnerability priority. Candidate sites have fixed synthetic costs and a suitability score. Sites must be road-accessible by proximity to the illustrative street grid. A common repair step snaps continuous algorithm proposals to eligible sites, prevents duplicates, enforces minimum spacing, map bounds, restricted parcels and the selected installation budget. Displayed station numbering is canonicalized by coordinate; optimizer dimensions preserve station identity during movement.

## Algorithms and fair comparison

ABC represents a complete network as a food source. Employed bees perturb station coordinates and greedily keep improvements; onlookers choose sources by fitness-weighted probability; scouts replace stagnated sources. PSO represents a complete network as a particle with a velocity vector, personal best and swarm global best. Both use the same evaluator and exact objective-evaluation budget. Their initialization and update random streams are independent and reproducible from the seed. No winner is prescribed.

The Results page reports actual convergence, network objective, average and maximum access distances, covered and unserved residents, worst-served locality, installation cost and access disparity. Optional repeated runs use paired independent seeds and are descriptive; no significance claim is made.

## Architecture and technology

- Next.js / React and TypeScript provide the application and experiment controls.
- `src/lib/neighbourhood.ts` contains seeded scenario data, candidate sites, network repair, shared objective evaluation and impact metrics.
- `src/lib/algorithms.ts` contains the independent ABC and PSO engines and evaluation histories.
- `src/app/Neighborhood3D.tsx` renders the shared low-poly neighbourhood and algorithm-specific search overlays with Three.js.
- `src/app/page.tsx` coordinates experiments, playback, charts and results.

## Limitations

This is a synthetic educational model, not a municipal deployment plan. Street artwork is illustrative; accessibility uses a simple candidate-site proximity rule and a straight-line distance estimate, not a routable street graph. Population, vulnerability, water demand, station costs and installation suitability are assumptions. Results cannot establish real health or service outcomes.

## Validation

Run `npm run test`, `npm run lint`, `npx tsc --noEmit` and `npm run build` to check the model and application.
