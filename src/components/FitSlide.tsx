import {useLayoutEffect,useRef,useState} from 'react';
import type {ReactNode,CSSProperties} from 'react';
export function FitSlide({children,slideKey}:{children:ReactNode;slideKey:string}){
 const frame=useRef<HTMLDivElement>(null),inner=useRef<HTMLDivElement>(null);
 const [size,setSize]=useState({width:0,height:0,scale:1});
 useLayoutEffect(()=>{const f=frame.current,i=inner.current;if(!f||!i)return;
 const measure=()=>{if(!matchMedia('(min-width: 761px)').matches){setSize(s=>s.width?{width:0,height:0,scale:1}:s);return;}
 const w=f.clientWidth,h=f.clientHeight;if(!w||!h)return;
 // Fill the available canvas. Shrink only when the intrinsic content needs more room.
 const actual=Math.max(h,i.offsetHeight);
 const scale=Math.min(1,h/actual);
 setSize(s=>s.width===w&&s.height===h&&Math.abs(s.scale-scale)<0.0001?s:{width:w,height:h,scale});
 };
 const ro=new ResizeObserver(measure);ro.observe(f);ro.observe(i);measure();window.addEventListener('resize',measure);return()=>{ro.disconnect();window.removeEventListener('resize',measure)};
 },[slideKey]);
 return <div className="fit-frame" ref={frame}><div ref={inner} className="fit-inner" style={{'--fit-scale':size.scale,'--fit-height':size.height?size.height+'px':'auto'} as CSSProperties}>{children}</div></div>
}