import {useLayoutEffect,useRef,useState} from 'react';
import type {ReactNode} from 'react';
export function FitSlide({children,slideKey}:{children:ReactNode;slideKey:string}){
const frame=useRef<HTMLDivElement>(null),inner=useRef<HTMLDivElement>(null);const [scale,setScale]=useState(1);
useLayoutEffect(()=>{const f=frame.current,i=inner.current;if(!f||!i)return;const measure=()=>{if(!matchMedia('(min-width: 761px)').matches){setScale(1);return;}const w=f.clientWidth,h=f.clientHeight;if(w>0&&h>0&&i.offsetHeight>0)setScale(Math.min(1,w/i.offsetWidth,h/i.offsetHeight));};const ro=new ResizeObserver(measure);ro.observe(f);ro.observe(i);measure();window.addEventListener('resize',measure);return()=>{ro.disconnect();window.removeEventListener('resize',measure)}},[slideKey]);
return <div className="fit-frame" ref={frame}><div ref={inner} className="fit-inner" style={{'--fit-scale':scale} as React.CSSProperties}>{children}</div></div>
}