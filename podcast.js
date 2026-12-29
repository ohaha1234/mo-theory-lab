'use strict'
const nowPlaying=$('now'), mini=$('mini')
const intros=[
 '一根磁针，戳穿了双键的秘密。',
 '一氧化碳挑哪一头跟金属握手？',
 '能级搬了家，蓝光就消失了？',
 '分子没换，怎么拍出了三张脸？',
 '多出来的电量，第二圈就失踪了。',
 '只想买香蕉，怎么结账多了艘皮艇？',
 '一句 table this，半桌人准备散会。',
 '给反应瓶换口好空气，值多少钱？',
 '要不要 room？咖啡师没打算订房。'
]
const palette=[
 ['#005db7','#a3ecff','#ffd26a'],['#6841c5','#e3d9ff','#ff9166'],
 ['#017d83','#a6fff1','#ffcd60'],['#dc496d','#ffd1d5','#fff6ae'],
 ['#ffae46','#803a07','#fc673d'],['#315ce1','#acdfff','#ffbd56'],
 ['#dd6236','#ffe4b0','#ffda72'],['#008982','#b6ffe3','#ffc76d'],
 ['#8452cd','#ffe0ff','#ffac73']
]
const series=en=>en?'PhD · English in Context':'能级迷局'
const catalog=[...episodes,...enEpisodes].map((e,k)=>{
 const en=k>=episodes.length,i=en?k-episodes.length:k
 return {...e,k,en,i,title:en?e.title:cases[i][0],code:(en?'EN ':'EP ')+pad(i+1)}
})
function artwork(k,size){
 const [bg,ink,accent]=palette[k]
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const motif=[
 ()=>repeat(28,i=>`<ellipse cx="122" cy="131" rx="110" ry="43" transform="rotate(${-58+i*4} 122 131)"/>`),
 ()=>repeat(18,i=>`<circle cx="${56+i*7}" cy="125" r="80"/>`),
 ()=>repeat(19,i=>`<path d="M0 ${125+i*5}q65 0 76 -60t24 0t35 0t20 -26t32 70l60 8"/>`),
 ()=>repeat(22,i=>`<rect x="50" y="55" width="140" height="140" transform="rotate(${4*i} 120 125)"/>`),
 ()=>repeat(22,i=>`<ellipse cx="120" cy="${59+i*7}" rx="${94-36*Math.sin(i*.3)}" ry="26"/>`),
 ()=>repeat(27,i=>`<ellipse cx="${100+i*1.6}" cy="132" rx="117" ry="${24+i*1.55}" transform="rotate(${-57+i*1.8} 120 132)"/>`),
 ()=>repeat(26,i=>`<path d="M-10 ${60+i*7}L${94+i*4} ${35+i*6}L260 ${125+i*5}"/>`),
 ()=>repeat(21,i=>`<path d="M-10 ${110+i*5}Q50 ${-55+i*6} 120 ${120+i*4}T260 ${110+i*2}"/>`),
 ()=>repeat(24,i=>`<circle cx="120" cy="${142+i*2}" r="${104-i*3.8}"/>`)
 ]
 const [x,y]=[[122,131],[119,125],[166,77],[120,125],[120,126],[158,95],[81,118],[162,79],[120,181]][k]
 return `<svg class="art" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 240 240"><rect width="240" height="240" fill="${bg}"/>
 <g stroke="${ink}" stroke-width="${size<=64?1.45:.88}" fill="none">${motif[k]()}</g>
 <circle cx="${x}" cy="${y}" r="${k===5?27:19}" fill="${accent}"/>
 <text x="15" y="25" font-family="monospace" font-size="16" letter-spacing="1" fill="${ink}">${catalog[k].code}</text>
 <path d="M210 19h16m-8-8v16" stroke="${ink}"/></svg>`
}
let track=null
const position=restore('listening',{})
const playButton=(k,cls='')=>B(icon('play'),'playTrack('+k+')','disc '+cls,`data-play="${k}" aria-label="播放"`)
function feedRow(e,hero=false){
 const {k,title,code,lines,duration}=e
 const meta=clock(duration)+' · '+lines.length+' 句'
 const resume=position[k]>0||track===e&&!audio.ended
 return `<div class="${hero?'feature':'episode'}">
 ${B(artwork(k,hero?116:64)+`<span>${hero?`<small>${resume?'继续收听':'精选'}　/　${code}</small>`:''}<strong>${esc(title)}</strong><sub>${intros[k]}</sub><em>${meta}</em></span>`,'openTrack('+k+')','entry')}
 ${playButton(k)}</div>`
}
function podcast(en){
 const list=catalog.filter(e=>e.en===en)
 const pick=list.find(e=>track===e&&!audio.ended)||list.find(e=>position[en]===e.k&&position[e.k])||list[0]
 put('desk',`<div id="feed" data-en="${en}">${feedRow(pick,true)}
 <div class="row collection"><h3>全部剧集</h3><small>${series(en)}　/　${pad(list.length)}</small></div>
 ${list.map(e=>feedRow(e)).join('')}</div>`)
 updateButtons()
}
function updateButtons(){
 document.querySelectorAll('[data-play]').forEach(b=>{
  const active=track?.k===+b.dataset.play&&!audio.paused
  b.classList.toggle('playing',active)
  b.innerHTML=icon(active?'pause':'play')
  b.setAttribute('aria-label',active?'暂停':'播放')
 })
}
function remember(){
 if(!track)return
 position[track.k]=audio.ended?0:audio.currentTime
 position[english]=track.k
 save('listening',position)
}
function selectTrack(k){
 if(track?.k===k)return
 audio.pause()
 remember()
 track=catalog[k];english=track.en;ep=track.i;loop=false;current=0
 audio.src=track.url
 audio.playbackRate=speed
 if(position[k])audio.currentTime=position[k]
 mini.innerHTML=`<i></i>${B(artwork(k,36)+'<span><b>'+esc(track.title)+'</b><em id="miniTime"></em></span>','expandPlayer()','entry')}${playButton(k)}${B(icon('close'),'dismissMini()','','aria-label="关闭迷你播放器"')}`
 syncPlayer(true)
 updateButtons()
}
function dismissMini(){
 audio.pause();remember();mini.hidden=true
}
function startAudio(){
 clip.pause();stopSpeech()
 mini.hidden=false
 safePlay(audio)
}
function playTrack(k){
 selectTrack(k)
 if(audio.paused)startAudio()
 else audio.pause()
}
function openTrack(k){
 const playing=!audio.paused&&track?.k!==k
 selectTrack(k)
 if(playing)startAudio()
 expandPlayer()
}
function episodeList(){
 sheet('剧集列表',catalog.filter(e=>e.en===english).map(e=>B(artwork(e.k,36)+esc(e.title),`modal.close();openTrack(${e.k})`,'future choice')).join(''))
}
function cycle(b){
 speed=({1:1.25,1.25:1.5,1.5:2,2:.75,.75:1})[speed]
 audio.playbackRate=speed;b.textContent=speedLabel()
}
const speedLabel=()=>(speed===1?'1.0':speed)+'×'
function toggleLoop(b){
 loop=!loop;b.setAttribute('aria-pressed',loop)
 if(loop)playLine(current)
}
function jump(t){
 audio.currentTime=Math.min(track.duration,Math.max(0,t))
 syncPlayer(true)
}
function playLine(j){jump(track.times[j]);startAudio()}
function centerLine(smooth){
 const el=$('l'+current),list=$('lines')
 if(!el||!nowPlaying.open)return
 list.scrollTo({top:el.offsetTop-(list.clientHeight-el.offsetHeight)/2,behavior:smooth?'smooth':'instant'})
}
function syncPlayer(manual=false){
 if(!track)return
 const {duration,times,lines}=track
 let t=audio.currentTime
 if(loop&&!manual&&t>=(times[current+1]??duration)){
  audio.currentTime=t=times[current]
 }
 const j=Math.max(0,times.findLastIndex(v=>v<=t))
 if(current!==j||manual){
  $('l'+current)?.classList.remove('live')
  current=j
  $('l'+j)?.classList.add('live')
  if($('caption'))$('caption').textContent=lines[j]
  centerLine(!manual)
 }
 const pct=Math.min(1,t/duration)*100+'%'
 mini.style.setProperty('--played',pct)
 $('miniTime').textContent=clock(Math.min(t,duration))+' / '+clock(duration)
 if($('seek')){
  $('seek').value=t
  $('seek').style.setProperty('--played',pct)
  $('elapsed').textContent=clock(Math.min(t,duration))
 }
}
audio.ontimeupdate=()=>syncPlayer()
audio.onplay=()=>{
 if($('feed')?.dataset.en===String(english)){
  $('feed').querySelector('.feature').outerHTML=feedRow(track,true)
 }
 updateButtons()
}
audio.onpause=()=>{remember();updateButtons()}
audio.onended=()=>{if(loop)playLine(current);else remember()}
window.addEventListener('pagehide',remember)
document.addEventListener('visibilitychange',()=>{if(document.hidden)remember()})
nowPlaying.onclose=()=>{
 nowPlaying.innerHTML=''
 if($('feed'))podcast($('feed').dataset.en==='true')
}
function skipButton(n){
 const direction=n<0?'后退':'前进'
 return B(`<svg viewBox="0 0 32 32" aria-hidden="true"><path transform="${n<0?'translate(32 0) scale(-1 1)':''}" d="M22 6A13 13 0 1 0 28 13M22 1v6h-6" stroke="currentColor" fill="none" stroke-width="1.7"/><text x="16" y="21" text-anchor="middle" fill="currentColor" font-size="12">15</text></svg>`,`jump(audio.currentTime+(${n}))`,'skip',`aria-label="${direction}15秒"`)
}
function expandPlayer(reading=false){
 const {k,title,code,duration,lines,times,zh}=track
 nowPlaying.style.setProperty('--tint',palette[k][0])
 const hosts=track.hosts||(english?['Ava','Andrew']:([2,3].includes(track.i)?['小周','老陈']:['老陈','小周']))
 const seek=`<input type="range" aria-label="播放进度" id="seek" step=".01" min="0" max="${duration}" oninput="jump(+this.value)">
 <div class="row time"><em id="elapsed"></em><em>${clock(duration)}</em></div>`
 const repeat=B(icon('loop')+'单句循环','toggleLoop(this)','repeat','aria-pressed="'+loop+'"')
 const play=playButton(k,'mainPlay')
 tokens=[]
 const body=reading?`<div class="compact row">${artwork(k,48)}<strong>${esc(title)}</strong>${play}</div>
 ${seek}<div class="row optionsBar">${english?B(translated?'隐藏中文译文':'显示中文译文','translated=!translated;expandPlayer(true)'):'点时间重听'}${repeat}</div>
 <div id="lines" class="${translated?'cn':''}">
 ${lines.map((l,j)=>`<article id="l${j}" onclick="if(!event.target.closest('button'))playLine(${j})">
 ${B(icon('play')+clock(times[j]),'playLine('+j+')','stamp')}<div><small>${hosts[j%2]}</small>
 <div class="sentence">${english?transcript(l,j):esc(l)}</div>${english?'<p>'+esc(zh[j])+'</p>':''}</div></article>`).join('')}</div>`:
 `<div class="sleeve">${artwork(k,240)}
 <div><small>${code}　/　${english?'PhD TALK':'双人对谈'}</small>
 <h1>${esc(title)}</h1><sub>${hosts.join('　×　')}</sub></div></div>
 ${seek}<div class="controls">${B(speedLabel(),'cycle(this)')}${skipButton(-15)}${play}${skipButton(15)}${repeat}</div>
 ${B('<span id="caption"></span>'+icon('next'),'expandPlayer(true)','preview')}`
 nowPlaying.innerHTML=`<div class="deck ${reading?'reading':''}">
 <div class="mast">${B('<svg viewBox="0 0 24 24"><path d="M3 8l9 8 9-8" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>','nowPlaying.close()','','aria-label="收起播放器"')}
 <b>${series(english)}</b>${B(icon('list')+'剧集','episodeList()')}</div>
 ${group(['封面','逐字稿'],+reading,'expandPlayer','seg modes')}${body}</div>`
 if(!nowPlaying.open)nowPlaying.showModal()
 nowPlaying.scrollTop=0
 syncPlayer(true);updateButtons()
}
