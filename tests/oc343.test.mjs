import {test} from 'node:test';import assert from 'node:assert/strict';import {cacheTrace,requests,gib} from '../src/lib/oc343.ts';
test('slide 18: 7 hits, 3 misses with an empty three-slot cache',()=>{const t=cacheTrace(requests,3);assert.equal(t.filter(x=>x.hit).length,7);assert.equal(t.filter(x=>!x.hit).length,3);assert.deepEqual(t.filter(x=>!x.hit).map(x=>x.data),['A','B','C']);});
test('LRU capacity and replacement',()=>{const t=cacheTrace(['A','B','A','C','B'],2);assert.deepEqual(t.map(x=>x.hit),[false,false,true,false,false]);assert.ok(t.every(x=>x.cache.length<=2));});
test('decimal TB converted to binary GiB',()=>assert.equal(Math.round(gib(1)),931));
