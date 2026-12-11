export type Point = [number, number];
export type FunctionId = 'sphere' | 'rastrigin' | 'ackley' | 'rosenbrock';
export type Benchmark = { id: FunctionId; name: string; equation: string; bounds: [number, number]; optimum: Point; description: string; target: number };
export const benchmarks: Benchmark[] = [
  { id: 'sphere', name: 'Sphere', equation: 'f(x,y) = x² + y²', bounds: [-5.12, 5.12], optimum: [0, 0], description: 'A smooth, convex baseline for measuring convergence.', target: 0.01 },
  { id: 'rastrigin', name: 'Rastrigin', equation: 'f(x,y) = 20 + x² + y² − 10(cos 2πx + cos 2πy)', bounds: [-5.12, 5.12], optimum: [0, 0], description: 'A multimodal landscape with many local minima.', target: 1 },
  { id: 'ackley', name: 'Ackley', equation: 'f(x,y) = −20e^(−0.2√(0.5r²)) − e^(0.5Σcos 2πxᵢ) + e + 20', bounds: [-5, 5], optimum: [0, 0], description: 'A broad basin surrounding a finely corrugated centre.', target: 0.1 },
  { id: 'rosenbrock', name: 'Rosenbrock', equation: 'f(x,y) = 100(y − x²)² + (1 − x)²', bounds: [-2.048, 2.048], optimum: [1, 1], description: 'A narrow curved valley leading to the global minimum.', target: 1 }
];
export function objective(id: FunctionId, [x, y]: Point): number {
  switch (id) {
    case 'sphere': return x * x + y * y;
    case 'rastrigin': return 20 + x*x + y*y - 10 * (Math.cos(2*Math.PI*x) + Math.cos(2*Math.PI*y));
    case 'ackley': return -20 * Math.exp(-0.2 * Math.sqrt(0.5*(x*x+y*y))) - Math.exp(0.5*(Math.cos(2*Math.PI*x)+Math.cos(2*Math.PI*y))) + Math.E + 20;
    case 'rosenbrock': return 100*(y-x*x)**2 + (1-x)**2;
  }
}
export function makeRng(seed: number) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function evaluate(id: FunctionId, p: Point, bounds: [number, number], count: { value: number }) { if (p.length !== 2 || p.some(v => !Number.isFinite(v))) throw new Error('Candidate must contain two finite coordinates.'); if (p.some(v => v < bounds[0] || v > bounds[1])) throw new Error('Candidate lies outside the search boundaries.'); count.value++; return objective(id, p); }
export function clamp(v: number, b: [number, number]) { return Math.max(b[0], Math.min(b[1], v)); }
