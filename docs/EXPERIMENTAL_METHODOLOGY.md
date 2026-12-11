# Experimental methodology

One displayed run gives ABC and PSO the same deterministic scenario, objective, bounds, initial candidate positions and 720-evaluation budget. The initialization uses the same seed so candidates begin at the same locations; algorithm updates use separate seeded random streams. Best-so-far distance is recorded against actual objective evaluations.

Population-weighted average distance is the optimized measure. The final comparison also reports active residents within 1.5 km, population coverage, worst-served cluster and improvement against `(50,50)`. Those are calculated from each algorithm's actual final best location.

The Results view also offers 10, 30 or 50 paired seeds. For each pair, both optimizers share their initial candidates and budget; update streams remain independent. It reports mean objective, mean resident coverage and paired objective wins/ties. This small educational comparison is not a general claim of algorithm superiority. A different seed or scenario can change the result. Synthetic clusters and straight-line estimates do not substitute for local service planning data or road routing.
