export const cpuUse=(p:number,n:number)=>1-Math.pow(p,n);
export const speedup=(s:number,n:number)=>1/(s+(1-s)/n);
type Segment={label:string;start:number;end:number};
type Schedule={cpu:Segment[];io:Segment[]};
const seg=(label:string,start:number,end:number)=>({label,start,end});
export const mono:Schedule={cpu:['A','B','C'].flatMap((k,i)=>[seg(k,i*6,i*6+2),seg('idle',i*6+2,i*6+4),seg(k,i*6+4,i*6+6)]),io:['A','B','C'].map((k,i)=>seg('E/S '+k,i*6+2,i*6+4))};
export const multi:Schedule={cpu:['A','B','A','C','B','C'].map((k,i)=>seg(k,i*2,i*2+2)),io:[seg('E/S A',2,4),seg('E/S B',4,6),seg('E/S C',8,10)]};
// Illustrative demands A=2, B=4, C=1, D=2; one quantum per turn.
export const rrOrder=['A','B','C','D','A','B','D','B','B'];
