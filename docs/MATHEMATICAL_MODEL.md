# Mathematical model

## Decision

A network is `S = {(x₁,y₁), …, (xK,yK)}`, with `K ∈ {2,…,5}`. The search uses a `2K` dimensional vector. Algorithm coordinates are continuously proposed and repaired to eligible candidate parcels while preserving station slot identity. Final station labels sort by `(x,y)` so equivalent unordered networks display consistently.

## Synthetic demand

For cluster `i`, the effective objective demand is

`Wᵢ = Pᵢ × (Pᵢ/1000)^(q−1) × Rᵢ × [1 + (v−1)Vᵢ]`

where `Pᵢ` is seeded simulated population, `q` is demand intensity, `Rᵢ` is scenario priority, `Vᵢ ∈ [0,1]` is synthetic vulnerability, and `v` is the user-selected vulnerability priority.

The nearest proposed station is assigned to each cluster. Estimated distance is

`dᵢ(S) = minⱼ ||(xⱼ,yⱼ) − (Xᵢ,Yᵢ)||₂ × 0.1 × detour × Aᵢ km`

where `Aᵢ` is a scenario access factor. The detour-adjusted Euclidean estimate is not road routing. Candidate installation parcels are filtered by proximity to the illustrative road grid, then by optional restricted-zone exclusion.

## Shared objective

`J(S) = 0.45D + 0.25U + 0.20I + 0.10C`

- `D = Σ(Wᵢdᵢ)/ΣWᵢ / dmax`: normalized demand-weighted average distance.
- `U = Σ(Wᵢ 1[dᵢ > 2.5 km])/ΣWᵢ`: unmet demand beyond the fixed planning reference. The selected coverage threshold does not alter this objective.
- `I = sqrt(Σ(Wᵢ(dᵢ−d̄)²)/ΣWᵢ)/dmax`: normalized weighted standard deviation of cluster access distance.
- `C = Σ cost(siteⱼ)/(3K)`: normalized synthetic installation cost for the selected number of stations.

`dmax` is the largest possible map distance after detour and scenario access modifiers. Feasibility repair enforces bounds, candidate accessibility, restricted zones, at least 12 map units between stations and total installation cost no greater than the user's budget. The default budget is 9 cost credits for 3 stations.

## Reported community measures

Population coverage uses raw simulated residents whose nearest station is within the user-selected threshold. The evaluator also returns the unserved population under that threshold, demand-weighted average distance, worst-served locality, maximum cluster distance, access disparity, station count, cost, cluster assignments and each objective component. “Unserved” is a threshold-based model label, not a real service measurement.

Scenarios change seeded population multipliers, priority weights or access factors. The seed deterministically generates population/density/demand variation. All locality labels, coordinates, road geometry, candidate locations, costs, priorities and outcomes are synthetic.
