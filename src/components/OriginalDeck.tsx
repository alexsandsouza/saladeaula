import {useEffect,useRef,useState} from 'react';
export type OriginalFrame={image:string;text:string};
export type OriginalDeck={schema:'sala-original-v1';oc:341;sourceSha256:string;slides:{number:number;frames:OriginalFrame[]}[]};
const MAX_BYTES=25*1024*1024;
function validateDeck(d:OriginalDeck,hosted:boolean):OriginalDeck{
 if(!d||d.schema!=='sala-original-v1'||d.oc!==341||!/^[a-f0-9]{64}$/.test(d.sourceSha256)||!Array.isArray(d.slides)||d.slides.length!==29||!d.slides.every((s:OriginalDeck['slides'][number],i:number)=>s.number===i+1&&Array.isArray(s.frames)&&s.frames.length>0&&s.frames.length<=20&&s.frames.every((f:OriginalFrame,j:number)=>typeof f.text==='string'&&typeof f.image==='string'&&(hosted?f.image==='oc341-original/s'+String(i+1).padStart(2,'0')+'-f'+j+'.webp':/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(f.image)))))throw new Error('Arquivo de apresentação inválido.');
 return d;
}
export function parseOriginal(html:string):OriginalDeck{
 if(html.length>MAX_BYTES)throw new Error('Arquivo maior que 25 MB.');
 const match=html.match(/<script\s+id="oc341-source"\s+type="application\/json">([\s\S]*?)<\/script>/);
 if(!match)throw new Error('Selecione o HTML original OC341 preparado para o Sala de Aula.');
 return validateDeck(JSON.parse(match[1]),false);
}
export function useOriginalDeck(){
 const [deck,setDeck]=useState<OriginalDeck|null>(null);
 const [error,setError]=useState('');
 const [loading,setLoading]=useState(true);
 const input=useRef<HTMLInputElement>(null);
 useEffect(()=>{const controller=new AbortController();
  fetch(new URL('oc341-original/manifest.json',document.baseURI),{signal:controller.signal,credentials:'same-origin'}).then(async r=>{if(!r.ok)throw new Error('Apresentação original indisponível.');const d=validateDeck(await r.json(),true);if(!controller.signal.aborted)setDeck(v=>v||d)}).catch(()=>{if(!controller.signal.aborted)setError('Não foi possível carregar o original. Você pode importar o HTML ou usar a versão FAROL.')}).finally(()=>{if(!controller.signal.aborted)setLoading(false)});
  return()=>controller.abort();
 },[]);
 const open=()=>input.current?.click();
 async function importFile(file:File|undefined){
  if(!file)return;setError('');setLoading(true);
  try{if(file.size>MAX_BYTES)throw new Error('Arquivo maior que 25 MB.');setDeck(parseOriginal(await file.text()))}
  catch(e){setError(e instanceof Error?e.message:'Não foi possível abrir a apresentação.')}
  finally{setLoading(false);if(input.current)input.current.value=''}
 }
 return {deck,error,loading,input,open,importFile};
}
export function OriginalCanvas({frame,number,phase,count,onAdvance}:{frame:OriginalFrame;number:number;phase:number;count:number;onAdvance:()=>void}){
 return <figure className="original-canvas" aria-label={'Slide original '+number}><img src={frame.image} alt={frame.text} onClick={onAdvance} draggable={false}/><figcaption className="original-sr">Slide {number}{count>1?' · etapa '+(phase+1)+' de '+count:''}</figcaption></figure>;
}
