import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const url=process.env.SITE_URL || 'http://127.0.0.1:4173/saladeaula/';
const browser=await chromium.launch({headless:true});
try {
 let lastError;
 for(let attempt=0;attempt<6;attempt++){
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  try {
   const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
   assert.ok(response?.ok(),'HTTP '+response?.status());
   await page.locator('article.slide h1').waitFor({timeout:12000});
   assert.match(await page.locator('article.slide h1').innerText(),/O que acontece/);
   await page.getByRole('button',{name:'Próximo →'}).click();
   assert.match(await page.locator('article.slide h1').innerText(),/O que vamos aprender/);
   await page.getByRole('button',{name:'Alternar tema'}).click();
   assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
   await page.goto(new URL('#so-intro/simulador',url).href);
   await page.getByRole('button',{name:'+1 ms',exact:true}).click();
   assert.match(await page.locator('.sim-stats').innerText(),/1 \/ 10 ms/);
   assert.deepEqual(errors,[],'Erros JavaScript detectados');
   console.log('OK: '+url+' — página, navegação, tema e simulador funcionam no Chromium.');
   lastError=undefined;await page.close();break;
  }catch(error){lastError=error;console.warn('Tentativa '+(attempt+1)+': '+error.message);await page.close();if(attempt<5)await new Promise(r=>setTimeout(r,5000));}
 }
 if(lastError)throw lastError;
}finally{await browser.close();}
