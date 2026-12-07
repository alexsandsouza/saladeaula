import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';

const BASE='/saladeaula/';
const TTL=8*60*60*1000;
const COOKIE='sala_professor';
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.ico':'image/x-icon','.woff2':'font/woff2','.pdf':'application/pdf'};
const loginPage=(error='')=>`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sala de Aula | Acesso do Professor</title><style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;font-family:Arial,sans-serif;background:radial-gradient(ellipse at top,#244a79,#101c33 60%);color:#edf4ff}.panel{width:min(100%,440px);padding:34px;border:1px solid #405473;border-radius:22px;background:#192a44;box-shadow:0 24px 75px #0005}.mark{width:52px;height:52px;display:grid;place-items:center;border-radius:14px;background:#315a92;font-size:26px}h1{margin:20px 0 6px;font-size:30px}p{line-height:1.6;color:#c0d0e5}label{display:block;margin:18px 0 7px;font-weight:600}input{width:100%;padding:13px;border:1px solid #60748f;border-radius:9px;background:#101c33;color:white;font:inherit}input:focus{outline:2px solid #93c5fd}button{width:100%;margin-top:24px;padding:14px;border:0;border-radius:10px;background:#2563eb;color:white;font:inherit;font-weight:bold;cursor:pointer}button:focus-visible{outline:2px solid white}.error{color:#ffc2c2}.foot{font-size:12px;text-align:center;margin-bottom:0}</style></head><body><main class="panel"><div class="mark" aria-hidden="true">▤</div><h1>Sala de Aula</h1><p>Ambiente digital de aprendizagem<br>Prof. Alexsander Farias</p><h2>Acesso exclusivo do professor</h2>${error?'<p class="error" role="alert">'+error+'</p>':''}<form method="post" action="/saladeaula/login"><label for="username">Usuário</label><input id="username" name="username" autocomplete="username" required maxlength="128"><label for="password">Senha</label><input id="password" name="password" type="password" autocomplete="current-password" required maxlength="256"><button type="submit">Entrar no ambiente</button></form><p class="foot">Área restrita • Sem cadastro público</p></main></body></html>`;
export function createPrivateServer({username,passwordHash,origin,distDir='dist'}){
 const urlOrigin=new URL(origin);
 if(urlOrigin.origin!==origin||!['https:','http:'].includes(urlOrigin.protocol))throw Error('APP_ORIGIN deve conter somente a origem.');
 if(urlOrigin.protocol!=='https:'&&!['localhost','127.0.0.1','[::1]'].includes(urlOrigin.hostname))throw Error('HTTPS obrigatório fora do ambiente local.');
 if(!username||!passwordHash||!/^[0-9a-f]{32}:[0-9a-f]{128}$/i.test(passwordHash))throw Error('Configure PROFESSOR_USER e PROFESSOR_PASSWORD_HASH.');
 const [salt,hex]=passwordHash.split(':');const expected=Buffer.from(hex,'hex');
 const secure=urlOrigin.protocol==='https:'?'; Secure':'';
 const sessions=new Map();const failures=[];const root=resolve(distDir);
 const cookie=(value,maxAge)=>COOKIE+'='+value+'; Path='+BASE+'; HttpOnly; SameSite=Strict; Max-Age='+maxAge+secure;
 const getSession=req=>{const token=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);if(!token)return null;const expires=sessions.get(token);if(!expires||expires<=Date.now()){sessions.delete(token);return null;}return token;};
 const reply=(res,status,body,type='text/html; charset=utf-8')=>{res.writeHead(status,{'Content-Type':type});res.end(body);};
 const redirect=(res,path)=>{res.writeHead(303,{Location:path});res.end();};
 return http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store, private');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','DENY');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Robots-Tag','noindex, nofollow');
  try{
   const path=decodeURIComponent(new URL(req.url||'/',origin).pathname);
   if(path==='/'||path==='/saladeaula')return redirect(res,BASE);
   if(!path.startsWith(BASE))return reply(res,404,'Não encontrado','text/plain');
   const session=getSession(req);
   if(req.method==='POST'){
    if(req.headers.origin!==origin||req.headers['sec-fetch-site']==='cross-site')return reply(res,403,'Origem não autorizada','text/plain');
    if(path===BASE+'logout'){if(session)sessions.delete(session);res.setHeader('Set-Cookie',cookie('',0));return redirect(res,BASE);}
    if(path!==BASE+'login')return reply(res,405,'Método não permitido','text/plain');
    if(!String(req.headers['content-type']||'').startsWith('application/x-www-form-urlencoded'))return reply(res,415,'Formato não aceito','text/plain');
    const now=Date.now();while(failures.length&&failures[0]<now-600000)failures.shift();
    if(failures.length>=10){res.setHeader('Retry-After','600');return reply(res,429,loginPage('Muitas tentativas. Tente novamente em alguns minutos.'));}
    let body='';for await(const chunk of req){body+=chunk;if(body.length>4096)return reply(res,413,'Requisição muito grande','text/plain');}
    const form=new URLSearchParams(body),user=form.get('username')||'',pass=form.get('password')||'';
    const valid=pass.length<=256&&timingSafeEqual(scryptSync(pass,salt,64),expected)&&user===username;
    if(!valid){failures.push(Date.now());return reply(res,401,loginPage('Usuário ou senha incorretos.'));}
    if(session)sessions.delete(session);failures.length=0;
    for(const [key,expiry] of sessions)if(expiry<=now)sessions.delete(key);
    while(sessions.size>=8)sessions.delete(sessions.keys().next().value);
    const token=randomBytes(32).toString('hex');sessions.set(token,now+TTL);res.setHeader('Set-Cookie',cookie(token,TTL/1000));return redirect(res,BASE);
   }
   if(!['GET','HEAD'].includes(req.method||''))return reply(res,405,'Método não permitido','text/plain');
   if(!session){if(path===BASE||path===BASE+'login'||path===BASE+'index.html')return reply(res,200,loginPage());return reply(res,401,'Acesso restrito','text/plain');}
   if(path===BASE+'login'||path===BASE+'logout')return redirect(res,BASE);
   const relative=path.slice(BASE.length)||'index.html';const file=resolve(root,relative);
   if(!file.startsWith(root+sep)||relative.split('/').some(x=>x.startsWith('.'))||relative.includes('\\'))return reply(res,403,'Acesso restrito','text/plain');
   let info;try{info=await stat(file);}catch{return reply(res,404,'Não encontrado','text/plain');}
   if(!info.isFile())return reply(res,404,'Não encontrado','text/plain');
   let content=await readFile(file);
   if(relative==='index.html')content=Buffer.from(content.toString('utf8').replace('<html lang="pt-BR">','<html lang="pt-BR" data-private-access="true">'));
   res.writeHead(200,{'Content-Type':MIME[extname(file).toLowerCase()]||'application/octet-stream'});res.end(req.method==='HEAD'?undefined:content);
  }catch{if(!res.headersSent)reply(res,400,'Não foi possível processar a solicitação','text/plain');else res.end();}
 });
}
if(process.argv[1]&&resolve(process.argv[1])===resolve(fileURLToPath(import.meta.url))){
 const server=createPrivateServer({username:process.env.PROFESSOR_USER,passwordHash:process.env.PROFESSOR_PASSWORD_HASH,origin:process.env.APP_ORIGIN,distDir:process.env.DIST_DIR||'dist'});
 server.listen(Number(process.env.PORT||4173),'127.0.0.1',()=>console.log('Sala de Aula privada: servidor local iniciado.'));
}
