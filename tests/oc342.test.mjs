import {test} from 'node:test';import assert from 'node:assert/strict';import {cpuUse,speedup,mono,multi,rrOrder} from '../src/lib/oc342.ts';
test('CPU utilization example',()=>{assert.ok(Math.abs(cpuUse(.8,10)-.8926258176)<1e-9);assert.equal(cpuUse(.5,0),0);});
test('Amdahl 25 percent serial',()=>{assert.equal(speedup(.25,2),1.6);assert.ok(Math.abs(speedup(.25,8)-2.909090909)<1e-8);});
test('same CPU work and nonoverlapping I/O',()=>{for(const s of [mono,multi]){assert.equal(s.cpu.filter(x=>x.label!=='idle').reduce((n,x)=>n+x.end-x.start,0),12);for(const io of s.io)assert.equal(s.cpu.some(c=>c.label===io.label.slice(4)&&c.start<io.end&&c.end>io.start),false);}assert.equal(mono.cpu.at(-1).end,18);assert.equal(multi.cpu.at(-1).end,12);});
test('round robin completion order',()=>{assert.deepEqual([...new Set(rrOrder.slice().reverse())].reverse(),['C','A','D','B']);});
