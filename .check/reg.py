from pathlib import Path
s=Path('.check/test.cjs').read_text().replace('v2.0.2','v3.0.0').replace(',[375,812],[430,932]','').replace('viewport:{','deviceScaleFactor:width===390?2:1,viewport:{')
s=s.replace("await p.screenshot({path:'.check/'+width+'.png'})", """const shot=async id=>{
 await fit();assert(await ev(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth&&!document.querySelector('select')))
 if(width===390)await p.screenshot({path:'preview_shots/'+id+'.png'})
}
await shot('01_home');await tab(2);await shot('02_novel');await tab(3);await shot('03_podcast')
await tab(4);await shot('04_game');await click('#nav button:nth-child(2)');await shot('05_lab')
await tab(5);await shot('06_feedback');await tab(1)""")
s=s.replace('#reader .spread button:last-child','#reader .tools button:nth-child(4)').replace("await p.screenshot({path:'.check/studio'+width+'.png'})","""await click('[aria-label="快进15秒"]');await p.waitForFunction(()=>$('player').currentTime>=15)
 await click('[aria-label="后退15秒"]');assert(await ev(()=>$('player').currentTime<3))""").replace("await p.selectOption('#rate','1.25')","await click('#rate');assert(await ev(()=>$('player').playbackRate===1.25))")
s=s.replace("await click('#nav button:first-child');await click('#ph button:last-child')","await click('#nav button:nth-child(2)');await click('#ph button:last-child');await p.locator('#chi').press('ArrowRight');assert(await ev(()=>num('chi')===.05))")
s=s.replace("await p.selectOption('#studio select:first-child',''+i)","await click('#studio .strip button:nth-child('+(i+1)+')')").replace("seekTo(48));await click('#toggle');","seekTo(48));").replace('#nav button:nth-child(4)','#nav button:first-child')
s=s.replace('const checks=await ev','''for(let j=1;j<=9;j++){await click('#bench .molecules button:nth-child('+j+')');await fit()}
 await click('#nav button:last-child');await fit();await click('#route summary')
 for(let j=1;j<=4;j++){await click('.steps button:nth-child('+j+')');await fit()}
 await click('#route summary');await click('#matches details summary');await click('#refs button:last-child');assert(await ev(()=>num('fc')===5.1));await fit()
 await click('#nav button:nth-child(2)')
 const checks=await ev''')
s=s.replace('await fit();await tab(5);assert','''for(let i=0;i<5;i++){
 await click('.cases button:nth-child('+(i+1)+')');await click('button[onclick="retry()"]')
 await click('button[onclick="pick('+[1,2,0,1,2][i]+')"]');await click('button[onclick="submitCase()"]');await fit()
 }
 assert((await p.innerText('.rank')).includes('100 / 100'))
 await fit();await tab(5);assert''')
Path('.check/reg.cjs').write_text(s)
