import {test} from 'node:test';import assert from 'node:assert/strict';import {schedule} from '../src/lib/schedule.ts';
test('FCFS executes complete bursts in arrival order',()=>{const r=schedule('FCFS',2);assert.deepEqual(r.segments,[{id:'P1',start:0,end:5},{id:'P2',start:5,end:8},{id:'P3',start:8,end:10}]);assert.equal(r.average,13/3)});
test('Round Robin with quantum 2 rotates processes and completes all bursts',()=>{const r=schedule('RR',2);assert.deepEqual(r.segments.map(s=>s.id),['P1','P2','P3','P1','P2','P1']);assert.equal(r.segments.at(-1).end,10);assert.equal(r.average,15/3)});
test('quantum limits preserve total processing time',()=>{for(let q=1;q<=5;q++){const r=schedule('RR',q);assert.equal(r.segments.at(-1).end,10);assert.ok(r.segments.every(s=>s.end-s.start<=q));}});
