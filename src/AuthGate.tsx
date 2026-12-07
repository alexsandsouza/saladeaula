import React,{useEffect,useState,type FormEvent,type ReactNode} from 'react';
import {initializeApp} from 'firebase/app';
import {initializeAuth,browserSessionPersistence,onAuthStateChanged,signInWithEmailAndPassword,sendPasswordResetEmail,signOut,type Auth} from 'firebase/auth';
import {firebaseAccess as cfg} from './auth-config';
import './login.css';

let auth:Auth|undefined;
function getProfessorAuth(){
 if(!cfg.enabled||!cfg.apiKey||!cfg.authDomain||!cfg.projectId||!cfg.appId||!cfg.professorUid)throw new Error('Configuração Firebase incompleta.');
 if(!auth){auth=initializeAuth(initializeApp({apiKey:cfg.apiKey,authDomain:cfg.authDomain,projectId:cfg.projectId,appId:cfg.appId},'sala-professor'),{persistence:browserSessionPersistence});auth.languageCode='pt-BR';}
 return auth;
}
export function AuthGate({children}:{children:(logout:()=>void)=>ReactNode}){
 const [state,setState]=useState<'loading'|'login'|'allowed'|'setup'|'unavailable'>(cfg.enabled?'loading':'setup');
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[visible,setVisible]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[notice,setNotice]=useState(false);
 useEffect(()=>{
  if(!cfg.enabled)return;
  try{
   const a=getProfessorAuth();
   return onAuthStateChanged(a,user=>{
    if(user?.uid===cfg.professorUid){setState('allowed');return;}
    setState('login');
    if(user){setMessage('Esta conta não está autorizada.');void signOut(a).catch(()=>setState('unavailable'));}
   },()=>setState('unavailable'));
  }catch{setState('unavailable');}
 },[]);
 async function login(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy||!cfg.enabled)return;setBusy(true);setMessage('');setNotice(false);
  try{const result=await signInWithEmailAndPassword(getProfessorAuth(),email.trim(),password);if(result.user.uid!==cfg.professorUid){await signOut(getProfessorAuth());setMessage('Esta conta não está autorizada.');}}
  catch{setMessage('Não foi possível entrar. Confira o e-mail e a senha ou tente novamente.');}
  finally{setPassword('');setBusy(false);}
 }
 async function reset(){
  if(!email.trim()||!email.includes('@')){setNotice(false);setMessage('Informe seu e-mail para recuperar a senha.');return;}
  if(busy)return;setBusy(true);setMessage('');setNotice(true);
  try{await sendPasswordResetEmail(getProfessorAuth(),email.trim());setMessage('Se a conta existir, você receberá instruções por e-mail.');}
  catch{setMessage('Se a conta existir, você receberá instruções por e-mail.');}
  finally{setBusy(false);}
 }
 async function logout(){
  setPassword('');setMessage('');setNotice(false);
  if(!cfg.enabled){setState('setup');return;}
  setState('loading');
  try{await signOut(getProfessorAuth());setState('login');}catch{setState('unavailable');}
 }
 if(state==='allowed')return <>{children(()=>void logout())}</>;
 const unavailable=state==='unavailable',setup=state==='setup',loading=state==='loading';
 return <main className="auth-screen"><section className="auth-panel" aria-labelledby="auth-title">
 <header className="auth-brand"><span className="auth-logo" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M3 10 16 4l13 6-13 6-13-6Z M7 13v10c6 5 12 5 18 0V13 M29 10v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span><div><strong>Sala de Aula</strong><small>AMBIENTE DIGITAL DE APRENDIZAGEM</small></div></header>
 <div className="auth-intro"><span className="auth-kicker">ÁREA DO PROFESSOR</span><h1 id="auth-title">Bem-vindo, professor!</h1><p>Acesse suas aulas e apresentações interativas.</p></div>
 {loading?<p role="status">Verificando sessão...</p>:<>
 <form onSubmit={login}>
 <label htmlFor="auth-email">E-mail</label><input id="auth-email" type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Seu e-mail" required disabled={setup||unavailable||busy}/>
 <label htmlFor="auth-password">Senha</label><div className="auth-password"><input id="auth-password" type={visible?'text':'password'} autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Sua senha" required disabled={setup||unavailable||busy}/><button type="button" onClick={()=>setVisible(v=>!v)} aria-label={visible?'Ocultar senha':'Mostrar senha'} disabled={setup||unavailable}>{visible?'Ocultar':'Mostrar'}</button></div>
 <button className="auth-reset" type="button" onClick={()=>void reset()} disabled={setup||unavailable||busy}>Esqueci minha senha</button>
 {message&&<p className={notice?'auth-notice':'auth-error'} role={notice?'status':'alert'}>{message}</p>}
 <button className="auth-submit" type="submit" disabled={setup||unavailable||busy}>{busy?'Aguarde...':'Entrar no ambiente'}</button>
 </form>
 {setup&&<div className="auth-setup"><p role="status">Autenticação em configuração. O acesso atual permanece disponível temporariamente.</p><button type="button" onClick={()=>setState('allowed')}>Acessar aulas provisoriamente</button></div>}
 {unavailable&&<div className="auth-setup"><p role="alert">Autenticação indisponível. Verifique a configuração do Firebase ou tente novamente.</p><button onClick={()=>location.reload()}>Tentar novamente</button></div>}
 </>}
 <footer className="auth-footer">Prof. Alexsander Farias · Sem cadastro público</footer>
 </section></main>;
}
