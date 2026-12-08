import {useEffect,useRef,useState} from 'react';
export type OriginalFrame={image:string;text:string};
export type OriginalDeck={schema:'sala-original-v1';oc:number;sourceSha256:string;slides:{number:number;frames:OriginalFrame[]}[]};
const MAX_BYTES=25*1024*1024;
function validateDeck(d:OriginalDeck,hosted:boolean,oc=341,total=29):OriginalDeck{
 if(!d||d.schema!=='sala-original-v1'||d.oc!==oc||!/^[a-f0-9]{64}$/.test(d.sourceSha256)||!Array.isArray(d.slides)||d.slides.length!==total||!d.slides.every((s:OriginalDeck['slides'][number],i:number)=>s.number===i+1&&Array.isArray(s.frames)&&s.frames.length>0&&s.frames.length<=20&&s.frames.every((f:OriginalFrame,j:number)=>typeof f.text==='string'&&typeof f.image==='string'&&(hosted?f.image==='oc'+oc+'-original/s'+String(i+1).padStart(2,'0')+'-f'+j+'.webp':/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(f.image)))))throw new Error('Arquivo de apresentação inválido.');
 return d;
}
export function parseOriginal(html:string):OriginalDeck{
 if(html.length>MAX_BYTES)throw new Error('Arquivo maior que 25 MB.');
 const match=html.match(/<script\s+id="oc341-source"\s+type="application\/json">([\s\S]*?)<\/script>/);
 if(!match)throw new Error('Selecione o HTML original OC341 preparado para o Sala de Aula.');
 return validateDeck(JSON.parse(match[1]),false);
}
export function useOriginalDeck(oc:number,total:number){
 const [state,setState]=useState<{oc:number;deck:OriginalDeck|null;error:string;loading:boolean}>({oc,deck:null,error:'',loading:true});
 const current=state.oc===oc?state:{oc,deck:null,error:'',loading:true};
 const {deck,error,loading}=current;
 const input=useRef<HTMLInputElement>(null);
 useEffect(()=>{const controller=new AbortController();
  setState({oc,deck:null,error:'',loading:true});
  fetch(new URL('oc'+oc+'-original/manifest.json',document.baseURI),{signal:controller.signal,credentials:'same-origin'}).then(async r=>{if(!r.ok)throw new Error('Apresentação original indisponível.');const d=validateDeck(await r.json(),true,oc,total);if(!controller.signal.aborted)setState({oc,deck:d,error:'',loading:false});}).catch(()=>{if(!controller.signal.aborted)setState({oc,deck:null,error:'Não foi possível carregar a apresentação.',loading:false});});
  return()=>controller.abort();
 },[oc,total]);
 const open=()=>input.current?.click();
 async function importFile(file:File|undefined){
  if(!file||oc!==341)return;setState({oc,deck:null,error:'',loading:true});
  try{if(file.size>MAX_BYTES)throw new Error('Arquivo maior que 25 MB.');const d=parseOriginal(await file.text());setState(v=>v.oc===oc?{oc,deck:d,error:'',loading:false}:v);}
  catch(e){setState(v=>v.oc===oc?{oc,deck:null,error:e instanceof Error?e.message:'Não foi possível abrir a apresentação.',loading:false}:v);}
  finally{if(input.current)input.current.value=''}
 }
 return {deck,error,loading,input,open,importFile};
}
export function OriginalCanvas({frame,number,phase,count,onAdvance}:{frame:OriginalFrame;number:number;phase:number;count:number;onAdvance:()=>void}){
 return <figure className="original-canvas" aria-label={'Slide original '+number}><img src={frame.image} alt={frame.text} onClick={onAdvance} draggable={false}/><figcaption className="original-sr">Slide {number}{count>1?' · etapa '+(phase+1)+' de '+count:''}</figcaption></figure>;
}
