import {test} from 'node:test';import assert from 'node:assert/strict';import {pipelineCycles,stageAt,rates} from '../src/lib/oc344.ts';
test('pipeline original example: 4 instructions',()=>assert.deepEqual(pipelineCycles(4),{serial:12,pipeline:6,gain:2}));
test('pipeline speedup tends to three',()=>{assert.equal(pipelineCycles(1).gain,1);assert.equal(pipelineCycles(10).gain,2.5);assert.ok(Math.abs(pipelineCycles(100).gain-2.94117647)<1e-6);});
test('pipeline executes each instruction in three stages',()=>{for(const p of [true,false])for(let j=0;j<4;j++)assert.deepEqual(Array.from({length:12},(_,i)=>stageAt(j,i,p)).filter(x=>x>=0),[0,1,2]);});
test('range of I/O transfer rates',()=>assert.equal(rates.at(-1)[1]/rates[0][1],3200000000));
