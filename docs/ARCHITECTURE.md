# Architecture

The application is a Next.js client app. `src/lib/algorithms.ts` contains the dimension-independent ABC/PSO optimizer (`OptimizationProblem`, `createOptimizer`, `optimizerStep`, `runProblemToCompletion`). The retained mathematical benchmark functions adapt to the same engine in `src/lib/objectives.ts`.

`src/lib/neighbourhood.ts` owns the deterministic synthetic cluster data, three scenario variants, walking-distance scale, shared objective and final-location metrics. `src/app/page.tsx` coordinates both optimizer contexts, playback controls, genuine state snapshots, visual interpolation, the shared SVG map, and comparison results. `src/app/globals.css` defines the map design, responsive layout, and dark/light themes.

Both optimizers share initial candidate positions, scenario, bounds, evaluator and evaluation budget. Their update streams are independently seeded. The browser runs each algorithm in alternating scheduled steps. There is no API, worker, database, or external population data service.
