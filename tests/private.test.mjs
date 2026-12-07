import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,mkdir,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {randomBytes,scryptSync} from 'node:crypto';
import {createPrivateServer} from '../server/private.mjs';

test('acesso exclusivo: arquivos protegidos, login, sessão, logout e limitação',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'sala-auth-'));
 const salt=randomBytes(16).toString('hex');const password='test-only-'+randomBytes(20).toString('hex');
 const passwordHash=salt+':'+scryptSync(password,salt,64).toString('hex');
 const server=createPrivateServer({username:'professor',passwordHash,origin:'http://127.0.0.1',distDir:dir});
 try{
  await mkdir(join(dir,'assets'));await writeFile(join(dir,'index.html'),'<html lang="pt-BR"><h1>Aula privada</h1></html>');await writeFile(join(dir,'assets','lesson.js'),'conteudo');
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+server.address().port+'/saladeaula/';
  const post=(path,body,cookie,origin='http://127.0.0.1')=>fetch(base+path,{method:'POST',redirect:'manual',headers:{Origin:origin,'Content-Type':'application/x-www-form-urlencoded',...(cookie?{Cookie:cookie}:{})},body:new URLSearchParams(body)});
  const landing=await fetch(base);assert.match(await landing.text(),/Acesso exclusivo do professor/);
  assert.equal((await fetch(base+'assets/lesson.js')).status,401);
  assert.equal((await fetch(base+'assets/lesson.js',{headers:{Cookie:'sala_professor=fake'}})).status,401);
  assert.equal((await post('login',{username:'professor',password},null,'https://outro.example')).status,403);
  assert.equal((await post('login',{username:'professor',password:'wrong'})).status,401);
  const login=await post('login',{username:'professor',password});assert.equal(login.status,303);
  const header=login.headers.get('set-cookie');assert.match(header,/HttpOnly; SameSite=Strict/);
  const cookie=header.split(';')[0];
  const page=await fetch(base,{headers:{Cookie:cookie}});assert.match(await page.text(),/data-private-access="true"/);
  const asset=await fetch(base+'assets/lesson.js',{headers:{Cookie:cookie}});assert.equal(await asset.text(),'conteudo');assert.match(asset.headers.get('cache-control'),/no-store/);
  assert.equal((await post('logout',{},cookie)).status,303);
  assert.equal((await fetch(base+'assets/lesson.js',{headers:{Cookie:cookie}})).status,401);
  for(let i=0;i<10;i++)assert.equal((await post('login',{username:'professor',password:'wrong'})).status,401);
  assert.equal((await post('login',{username:'professor',password})).status,429);
 }finally{await new Promise(r=>server.close(r));await rm(dir,{recursive:true,force:true});}
});
