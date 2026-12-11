# Algorithm explanation

## Artificial Bee Colony (ABC)

A food source is one complete `K`-station network. An employed bee changes station coordinates around its current source and evaluates the repaired network; greedy selection keeps the better solution. Onlookers choose food sources using fitness-weighted probabilities and explore further alternatives. A stagnation counter triggers a scout to replace an abandoned source with a new feasible network. The best-so-far network is retained.

## Particle Swarm Optimization (PSO)

A particle is one complete `K`-station network with a `2K`-coordinate velocity vector. It remembers its own best network and follows the swarm's global best using inertia plus cognitive and social attractions. Movement is velocity-limited, bounded and passed through the same network repair as ABC.

## Fair comparison and animation

Both algorithms use identical seeded demand data, candidate sites, objective weights, feasibility rules and evaluation budgets. Their random streams and populations are independent. Every plotted convergence point comes from actual objective evaluations. Three.js smoothly interpolates actual successive states: ABC bees show food-source search candidates and scout replacements; PSO markers show particle networks, personal bests and trails. Visual playback does not affect the optimization result.
