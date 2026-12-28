const {chromium}=require(process.env.HOME+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
const fs=require('fs'),assert=require('assert'),http=require('http')
const server=http.createServer((req,res)=>{
 const file=decodeURI(req.url).replace(/^\/lab\//,'')||'index.html'
 if(!/^[\w./-]+$/.test(file)||file.includes('..')||file.startsWith('/')||!fs.existsSync(file)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',({js:'text/javascript',html:'text/html',css:'text/css',svg:'image/svg+xml',png:'image/png',m4a:'audio/mp4',json:'application/json'})[file.split('.').pop()])
 if(file==='sw.js')return res.end(fs.readFileSync(file,'utf8').replace('v2.0.2','v2.0.2-'+revision))
 fs.createReadStream(file).pipe(res)
})
let revision=0,browser
async function run(){
 const url='http://127.0.0.1:'+server.address().port+'/lab/'
 browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking']})
 for(const [width,height] of [[390,844],[1280,800],[375,812],[430,932]]){
 const ctx=await browser.newContext({viewport:{width,height},isMobile:width<500,hasTouch:width<500,permissions:['clipboard-write','clipboard-read']})
 const p=await ctx.newPage(),errors=[]
 p.setDefaultTimeout(5000)
 p.on('console',m=>{if(m.type()==='error'){console.log(m.text());errors.push(m.text())}})
 p.on('pageerror',e=>{console.log(e);errors.push(e)})
 const click=s=>p.locator(s).first().click(),tab=i=>click('#dock button:nth-child('+i+')'),ev=f=>p.evaluate(f)
 const fit=async()=>assert(await ev(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width)
 await p.goto(url);await p.waitForFunction(()=>navigator.serviceWorker.controller&&document.querySelector('#status').textContent.includes('就绪'))
 await p.screenshot({path:'.check/'+width+'.png'})
 await fit();await click('.volume button');assert((await p.innerText('#target')).includes('卷二'))
 await tab(2);await click('.term');await p.waitForSelector('dialog[open]');await click('dialog button');await fit()
 await click('#reader .spread button:last-child');await fit();await click('#reader .spread button:last-child')
 await ev(()=>{for(let i=0;i<5;i++){readChapter(i);if([...document.querySelectorAll('.term')].some(el=>!glossary[el.textContent]))throw Error('term');verifyChapter(i);go(1)}})
 await tab(3)
 await p.waitForFunction(()=>$('player').duration>90)
 await click('#toggle');await p.waitForFunction(()=>$('player').currentTime>0)
 await p.screenshot({path:'.check/studio'+width+'.png'})
 await p.selectOption('#rate','1.25');await click('.line:nth-of-type(4)');await p.waitForFunction(()=>voiceIndex===3)
 await fit()
 await tab(4);await click('#nav button:first-child');await click('#ph button:last-child')
 await fit()
 await click('#nav button:nth-child(2)');await fit()
 const checks=await ev(()=>{
 let total=0
 function ok(b){if(!b)throw Error('lab '+total);total++}
 for(let i=0;i<9;i++){choose(i);ok($('ground').textContent.includes(['抗','抗','顺','抗','抗','顺','抗','抗','抗'][i]+'磁'))}
 for(let i=0;i<=20;i++)for(let j=0;j<=20;j++){
 $('chi').value=i/10;$('ov').value=j/20;mix()
 ok($('model').textContent.includes((2*Math.hypot(num('chi'),4*num('ov'))).toFixed(2)+' eV'))}
 palette()
 for(let i=1;i<=11;i++){preset(i);ok(num('len')===i&&!$('bench').textContent.includes('NaN'))}
 openPage(2);ok($('matches').children.length===7)
 for(let i=1;i<8;i++){$('how').value=i;filterM();ok($('matches').children.length===1)}
 matrix();for(let i=0;i<=40;i++){$('ox').value=i*.05;$('fc').value='5.1';cvCalc();ok($('cvRead').textContent.includes((num('ox')-num('red')).toFixed(2)+' eV'))}
 for(const [i,a] of [1,2,0,1,2].entries()){caseGo(i);hint();pick(a);submitCase();ok(state[i].done&&cases[i][4]===a);retry();pick(a);submitCase()}
 ok($('view').textContent.includes('100 / 100'));return total
 })
 await fit();await tab(5);assert((await p.innerText('#target')).includes('第5关'))
 await click('#tags button');await p.fill('#request','测试 <x>');await click('#mail .go');await click('#history button:nth-child(2)')
 assert((await ev(()=>navigator.clipboard.readText())).includes('测试 <x>'))
 await ev(()=>{navigator.share=async data=>window.payload=data;window.open=url=>window.link=url;$('repo').value='https://github.com/test/example';setRepo()})
 await click('#history button:first-child');await click('#history button:nth-child(3)')
 assert(await ev(()=>window.payload.text.includes('测试')&&new URL(window.link).searchParams.get('body')===window.payload.text))
 await p.check('#history input');await ctx.setOffline(true);await p.reload();await tab(5)
 assert(await p.isChecked('#history input'));await tab(2);await click('.term');await click('dialog button')
 assert(await ev(async()=>{const res=await fetch('./audio/ep01.m4a',{headers:{Range:'bytes=0-1'}});return res.status===206&&(await res.arrayBuffer()).byteLength===2}))
 await tab(3)
 for(let i=0;i<5;i++){
 await p.selectOption('#studio select:first-child',''+i)
 await p.waitForFunction(()=>$('player').duration>=90)
 await ev(()=>seekTo(48));await click('#toggle');await p.waitForFunction(()=>$('player').currentTime>48.05&&!$('player').paused)
 }
 await tab(4);await click('#nav button:nth-child(4)');assert((await p.innerText('#view')).includes('100 / 100'))
 if(width===390){
  await ctx.setOffline(false);revision++
  await Promise.all([p.waitForEvent('load'),ev(async()=>{const r=await navigator.serviceWorker.ready;await r.update()}).catch(()=>{})])
  await p.waitForFunction(()=>document.querySelector('#status').textContent.includes('就绪'))
  assert(await ev(async()=>{let k=await caches.keys();return k.length===1&&k[0].endsWith('-1')}))
  console.log('version refresh OK')
 }
 assert.deepEqual(errors,[]);console.log(width,checks,'offline including 5 seeks, 0 errors');await ctx.close()
 }
}
server.listen(0,'127.0.0.1',()=>run().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{await browser?.close();server.close()}))
