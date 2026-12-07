import React,{useState,useEffect} from 'react';
import type {ReactNode} from 'react';
import {schedule, jobs} from '../lib/schedule';
export type Block =
 | {kind:'image';src:string;alt:string;caption:string;credit:string;source:string;license:string}
 | {kind:'table';headers:string[];rows:string[][];caption:string}
 | {kind:'chart';title:string;unit:string;values:{label:string;value:number}[];caption:string}
 | {kind:'mindmap';center:string;nodes:{title:string;body:string}[]}
 | {kind:'timeline';steps:{title:string;body:string}[]}
 | {kind:'illustration'}
 | {kind:'simulation'}
 | {kind:'queue'}
 | {kind:'flashcard';question:string;answer:string}
 | {kind:'exercise';prompt:string;criteria:string[]};
const icons:Record<string,ReactNode>={
 cpu:<><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/></>,
 book:<><path d="M12 7c-3-3-7-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V5c-3-1-7-1-10 2v15"/></>,
 layers:<><path d="m12 2 10 6-10 6L2 8zM2 12l10 6 10-6M2 16l10 6 10-6"/></>,
 chart:<><path d="M3 3v18h18M7 16v-4m5 4V8m5 8V5"/></>,
 target:<><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
 code:<><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/></>,
 bulb:<><path d="M9 18h6m-5 4h4M8 15a7 7 0 1 1 8 0l-1 2H9z"/></>,
 monitor:<><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v5m-5 0h10"/></>,
 check:<><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>,
 clock:<><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></>,
 image:<><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m3 19 6-6 4 4 4-6 4 4"/></>,
 search:<><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></>,
 expand:<><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></>,
 sun:<><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>,
 moon:<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>,
 menu:<path d="M3 5h18M3 12h18M3 19h18"/>,
 memory:<><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 9v6m4-6v6m4-6v6m4-6v6M6 18v3m4-3v3m4-3v3m4-3v3"/></>,
 folder:<path d="M3 6h7l2 3h9v11H3z"/>
};
export function Icon({name,size=24}:{name:string;size?:number}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]||icons.layers}</svg>}
function Frame({label,icon,children}:{label:string;icon:string;children:ReactNode}){return <section className="didactic"><div className="block-label"><Icon name={icon} size={19}/>{label}</div>{children}</section>}
function Illustration(){return <svg className="arch-svg" viewBox="0 0 680 245" role="img" aria-label="Aplicativos acima do núcleo do sistema operacional, conectado ao processador, memória e armazenamento"><rect x="10" y="8" width="660" height="229" rx="17" fill="var(--soft)" stroke="var(--line)"/>{['Navegador','Editor','Música'].map((v,i)=><g key={v}><rect x={52+i*198} y="26" width="180" height="44" rx="8" fill="var(--panel)" stroke="var(--line)"/><text x={142+i*198} y="53" textAnchor="middle" fill="var(--ink)" fontSize="18">{v}</text><path d={'M'+(142+i*198)+' 71v30'} stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 5" className="moving-line"/></g>)}<rect x="52" y="101" width="576" height="53" rx="10" fill="#245bc9"/><text x="340" y="134" textAnchor="middle" fill="white" fontSize="23" fontWeight="bold">Núcleo do sistema operacional</text>{['CPU','RAM','Disco'].map((v,i)=><g key={v}><path d={'M'+(142+i*198)+' 154v25'} stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 5" className="moving-line"/><rect x={52+i*198} y="179" width="180" height="40" rx="8" fill="var(--panel)" stroke="var(--line)"/><text x={142+i*198} y="204" textAnchor="middle" fill="var(--ink)" fontSize="18">{v}</text></g>)}</svg>}
function Simulation(){const [mode,setMode]=useState<'FCFS'|'RR'>('RR');const [quantum,setQuantum]=useState(2);const [cursor,setCursor]=useState(0);const [running,setRunning]=useState(false);const result=schedule(mode,quantum);const end=result.segments.at(-1)?.end||0;
 useEffect(()=>{if(!running)return;const t=window.setInterval(()=>setCursor(v=>Math.min(end,v+1)),650);return()=>window.clearInterval(t)},[running,end]);
 useEffect(()=>{if(cursor>=end)setRunning(false)},[cursor,end]);
 const reset=()=>{setCursor(0);setRunning(false)};
 const active=result.segments.find(s=>s.start<=cursor&&s.end>cursor);
 return <Frame label="Laboratório interativo · CPU" icon="cpu"><div className="sim-options"><label>Algoritmo <select value={mode} onChange={e=>{setMode(e.target.value as 'FCFS'|'RR');reset()}}><option value="RR">Round Robin</option><option value="FCFS">FCFS</option></select></label>{mode==='RR'&&<label>Quantum: {quantum} ms <input type="range" min="1" max="5" value={quantum} onChange={e=>{setQuantum(Number(e.target.value));reset()}}/></label>}<div className="sim-actions"><button onClick={()=>{if(cursor>=end)setCursor(0);setRunning(!running)}}>{running?'Pausar':'Executar'}</button><button onClick={()=>{setRunning(false);setCursor(v=>Math.min(end,v+1))}} disabled={cursor>=end}>+1 ms</button><button onClick={reset}>Reiniciar</button></div></div><div className="sim-stats"><div><small>Tempo simulado</small><strong>{cursor} / {end} ms</strong></div><div><small>CPU agora</small><strong>{active?.id||'Concluído'}</strong></div><div><small>Espera média final</small><strong>{result.average.toFixed(1)} ms</strong></div></div><div className="gantt" aria-label="Linha do tempo de execução">{result.segments.map((s,i)=><div key={i} className={'gantt-segment '+(cursor>=s.end?'done':cursor>=s.start?'now':'future')} style={{flex:s.end-s.start,background:jobs.find(j=>j.id===s.id)?.color}}><b>{s.id}</b><small>{s.start}–{s.end}</small></div>)}</div><div className="processes">{jobs.map(j=>{const elapsed=result.segments.filter(s=>s.id===j.id).reduce((sum,s)=>sum+Math.max(0,Math.min(s.end,cursor)-s.start),0);return <div key={j.id}><span>{j.id} · {j.label}</span><progress max={j.burst} value={elapsed}/><small>{elapsed}/{j.burst} ms</small></div>})}</div><p className="block-caption">Modelo didático: todos os processos chegam em t=0; uma CPU, sem custo de troca de contexto. A espera média é calculada sobre a execução completa.</p></Frame>}
function Photo({block:b}:{block:Extract<Block,{kind:'image'}>}){const [failed,setFailed]=useState(false);return <Frame label="Na prática · imagem real" icon="image"><figure className="photo-block">{failed?<div className="photo-fallback"><Icon name="monitor" size={44}/><p>Imagem indisponível. Consulte a fonte abaixo.</p></div>:<img src={b.src} alt={b.alt} loading="lazy" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>}<figcaption>{b.caption}<small>Foto: <a href={b.source} target="_blank" rel="noreferrer">{b.credit}</a> · <a href={b.license} target="_blank" rel="noreferrer">CC BY 3.0</a></small></figcaption></figure></Frame>}
function Flash({question,answer}:{question:string;answer:string}){const [show,setShow]=useState(false);return <Frame label="Recuperação ativa" icon="bulb"><button className="flash" aria-expanded={show} onClick={()=>setShow(!show)}><span>{show?'RESPOSTA':'PENSE ANTES DE REVELAR'}</span><strong>{show?answer:question}</strong><small>{show?'Ocultar resposta':'Clique para revelar'}</small></button></Frame>}
function Exercise({prompt,criteria}:{prompt:string;criteria:string[]}){const [value,setValue]=useState('');const [show,setShow]=useState(false);return <Frame label="Atividade aplicada" icon="code"><p className="exercise-prompt">{prompt}</p><textarea aria-label="Sua resposta de reflexão" rows={3} value={value} onChange={e=>setValue(e.target.value)} placeholder="Escreva sua reflexão (não é enviada nem armazenada)."/><button className="block-button" onClick={()=>setShow(!show)} aria-expanded={show}>{show?'Ocultar critérios':'Ver critérios de autoavaliação'}</button>{show&&<ul className="criteria">{criteria.map(c=><li key={c}>{c}</li>)}</ul>}</Frame>}
function QueueDemo(){const [pending,setPending]=useState(['Relatório','Contrato','Planilha']);const [done,setDone]=useState<string[]>([]);const [serial,setSerial]=useState(4);return <Frame label="Simulação · fila FIFO" icon="layers"><div className="queue-demo"><div className="queue-list"><strong>Fila de impressão</strong>{pending.length?pending.map((p,i)=><span key={p} className={i===0?'queue-first':''}>{i===0?'Próximo: ':''}{p}</span>):<span>Fila vazia</span>}</div><div className="queue-printer"><Icon name="monitor" size={38}/><strong>Impressora</strong><span>Um trabalho por vez</span></div><div className="queue-list"><strong>Concluídos</strong>{done.map(p=><span key={p}>✓ {p}</span>)}{!done.length&&<span>Nenhum</span>}</div></div><div className="sim-actions"><button disabled={!pending.length} onClick={()=>{setDone([...done,pending[0]]);setPending(pending.slice(1))}}>Imprimir próximo</button><button disabled={pending.length+done.length>=6} onClick={()=>{setPending([...pending,'Documento '+serial]);setSerial(serial+1)}}>Adicionar trabalho</button><button onClick={()=>{setPending(['Relatório','Contrato','Planilha']);setDone([]);setSerial(4)}}>Reiniciar</button></div></Frame>}
export function DidacticBlock({block:b}:{block:Block}){switch(b.kind){
 case 'illustration':return <Frame label="Infográfico · arquitetura em camadas" icon="layers"><Illustration/></Frame>;
 case 'image':return <Photo block={b}/>;
 case 'table':return <Frame label="Comparação visual" icon="layers"><div className="table-wrap"><table><caption>{b.caption}</caption><thead><tr>{b.headers.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{b.rows.map((r,i)=><tr key={i}>{r.map((c,j)=>j===0?<th key={j} scope="row">{c}</th>:<td key={j}>{c}</td>)}</tr>)}</tbody></table></div></Frame>;
 case 'chart':return <Frame label={b.title} icon="chart"><div className="bar-chart">{b.values.map((v,i)=><div className="bar-row" key={v.label}><span>{v.label}</span><div className="bar-track"><i style={{width:Math.max(0,v.value/Math.max(1,...b.values.map(x=>x.value))*100)+'%',animationDelay:i*100+'ms'}}/></div><strong>{v.value} {b.unit}</strong></div>)}</div><p className="block-caption">{b.caption}</p></Frame>;
 case 'mindmap':return <Frame label="Mapa mental" icon="layers"><div className="mindmap"><div className="mind-center"><Icon name="cpu" size={30}/>{b.center}</div><div className="mind-branches">{b.nodes.map((n,i)=><div key={n.title}><Icon name={['cpu','memory','folder','monitor'][i%4]}/><strong>{n.title}</strong><small>{n.body}</small></div>)}</div></div></Frame>;
 case 'timeline':return <Frame label="Sequência de eventos" icon="clock"><ol className="timeline">{b.steps.map((s,i)=><li key={s.title}><b>{i+1}</b><div><strong>{s.title}</strong><p>{s.body}</p></div></li>)}</ol></Frame>;
 case 'simulation':return <Simulation/>;
 case 'queue':return <QueueDemo/>;
 case 'flashcard':return <Flash question={b.question} answer={b.answer}/>;
 case 'exercise':return <Exercise prompt={b.prompt} criteria={b.criteria}/>;
 }}
