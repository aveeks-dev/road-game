import test from 'node:test';
import assert from 'node:assert/strict';
import {teams,distance,solve,greedy} from './solver.mjs';

function bruteForce(matrix, remaining, roundTrip, from=0) {
  if (!remaining.length) return roundTrip ? matrix[from][0] : 0;
  return Math.min(...remaining.map(next =>
    matrix[from][next]+bruteForce(matrix,remaining.filter(stop=>stop!==next),roundTrip,next)));
}
for (const roundTrip of [false,true]) {
  test(`matches exhaustive search for ${roundTrip ? 'return' : 'open'} route`, () => {
    for (let start=0; start<7; start++) {
      const subset = teams.slice(start,start+6);
      const matrix = subset.map(a=>subset.map(b=>distance(a,b)));
      const result = solve(matrix,roundTrip);
      assert(Math.abs(result.cost-bruteForce(matrix,[1,2,3,4,5],roundTrip)) < 1e-8);
      assert(result.cost <= greedy(matrix,roundTrip).cost+1e-8);
      assert.equal(result.path[0],0);
      assert.deepEqual(result.path.slice(1, roundTrip ? -1 : undefined).sort(),[1,2,3,4,5]);
      if (roundTrip) assert.equal(result.path.at(-1),0);
      const distanceFromPath = result.path.slice(1).reduce((sum,next,index)=>sum+matrix[result.path[index]][next],0);
      assert(Math.abs(result.cost-distanceFromPath)<1e-8);
    }
  });
}
test('one stop and full 13-stop fixture', () => {
  const single = [[0,1],[1,0]];
  assert.deepEqual(solve(single,true),{path:[0,1,0],cost:2});
  const full = teams.map(a=>teams.map(b=>distance(a,b)));
  const result = solve(full,true);
  assert.equal(new Set(result.path).size,14);
  assert(result.cost <= greedy(full,true).cost);
});
