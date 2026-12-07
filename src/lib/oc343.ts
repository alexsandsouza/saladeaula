export const requests=['A','B','A','A','C','B','A','C','A','B'];
export function cacheTrace(sequence:string[],capacity:number){const cache:string[]=[];const trace:{data:string;hit:boolean;cache:string[]}[]=[];for(const data of sequence){const index=cache.indexOf(data);const hit=index>=0;if(hit)cache.splice(index,1);cache.push(data);if(cache.length>capacity)cache.shift();trace.push({data,hit,cache:[...cache]});}return trace;}
export const gib=(decimalTB:number)=>decimalTB*1e12/1024**3;
