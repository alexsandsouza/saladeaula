import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const url=process.env.SITE_URL||'http://127.0.0.1:4173/saladeaula/';
const browser=await chromium.launch({headless:true});
try{let last;for(let attempt=0;attempt<4;attempt++){const page=await browser.newPage({viewport:{width:1280,height:720}});const errors=[];page.on('pageerror',e=>errors.push(e.message));try{
// Em CI local, simule somente a API Firebase no navegador de testes.
// Nenhum bypass ou credencial de teste é incorporado ao build publicado.
const local=new URL(url).hostname==='127.0.0.1'&&!process.env.SITE_URL;
if(local){
 const uid='aswRkiQ0ckfuR9mFCoUXAHLVSHy1',now=Math.floor(Date.now()/1000);
 const fakeEmail='professor@example.invalid';
 const token=(id)=>Buffer.from(JSON.stringify({alg:'RS256',typ:'JWT'})).toString('base64url')+'.'+Buffer.from(JSON.stringify({sub:id,user_id:id,iat:now,auth_time:now,exp:now+3600,firebase:{sign_in_provider:'password'}})).toString('base64url')+'.test';
 let current=uid;
 await page.route(/https:\/\/identitytoolkit\.googleapis\.com\/v1\/accounts:/,async route=>{
  const path=new URL(route.request().url()).pathname;
  const response=(body,status=200)=>route.fulfill({status,contentType:'application/json',headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*'},body:JSON.stringify(body)});
  if(route.request().method()==='OPTIONS')return response({});
  if(path.endsWith(':signInWithPassword')){
   const body=route.request().postDataJSON();
   if(body.password==='invalid-test')return response({error:{code:400,message:'INVALID_LOGIN_CREDENTIALS'}},400);
   current=body.password==='other-test'?'unauthorized-test-user':uid;
   return response({localId:current,email:fakeEmail,idToken:token(current),refreshToken:'test-refresh',expiresIn:'3600',registered:true});
  }
  if(path.endsWith(':lookup'))return response({users:[{localId:current,email:fakeEmail,emailVerified:true,providerUserInfo:[{providerId:'password',email:fakeEmail,federatedId:fakeEmail}],createdAt:String(Date.now()),lastLoginAt:String(Date.now())}]});
  return response({error:{code:400,message:'INVALID_REQUEST'}},400);
 });
}
const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});assert.ok(response?.ok());
await page.getByRole('heading',{name:'Bem-vindo, professor!'}).waitFor({timeout:12000});
await page.waitForFunction(()=>{const input=document.querySelector('#auth-email');return input&&!input.disabled;},{},{timeout:20000});
assert.equal(await page.locator('article.slide').count(),0);
assert.equal(await page.getByRole('button',{name:'Acessar aulas provisoriamente'}).count(),0);
await page.goto(new URL('#oc344/intro',url).href);assert.equal(await page.locator('article.slide').count(),0);
await page.goto(new URL('#oc341/intro',url).href);
if(!local){assert.deepEqual(errors,[]);console.log('OK: produção exige login, inclusive por link direto. Login real requer a conta do professor.');last=undefined;await page.close();break;}
const tryLogin=async password=>{await page.getByLabel('E-mail',{exact:true}).fill('professor@example.invalid');await page.getByLabel('Senha',{exact:true}).fill(password);await page.getByRole('button',{name:'Entrar no ambiente'}).click();};
await tryLogin('invalid-test');await page.getByRole('alert').filter({hasText:'Não foi possível entrar'}).waitFor();assert.equal(await page.locator('article.slide').count(),0);
await tryLogin('other-test');await page.getByRole('alert').filter({hasText:'Esta conta não está autorizada'}).waitFor();assert.equal(await page.locator('article.slide').count(),0);
await tryLogin('correct-test');
await page.locator('.original-canvas img').waitFor({timeout:12000});
await page.getByRole('button',{name:'Encerrar sessão'}).click();await page.getByRole('heading',{name:'Bem-vindo, professor!'}).waitFor();assert.equal(await page.locator('article.slide').count(),0);
await tryLogin('correct-test');
await page.locator('.original-canvas img').waitFor({timeout:12000});
const originalManifest=await (await page.request.get(new URL('oc341-original/manifest.json',url).href)).json();
assert.equal(originalManifest.slides.length,29);assert.equal(originalManifest.slides.reduce((n,s)=>n+s.frames.length,0),58);
for(const slide of originalManifest.slides){for(let phase=0;phase<slide.frames.length;phase++){const frame=slide.frames[phase];await page.waitForFunction(image=>{const img=document.querySelector('.original-canvas img');return img?.getAttribute('src')===image&&img.complete&&img.naturalWidth>=1280&&img.naturalHeight>=720},frame.image);assert.equal(await page.locator('.original-canvas img').getAttribute('alt'),frame.text);if(slide.number<29||phase<slide.frames.length-1)await page.locator('.controls button').last().click();}}
for(const [oc,count] of [[342,39],[343,32],[344,33],[345,37],[346,30]]){
 await page.goto(new URL('#oc'+oc+'/intro',url).href);
 const m=await (await page.request.get(new URL('oc'+oc+'-original/manifest.json',url).href)).json();assert.equal(m.slides.length,count);
 for(const slide of m.slides)for(let phase=0;phase<slide.frames.length;phase++){
  const frame=slide.frames[phase];await page.waitForFunction(image=>{const img=document.querySelector('.original-canvas img');return img?.getAttribute('src')===image&&img.complete&&img.naturalWidth>=1280&&img.naturalHeight>=720},frame.image);
  assert.equal(await page.locator('.original-canvas img').getAttribute('alt'),frame.text);
  if(slide.number<count||phase<slide.frames.length-1)await page.locator('.controls button').last().click();
 }
}
await page.goto(new URL('#oc341/intro',url).href);
assert.equal(await page.getByRole('button',{name:'PowerPoint original',exact:true}).count(),0);
assert.equal(await page.getByRole('button',{name:'Versão FAROL',exact:true}).count(),0);
// Test the FAROL fallback when the original deck is unavailable, without exposing a selector.
await page.getByRole('button',{name:'Encerrar sessão'}).click();await page.getByRole('heading',{name:'Bem-vindo, professor!'}).waitFor();
await page.route(/\/oc34[1-6]-original\/manifest\.json$/,route=>route.fulfill({status:200,contentType:'application/json',body:'{}'}));
await tryLogin('correct-test');
await page.locator('article.slide h1').waitFor({timeout:12000});assert.match(await page.locator('article.slide h1').innerText(),/Sistemas Operacionais: Conceitos/);await page.getByRole('button',{name:'Alternar tema'}).click();assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
// Accordion regression: collapsing must keep the current slide and URL.
const before=await page.locator('article h1').innerText();const hashBefore=new URL(page.url()).hash;
await page.getByRole('button',{name:'Recolher slides do OC 341',exact:true}).click();assert.equal(await page.locator('#slides-oc-341').isVisible(),false);assert.equal(await page.locator('article h1').innerText(),before);assert.equal(new URL(page.url()).hash,hashBefore);
await page.getByRole('button',{name:'Expandir slides do OC 341',exact:true}).click();assert.equal(await page.locator('#slides-oc-341 button').count(),29);
await page.getByRole('button',{name:'Expandir slides do OC 342',exact:true}).click();assert.equal(await page.locator('#slides-oc-342 button').count(),39);assert.equal(await page.locator('article h1').innerText(),before);
await page.getByRole('button',{name:'Recolher aulas',exact:true}).click();assert.equal(await page.locator('.slide-menu:visible').count(),0);
await page.getByRole('button',{name:'Expandir slides do OC 341',exact:true}).click();assert.equal(await page.locator('#slides-oc-341 button[aria-current=step]').count(),1);
// FAROL 2.0: interaction, persisted notes, navigation, focus and lab controls.
await page.getByRole('button',{name:'Favoritar slide',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Favoritar slide',exact:true}).getAttribute('aria-pressed'),'true');
await page.getByRole('button',{name:'Estudo',exact:true}).click();await page.getByRole('dialog').waitFor();await page.getByLabel('Pesquisar títulos e conceitos').fill('abstração');assert.ok(await page.locator('.farol-results button').count()>0);await page.getByRole('button',{name:'Fechar ferramentas'}).click();
await page.getByRole('button',{name:'Anotações',exact:true}).click();await page.getByLabel('Notas do professor').fill('Exemplo de teste local');await page.keyboard.press('Escape');await page.getByRole('button',{name:'Anotações',exact:true}).click();assert.equal(await page.getByLabel('Notas do professor').inputValue(),'Exemplo de teste local');await page.getByRole('button',{name:'Fechar ferramentas'}).click();
await page.getByRole('button',{name:'Laboratórios',exact:true}).click();assert.match(await page.locator('.farol-stat').first().innerText(),/87.0%/);await page.getByLabel('Processos:').fill('5');assert.match(await page.locator('.farol-stat').first().innerText(),/92.2%/);await page.getByRole('button',{name:'Com pipeline',exact:true}).click();assert.match(await page.locator('.farol-stat').last().innerText(),/25 ciclos/);await page.getByRole('button',{name:'Fechar ferramentas'}).click();
await page.getByRole('button',{name:'Revisão',exact:true}).click();await page.getByRole('button',{name:'Revelar resposta',exact:true}).click();await page.getByRole('button',{name:'Ocultar resposta',exact:true}).waitFor();await page.getByRole('button',{name:'Fechar ferramentas'}).click();
await page.getByRole('button',{name:'Mapa',exact:true}).click();await page.getByRole('button',{name:'OC 344 Entrada e saída',exact:true}).click();assert.ok(await page.locator('.farol-results button').count()===33);await page.getByRole('button',{name:'Fechar ferramentas'}).click();
await page.goto(new URL('#oc341/referencias',url).href);await page.getByRole('button',{name:'Próxima aula →',exact:true}).click();await page.waitForFunction(()=>location.hash.startsWith('#oc342/'));await page.goto(new URL('#oc341/intro',url).href);
// FAROL 2.1: interactive visual components, exact content and keyboard access.
await page.goto(new URL('#oc341/camadas',url).href);await page.locator('.vl-stack').waitFor();await page.locator('.vl-stack button').first().focus();await page.keyboard.press('Enter');assert.equal(await page.locator('.vl-stack button').first().getAttribute('aria-pressed'),'true');assert.match(await page.locator('.vl-panel h2').innerText(),/Usuário/);
await page.goto(new URL('#oc341/mapa',url).href);await page.locator('.vl-branches button').nth(1).click();assert.match(await page.locator('.vl-detail').innerText(),/Isolamento e memória virtual/);
await page.goto(new URL('#oc341/historia2',url).href);await page.getByRole('button',{name:'Avançar etapa'}).click();assert.match(await page.locator('.vl-detail').innerText(),/IBM 1401 grava a fita/);
await page.goto(new URL('#oc341/marcos',url).href);await page.locator('.vl-timeline-grid button').nth(2).click();assert.match(await page.locator('.vl-detail').innerText(),/UNIX nos Bell Labs/);
await page.goto(new URL('#oc341/quiz',url).href);await page.getByRole('button',{name:'Revelar questão 1',exact:true}).click();assert.match(await page.locator('.oc-answer-slot').first().innerText(),/Abstração e gerência/);await page.getByRole('button',{name:'Marcar como compreendido',exact:true}).click();assert.match(await page.locator('.vl-challenge-head').innerText(),/1\/4 conceitos dominados/);
await page.getByRole('button',{name:'Reiniciar',exact:true}).click();assert.match(await page.locator('.vl-challenge-head').innerText(),/0\/4 conceitos dominados/);
await page.goto(new URL('#oc341/intro',url).href);
await page.getByRole('button',{name:'Apresentar'}).click();await page.locator('.shell.present').waitFor();
for(const viewport of [{width:1280,height:720},{width:1024,height:768}]){await page.setViewportSize(viewport);await page.goto(new URL('#oc341/intro',url).href);await page.waitForFunction(()=>document.querySelector('article h1')?.textContent?.includes('Sistemas Operacionais: Conceitos'));const next=page.getByRole('button',{name:'Próximo →'});for(let i=0;i<29;i++){await page.waitForTimeout(100);const b=await page.locator('article.slide').boundingBox();const frame=await page.locator('.fit-frame').boundingBox();assert.ok(b&&frame&&b.height>=frame.height*.97&&b.y>=frame.y-2&&b.y+b.height<=frame.y+frame.height+2,'O slide não ocupa corretamente a área útil: '+(i+1));const footer=await page.locator('.controls').boundingBox();assert.ok(b&&footer&&b.y+b.height<=footer.y+2&&footer.y+footer.height<=viewport.height+2,'Slide '+(i+1)+' excede a tela em '+viewport.width+'x'+viewport.height);if(i<28)await next.click();}}
await page.goto(new URL('#oc341/viagem',url).href);await page.getByRole('button',{name:'Próxima etapa'}).click();assert.match(await page.locator('.oc-journey [role=status]').innerText(),/2\/7/);await page.goto(new URL('#oc341/quiz',url).href);await page.getByRole('button',{name:/Revelar próxima resposta/}).click();assert.match(await page.locator('.oc-answer-slot').first().innerText(),/Abstração e gerência/);await page.goto(new URL('#oc341/associacao',url).href);await page.getByRole('button',{name:/Revelar próxima resposta/}).click();assert.match(await page.locator('.oc-answer-slot').first().innerText(),/Gerência do processador/);
await page.goto(new URL('#oc342/intro',url).href);await page.waitForFunction(()=>document.querySelector('article h1')?.textContent?.includes('Tipos de Sistemas Operacionais'));
for(const viewport of [{width:1280,height:720},{width:1024,height:768}]){await page.setViewportSize(viewport);await page.goto(new URL('#oc342/intro',url).href);await page.waitForFunction(()=>document.querySelector('.slide-top')?.textContent?.includes('01'));for(let i=0;i<39;i++){await page.waitForTimeout(120);const b=await page.locator('article.slide').boundingBox();const f=await page.locator('.fit-frame').boundingBox();const footer=await page.locator('.controls').boundingBox();assert.ok(b&&f&&footer&&b.height>=f.height*.97&&b.y+b.height<=f.y+f.height+2&&footer.y+footer.height<=viewport.height+2,'OC342 slide '+(i+1)+' não cabe na tela');if(i<38)await page.getByRole('button',{name:'Próximo →'}).click();}}
await page.goto(new URL('#oc342/modelo',url).href);await page.locator('.big342').waitFor();assert.match(await page.locator('.big342').innerText(),/89,3/);
await page.goto(new URL('#oc342/amdahl',url).href);await page.waitForFunction(()=>document.querySelector('.big342')?.textContent?.includes('2,91'));assert.match(await page.locator('.big342').innerText(),/2,91/);
await page.goto(new URL('#oc342/mono-multi',url).href);await page.getByRole('button',{name:'Ver resultado'}).click();assert.match(await page.locator('.play342').innerText(),/CPU ocupada 100%/);
await page.goto(new URL('#oc342/quiz',url).href);await page.getByRole('button',{name:/Revelar próxima resposta/}).click();assert.match(await page.locator('.oc-answer-slot').first().innerText(),/Tempo real crítico/);
for(const viewport of [{width:1280,height:720},{width:1024,height:768}]){await page.setViewportSize(viewport);await page.goto(new URL('#oc343/intro',url).href);await page.waitForFunction(()=>document.querySelector('article h1')?.textContent?.includes('Hardware, Software e Memória'));for(let i=0;i<32;i++){await page.waitForTimeout(120);const b=await page.locator('article.slide').boundingBox();const f=await page.locator('.fit-frame').boundingBox();const footer=await page.locator('.controls').boundingBox();assert.ok(b&&f&&footer&&b.height>=f.height*.97&&b.y+b.height<=f.y+f.height+2&&footer.y+footer.height<=viewport.height+2,'OC343 slide '+(i+1)+' não cabe na tela');if(i<31)await page.getByRole('button',{name:'Próximo →'}).click();}}
await page.goto(new URL('#oc343/sim-cache',url).href);await page.getByRole('button',{name:'Ver resultado'}).click();assert.match(await page.locator('.big342').first().innerText(),/7 de 10/);assert.match(await page.locator('.play342').innerText(),/70%/);
await page.goto(new URL('#oc343/unidades',url).href);await page.waitForFunction(()=>document.querySelector('.big342')?.textContent?.includes('931'));
await page.goto(new URL('#oc343/boot',url).href);await page.getByRole('button',{name:'Próxima etapa'}).click();assert.match(await page.locator('.sequence342 [role=status]').innerText(),/2\/5/);
await page.goto(new URL('#oc343/quiz',url).href);await page.getByRole('button',{name:/Revelar próxima resposta/}).click();assert.match(await page.locator('.oc-answer-slot').first().innerText(),/instruções/);
for(const viewport of [{width:1280,height:720},{width:1024,height:768}]){await page.setViewportSize(viewport);await page.goto(new URL('#oc344/intro',url).href);await page.waitForFunction(()=>document.querySelector('article h1')?.textContent?.includes('Entrada e Saída, Barramento e Pipelining'));for(let i=0;i<33;i++){await page.waitForTimeout(120);const b=await page.locator('article.slide').boundingBox();const f=await page.locator('.fit-frame').boundingBox();const footer=await page.locator('.controls').boundingBox();assert.ok(b&&f&&footer&&b.height>=f.height*.97&&b.y+b.height<=f.y+f.height+2&&footer.y+footer.height<=viewport.height+2,'OC344 slide '+(i+1)+' não cabe na tela');if(i<32)await page.getByRole('button',{name:'Próximo →'}).click();}}
await page.goto(new URL('#oc344/sim-pipeline',url).href);await page.getByRole('button',{name:'Ver resultado'}).click();assert.match(await page.locator('.play342').innerText(),/12 ciclos/);assert.match(await page.locator('.play342').innerText(),/6 ciclos · 2×/);
await page.goto(new URL('#oc344/ganho',url).href);await page.waitForFunction(()=>document.querySelector('.big342')?.textContent?.includes('2×'));
await page.goto(new URL('#oc344/sim-es',url).href);await page.getByRole('button',{name:'Ver resultado'}).click();assert.match(await page.locator('.play342').innerText(),/uma interrupção no final/);
await page.goto(new URL('#oc344/quiz',url).href);await page.getByRole('button',{name:/Revelar próxima resposta/}).click();assert.match(await page.locator('.oc-answer-slot').first().innerText(),/Pendrive: bloco/);
assert.deepEqual(errors,[]);console.log('OK: '+url+' - 133 slides das quatro aulas em dois tamanhos de tela, tema, simulação e atividades.');last=undefined;await page.close();break;}catch(e){last=e;console.warn(e.message);await page.close();if(attempt<3)await new Promise(r=>setTimeout(r,4000));}}if(last)throw last;}finally{await browser.close();}
