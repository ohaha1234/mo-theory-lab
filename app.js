'use strict'
let delay
function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(delay);delay=setTimeout(()=>$('toast').hidden=true,3200)}
const panels=['room','reader','studio','lab','mail'],paths=[
'M3 10L12 2l9 8v11h-6v-7H9v7H3Z',
'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
'M3 16v-4a9 9 0 0 1 18 0v4M3 14h4v7H5q-2 0-2-2ZM21 14h-4v7h2q2 0 2-2Z',
'M9 3h6m-5 0v7L4 20q0 1 1 1h14q1 0 1-1l-6-10V3M8 14h8',
'M3 4h18v14H10l-6 4v-4H3ZM7 9h10m-10 4h6']
const labels=['首页','小说','播客','玩实验','意见箱']
let tab=0,vol=seasons.find(s=>s.id===restore('vol','S1')&&s.chapters)||seasons[0]
let chapter=restore(vol.id+'chapter',0),episode=restore(vol.id+'episode',0),night=restore('night',false),size=restore('size',19)
const serial=s=>'卷'+('一二三四五六七八九'[seasons.indexOf(s)]||s.id)
const completed=restore('done',{})
function mark(k){completed[vol.id+k]=true;save('done',completed)}
function go(n,context){
 if(tab===1)save(vol.id+'pos'+chapter,scrollY)
 if(tab===2&&n!==2)stopAudio()
 if(n===4&&!context&&tab!==4)context=currentContext()
 tab=n
 document.body.classList.toggle('night',n===1&&night)
 panels.forEach((id,i)=>$(id).hidden=i!==n)
 $('dock').firstElementChild.innerHTML=labels.map((t,i)=>btn('<svg viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'+t,'go('+i+')',i===n)).join('')
 if(n===0)archive()
 if(n===1)readChapter(chapter)
 if(n===2){if(!$('player'))listen(episode);centerStrip('studio')}
 if(n===3)openPage(3)
 if(n===4&&context)mailbox(context)
 window.scrollTo(0,n===1?restore(vol.id+'pos'+chapter,0):0)
}
function activate(i,n){
 if(vol!==seasons[i]){
  stopAudio();put('studio','');vol=seasons[i];save('vol',vol.id)
  chapter=restore(vol.id+'chapter',0);episode=restore(vol.id+'episode',0)
 }
 go(n)
}
function archive(){
 const opened=seasons.filter(v=>v.chapters)
 const count=opened.reduce((sum,v)=>sum+v.chapters.length+v.episodes.length,0)+cases.length
 const done=Object.keys(completed).length+state.filter((x,i)=>x.done&&x.a===cases[i][4]).length
 const icons=[paths[1],'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10','M2 13h4l3-9 5 16 3-10 2 3h3','M14 2L4 14h7l-1 8 10-12h-7Z',paths[3]]
 const shelf=seasons.map((s,i)=>`<div class="volume ${s.chapters?'unlocked':''}">
 <i>${icon(icons[i])}</i><div><b>${serial(s)} · ${[s.book,'晶体结构与能带','表征手段进阶','电化学材料理论','电化学新材料探索'][i]||s.name}</b><small>${s.topics||s.name}</small></div>
 ${s.chapters?`<button onclick="activate(${i},1)">已解锁 · 立即进入</button>`:`<button onclick="go(4,'[预留专题·${serial(s)} ${s.name}]')">🔥 催更</button>`}</div>`).join('')
 const counts=['r','p'].map(k=>vol.chapters.filter((_,j)=>completed[vol.id+k+j]).length)
 counts.push(state.filter((x,i)=>x.done&&x.a===cases[i][4]).length)
 put('room',`<div class="cover">
 <svg class="atom" viewBox="-100 -100 200 200" aria-hidden="true">
 <defs><radialGradient id="halo"><stop stop-color="#70dbff" stop-opacity=".9"/><stop offset="1" stop-color="#4eb8ff" stop-opacity="0"/></radialGradient></defs>
 <circle r="70" fill="url(#halo)"/><circle r="8" fill="white"/>
 ${[-35,25,85].map((a,j)=>`<g transform="rotate(${a})"><ellipse rx="86" ry="31"/><circle cx="${j?-86:86}" r="4" fill="#c4efff"/></g>`).join('')}</svg>
 <div class="label">CHEMNOIR LAB　 /　 卷一</div><h1>${vol.book}</h1><div>${vol.name}</div>
 <div class="actions"><button onclick="go(1)">📖 读悬疑小说</button><button onclick="go(3)">🎮 开始光谱破案</button></div></div>
 <div class="box progress"><div class="spread"><b>学习进度</b><small>已完成 ${done}/${count} 项</small></div><progress value="${done}" max="${count}"></progress>
 <div class="quick">${['小说','播客','破案'].map((t,i)=>`<button onclick="go(${i+1})">${icon(i===2?icons[2]:paths[i+1])}${t}<small>${counts[i]} / 5</small></button>`).join('')}</div></div>
 <div class="spread"><h2>五卷书架</h2><small>已解锁 ${opened.length} 卷</small></div>${shelf}
 <details><summary>在 iPhone 上安装与离线使用</summary><p>用 Safari 打开 HTTPS 站点，轻点分享 → 添加到主屏幕 → 作为网页 App 打开 → 添加。从桌面首次打开请保持联网，等右上角显示“离线就绪”再断网。系统清理缓存后需重新联网。</p></details>
 <small>原创虚构案件 · 教学模拟数据　／　老陈与小周由本机语音合成</small>`)
}
function icon(path){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'}
const short=['液氧磁针','碳端之吻','午夜蓝光','针尖花纹','伏安暗语']
const tick=(k,j)=>completed[vol.id+k+j]?'<em>✓</em> ':''
function chooser(i){
 return '<div class="strip">'+vol.chapters.map(([t],j)=>btn(tick('r',j)+'第'+(j+1)+'章 '+(short[j]||t),'changeChapter('+j+')',i===j)).join('')+'</div>'
}
function centerStrip(id){
 const item=document.querySelector('#'+id+' .strip .on')
 if(item)item.parentElement.scrollLeft=item.offsetLeft-(item.parentElement.clientWidth-item.offsetWidth)/2
}
function changeChapter(i){save(vol.id+'pos'+chapter,scrollY);readChapter(i);window.scrollTo(0,restore(vol.id+'pos'+i,0))}
function readChapter(i){
 chapter=i;save(vol.id+'chapter',i)
 const [title,place,body]=vol.chapters[i]
 put('reader',chooser(i)+`<article class="paper"><div class="label">${vol.book}　/　第 ${i+1} 章</div>
 <h1>${title}</h1><small>${place}　 ·　约 ${Math.ceil(body.length/400)} 分钟读完</small>
 <div class="terms">本章术语　${[...new Set([...body.matchAll(/【(.*?)】/g)].map(m=>m[1]))].slice(0,3).map(t=>'<button class="term" onclick="memoryCard(this.textContent)">'+t+'</button>').join(' ')}</div>
 <div id="story">${body.split('\n').map(t=>'<p>'+t.replace(/【(.*?)】/g,'<button class="term" onclick="memoryCard(this.textContent)">$1</button>')+'</p>').join('')}</div>
 </article><div class="box links"><h2>下一站</h2><button class="go" onclick="finishChapter()">${i+1<vol.chapters.length?'已读完 · 下一章 →':'读完全卷 · 回档案室'}</button>
 <button onclick="go(2);if(episode!==chapter)listen(chapter)">🎧 听本章播客</button><button onclick="vol.experiment(chapter)">🧪 去实验台验证</button><button onclick="opine()">📝 对本章提意见</button></div>
 <div class="tools"><button onclick="changeChapter(${i-1})" ${i?'':'disabled'}>上一章</button><button onclick="font(-1)">A−</button><button onclick="font(1)">A+</button><button aria-label="切换夜读" onclick="toggleNight(this)">${night?'☀️':'🌙'}</button><button onclick="finishChapter()" ${i+1<vol.chapters.length?'':'disabled'}>下一章</button></div>`)
 centerStrip('reader')
 font(0)
}
function finishChapter(){
 mark('r'+chapter)
 if(chapter+1<vol.chapters.length)changeChapter(chapter+1)
 else go(0)
}
function toggleNight(el){night=!night;save('night',night);document.body.classList.toggle('night',night);el.textContent=night?'☀️':'🌙'}
function font(delta){size=Math.min(27,Math.max(16,size+delta));save('size',size);$('story').style.setProperty('--size',size+'px')}
function memoryCard(t){
 const sheet=$('sheet');sheet.querySelector('h2').textContent=t;sheet.querySelector('p').textContent=glossary[t];sheet.querySelector('.formula').textContent=({AO:'概率密度 = |ψ|²',LCAO:'ψ = Σ cᵢφᵢ',节面:'ψ = 0',CV:'先确认参比，再读起始电位',激子结合能:'同体系估算 · 输运隙 − 光学隙',HOMO:'已占据轨道中能量最高',LUMO:'空轨道中能量最低','π*':'反相组合 · 多一个核间节面'})[t]||'记忆锚点 · '+glossary[t].split('。')[0];sheet.showModal()
}
$('sheet').onclick=e=>{if(e.clientY<$('sheet').getBoundingClientRect().top)$('sheet').close()}
function verifyChapter(i){
 go(3)
 if(i===0)return jump(5)
 if(i===1){stage=2;openPage(0);$('back').scrollIntoView({block:'center'});return}
 openPage(2);method([0,0,3,4,6][i]);$('matches').scrollIntoView()
 if(i===2){const cv=$('cvRead').closest('details');cv.open=true;cv.scrollIntoView()}
}
let speed=restore('speed',1),speaking=false,voiceIndex=0
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
function stopVoice(){speaking=false;if(window.speechSynthesis)speechSynthesis.cancel()}
function transport(active){
 const button=$('toggle')
 if(!button)return
 $('mini').textContent=active?'暂停':'播放'
 button.innerHTML=icon(active?'M7 5v14M17 5v14':'M6 3L21 12 6 21Z')
 button.setAttribute('aria-label',active?'暂停':'播放')
}
function stopAudio(){if($('player'))$('player').pause();stopVoice();transport(false)}
function skip(seconds){seekTo(Math.max(0,Math.min(vol.episodes[episode].duration,+$('seek').value+seconds)))}
const rates=[1,1.25,1.5,.75],rateText=()=>speed===1?'1.0×':speed+'×'
function playEpisode(i){listen(i);togglePlay()}
function listen(i){
 if($('player')){const old=$('player');old.onpause=old.ontimeupdate=old.onerror=old.onloadedmetadata=null}
 stopAudio();episode=i;save(vol.id+'episode',i)
 const ep=vol.episodes[i]
 put('studio',`<article class="playerCard"><div class="album"><img src="./icons/apple-touch-icon.png" alt=""><div>
 <div class="label">正在收听　/　EP 0${i+1}</div><h2>${vol.chapters[i][0]}</h2><small>老陈 × 小周 · 双人科学对谈</small></div></div>
 <audio id="player" preload="metadata" playsinline></audio>
 <input type="range" aria-label="播放进度" id="seek" min="0" max="${ep.duration}" step=".01" value="0" oninput="seekTo(+this.value)">
 <div class="spread" id="timer"></div>
 <div class="controls"><button aria-label="后退15秒" onclick="skip(-15)">↺ 15s</button><button id="toggle" onclick="togglePlay()"></button><button aria-label="快进15秒" onclick="skip(15)">15s ↻</button><button id="rate" aria-label="倍速" onclick="setRate(rates[(rates.indexOf(speed)+1)%4])">${rateText()}</button></div></article>
 <div class="spread"><h2>全部剧集</h2><small>共 ${vol.episodes.length} 期</small></div>
 <div class="strip">${vol.episodes.map((e,j)=>btn(`<small>${tick('p',j)}0${j+1} · ${clock(Math.round(e.duration))}</small><strong>${short[j]}</strong>`,'playEpisode('+j+')',j===i)).join('')}</div>
 <div id="now" hidden class="spread"><button onclick="window.scrollTo(0,0)">↑ ${short[i]}</button><small id="elapsed"></small><button onclick="togglePlay()" id="mini"></button></div>
 <div id="fallback" hidden class="box">音频无法播放，可尝试 Web Speech 系统朗读，离线取决于本机语音。<button onclick="speakLine(voiceIndex)">朗读字幕</button></div>
 <div class="spread" style="margin:18px 0"><b>对话字幕 · 点句跳转</b><button onclick="opine()">本期提意见</button></div>
 ${ep.lines.map((s,j)=>`<button class="line" onclick="seekTo(${ep.times[j]});if($('player').paused&&!speaking)togglePlay()"><i>${j%2?'周':'陈'}</i><span><small>${j%2?'小周':'老陈'}　${clock(ep.times[j])}</small>${s}</span></button>`).join('')}`)
 transport(false);centerStrip('studio')
 const a=$('player')
 a.onloadedmetadata=()=>{a.playbackRate=speed;sync(a.currentTime)}
 a.ontimeupdate=()=>{if(!speaking)sync(a.currentTime)}
 a.onplay=()=>transport(true)
 a.onpause=()=>{if(!speaking)transport(false)}
 a.onerror=()=>$('fallback').hidden=false
 a.onended=()=>{mark('p'+i);const el=document.querySelector('#studio .strip .on small');if(!el.querySelector('em'))el.insertAdjacentHTML('afterbegin',tick('p',i));toast('本期已听完')}
 a.src=ep.url;sync(0);window.scrollTo(0,0)
}
window.addEventListener('scroll',()=>{
 if(tab===2&&$('now'))$('now').hidden=$('toggle').getBoundingClientRect().bottom>54
},{passive:true})
function sync(t){
 $('elapsed').textContent=clock(t)
 const ep=vol.episodes[episode],prev=voiceIndex
 $('seek').value=t;$('seek').style.setProperty('--at',100*t/ep.duration+'%');put('timer','<span>'+clock(t).padStart(5,'0')+'</span><span>'+clock(Math.round(ep.duration)).padStart(5,'0')+'</span>')
 voiceIndex=ep.times.reduce((n,x,i)=>t>=x?i:n,0)
 document.querySelectorAll('.line').forEach((el,i)=>el.classList.toggle('active',i===voiceIndex))
 if(tab===2&&prev!==voiceIndex&&(speaking||!$('player').paused)){
  const el=document.querySelector('.line.active'),r=el.getBoundingClientRect()
  if(r.bottom>innerHeight-$('dock').offsetHeight-$('now').offsetHeight||r.top<$('mast').getBoundingClientRect().bottom)
   el.scrollIntoView({block:'start',behavior:'smooth'})
 }
}
function seekTo(t){sync(t);if(speaking)speakLine(voiceIndex);else if(!$('player').error)$('player').currentTime=t}
function setRate(x){speed=x;$('rate').textContent=rateText();save('speed',x);$('player').playbackRate=x;if(speaking)speakLine(voiceIndex)}
async function togglePlay(){
 const a=$('player')
 if(speaking)return stopAudio()
 if(!a.paused)return a.pause()
 if(a.error)return speakLine(voiceIndex)
 try{a.playbackRate=speed;await a.play()}catch{if(a===$('player'))$('fallback').hidden=false}
}
let utterance
function speakLine(j){
 stopAudio()
 if(!window.speechSynthesis)return toast('系统朗读不可用，请阅读下方字幕')
 const ep=vol.episodes[episode]
 if(j>=ep.lines.length){mark('p'+episode);return}
 speaking=true;sync(ep.times[j]);transport(true)
 const u=utterance=new SpeechSynthesisUtterance(ep.lines[j])
 u.lang='zh-CN';u.rate=speed
 u.onend=()=>{if(speaking&&u===utterance)speakLine(j+1)}
 u.onerror=()=>{if(speaking&&u===utterance){stopAudio();toast('未能朗读，请检查中文语音包')}}
 speechSynthesis.speak(u)
}
const tags=['太难了/补基础','太浅了/上硬度','想加表征/案例','小说剧情','播客节奏','催更新卷','界面建议']
let notes=restore('notes',[]),target=''
function currentContext(){
 let part=['学习路线 · '+['原子到分子','双原子能级','共轭与配位','应用案例库'][stage],$('palette')?.getBoundingClientRect().top<innerHeight/2?'共轭调色板':'双原子 MO 耦合 '+names[mol],'表征对照 '+($('route')?.open?'学习路线 · 第'+(stage+1)+'阶':$('how')?.parentNode.querySelector('.on')?.textContent||''),'光谱侦探第'+(ci+1)+'关 '+cases[ci][0]][page]
 return ['[档案室]',`[${serial(vol)}·小说第${chapter+1}章 ${vol.chapters[chapter][0]}]`,`[${serial(vol)}·播客第${episode+1}期 ${vol.chapters[episode][0]} ${clock(+$('seek')?.value||0)}]`,'[卷一·'+part+']'][tab]
}
function opine(){go(4,currentContext())}
function mailbox(ctx){
 target=ctx
 const draft=restore('draft'+ctx,{body:'',tags:ctx.includes('预留')?[5]:[]})
 put('mail',`<div class="label">CHEMNOIR / FEEDBACK</div><h1>意见箱</h1><div class="box"><b id="target"></b>
 <div class="row" id="tags" style="margin-top:14px">${tags.map((t,i)=>btn(t,'tagNote(this)',draft.tags.includes(i))).join('')}</div>
 <textarea rows="4" maxlength="1800" id="request" placeholder="哪里卡住了？希望下一版怎么改？" oninput="saveDraft()"></textarea>
 <button class="go" onclick="addNote()">保存并生成迭代单</button>
 <p class="note">意见仅保存在这台设备上。分享、复制或提交 Issue 后，可手动勾选已发。</p></div>
 <details><summary>配置 GitHub 仓库</summary><input type="url" id="repo" placeholder="https://github.com/用户名/仓库名"><button onclick="setRepo()">保存仓库</button><p>公开仓库的 Issue 人人可见，提交前请移除隐私信息。</p></details>
 <h2>历史意见</h2><div id="history"></div>`)
 $('target').textContent='当前关联 · '+ctx.slice(1,-1);$('request').value=draft.body;$('repo').value=restore('repo','');listNotes()
}
function tagNote(el){el.setAttribute('aria-pressed',el.classList.toggle('on'));saveDraft()}
function draftData(){return {body:$('request').value,tags:[...$('tags').children].flatMap((el,i)=>el.matches('.on')?[i]:[])}}
function saveDraft(){save('draft'+target,draftData())}
function addNote(){
 const d=draftData()
 if(!d.body.trim()&&!d.tags.length)return toast('请选择标签或填写意见')
 const next=[{...d,ctx:target,date:new Date().toLocaleString('zh-CN'),sent:false},...notes]
 if(!save('notes',next))return
 notes=next;save('draft'+target,{body:'',tags:[]});mailbox(target);$('history').scrollIntoView();toast('已保存在本机')
}
function ticket(n){return ['《物相侦探局》迭代单',n.ctx,n.date,'分类｜'+(n.tags.map(i=>tags[i]).join('、')||'其他'),'需求｜'+(n.body.trim()||n.tags.map(i=>tags[i]).join('、')),'验收｜复核科学口径，验证手机操作和离线可用性。'].join('\n')}
function listNotes(){
 put('history',notes.map((n,i)=>`<div class="box"><pre id="ticket${i}"></pre><div class="row"><button onclick="shareNote(${i})">微信/系统分享</button><button onclick="copyNote(${i})">复制迭代单</button><button onclick="issue(${i})">GitHub Issue ↗</button></div><div class="spread"><label><input type="checkbox" ${n.sent?'checked':''} onchange="notes[${i}].sent=this.checked;save('notes',notes)"> 已发给团队</label><button onclick="deleteNote(${i})">删除</button></div></div>`).join('')||'<p>暂无记录。保存后可通过微信/系统分享、复制迭代单或提交 GitHub Issue。</p>')
 notes.forEach((n,i)=>$('ticket'+i).textContent=ticket(n))
}
function deleteNote(i){if(confirm('删除这条本机意见？')){notes.splice(i,1);save('notes',notes);listNotes()}}
async function copyNote(i){
 try{await navigator.clipboard.writeText(ticket(notes[i]))}
 catch{
  const range=document.createRange();range.selectNodeContents($('ticket'+i))
  const sel=getSelection();sel.removeAllRanges();sel.addRange(range)
  try{if(!document.execCommand('copy'))throw Error()}catch{return toast('已选中迭代单，请长按复制')}
 }
 toast('迭代单已复制')
}
async function shareNote(i){
 if(!navigator.share)return copyNote(i)
 try{await navigator.share({title:'物相侦探局迭代单',text:ticket(notes[i])})}catch(e){if(e.name!=='AbortError')copyNote(i)}
}
function setRepo(){
 const url=$('repo').value.trim().replace(/\/$/,'').replace(/\.git$/,'')
 if(!/^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/.test(url)||/\/\.{1,2}$/.test(url))return toast('请填写完整 GitHub 仓库网址')
 if(save('repo',url))toast('已保存仓库')
}
function issue(i){
 const url=restore('repo','')
 if(!url){$('repo').parentNode.open=true;$('repo').focus();return toast('请先配置仓库')}
 const n=notes[i]
 window.open(url+'/issues/new?'+new URLSearchParams({title:n.ctx+' '+(n.tags.map(j=>tags[j]).join(' ')||'改进建议'),body:ticket(n)}),'_blank','noopener')
}
go(0)
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 const sw=navigator.serviceWorker
 let active=!!sw.controller
 sw.addEventListener('controllerchange',()=>{if(active)location.reload();active=true})
 sw.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
  function check(){if(reg.installing)reg.installing.addEventListener('statechange',e=>{if(e.target.state==='redundant')$('status').textContent='缓存失败 · 请联网重试'})}
  check();reg.addEventListener('updatefound',check)
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&navigator.onLine)reg.update().catch(()=>{})})
  return sw.ready
 }).then(()=>{$('status').textContent='离线就绪'}).catch(()=>$('status').textContent='缓存失败 · 请联网重试')
}else $('status').textContent='离线安装需要 HTTPS'
