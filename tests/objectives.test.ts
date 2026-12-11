import { test } from 'node:test'; import assert from 'node:assert/strict'; import { objective, evaluate, benchmarks } from '../src/lib/objectives';
test('benchmark optima are zero within numerical tolerance',()=>{for(const b of benchmarks)assert.ok(Math.abs(objective(b.id,b.optimum))<1e-8,b.name);});
test('known Sphere value and evaluator counts exactly one call',()=>{assert.equal(objective('sphere',[3,4]),25);const c={value:0};assert.equal(evaluate('sphere',[3,4],[-5.12,5.12],c),25);assert.equal(c.value,1);});
test('evaluator rejects invalid and out-of-bounds positions',()=>{const c={value:0};assert.throws(()=>evaluate('sphere',[6,0],[-5,5],c));assert.throws(()=>evaluate('sphere',[NaN,0],[-5,5],c));assert.equal(c.value,0);});
