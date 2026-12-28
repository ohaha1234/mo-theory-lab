const English=(()=>{
 const modes=['点物学词','场景用语','2 分钟自测']
 let s=englishScenes[0],mode=0,index=0,expanded=new Set()
 const button=(t,fn,attrs='')=>`<button ${attrs} onclick="English.${fn}">${t}</button>`
 const group=(a,i,name)=>`<div class="enGroup ${name}">${a.map((t,j)=>button(t,name+'('+j+')','aria-pressed="'+(i===j)+'"')).join('')}</div>`
 const audio=i=>[1,.75].map(r=>button(r===1?'🔊 正常朗读':'🐢 0.75× 慢速',`speak(${i},${r})`)).join('')
 function say(text,rate=1){
  const fail=()=>toast('暂无可用英文语音，请检查系统英文语音包或网络')
  try{
   const synth=window.speechSynthesis,voices=synth.getVoices().filter(v=>/^en[-_]/i.test(v.lang)&& (navigator.onLine||v.localService))
   if(!voices.length)return fail()
   synth.cancel()
   const u=new SpeechSynthesisUtterance(text)
   u.voice=voices.find(v=>/^en-US$/i.test(v.lang)&&v.localService)||voices.find(v=>/^en-US$/i.test(v.lang))||voices[0]
   u.lang=u.voice.lang;u.rate=rate
   u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))fail()}
   synth.speak(u)
  }catch{fail()}
 }
 function render(){
  const el=$('english')
  el.style.setProperty('--accent',s.color);el.style.setProperty('--tint',s.tint)
  put('english',`<div class="spread"><h1>场景英语</h1><b class="enName">SCENE ENGLISH　/　${s.en}</b></div>
  ${group(englishScenes.map(v=>v.icon+' '+v.zh+(places[v.id]?'<span class="bound"> ✓</span>':'')),englishScenes.indexOf(s),'select')}
  <div class="enBar">${button('📍 识别我在哪','locate(false)')}${button('📌 绑定此地','locate(true)')}${button('📸 拍场景学英语','photos()')}</div>
  <div class="privacy">定位仅存手机本地，不上传${places[s.id]?button('✓ 已绑定 · 清除','clear()'):''}</div>
  ${group(modes,mode,'switchMode')}<div id="lesson"></div>`)
  if(mode===0)words()
  if(mode===1)phrases()
  if(mode===2)quiz()
 }
 function select(i){s=englishScenes[i];index=0;expanded.clear();stopVoice();render()}
 function switchMode(i){$('toast').hidden=true;mode=i;stopVoice();render()}
 function words(){
  put('lesson',`<div class="panorama">${sceneArt(s)}${s.objects.map((o,i)=>button('<b>'+(i+1)+'</b>',`pick(${i})`,`class="pin" style="left:${o.x}%;top:${o.y}%" aria-label="${i+1} ${o.zh}"`)).join('')}</div>
  <div id="word" class="enCard" aria-live="polite"></div><div class="chips">${s.objects.map((o,i)=>button((i+1)+' '+o.zh,`pick(${i})`)).join('')}</div>`)
  pick(index)
 }
 function pick(i){
  index=i
  const o=s.objects[i],card=db.cards[key(o)]
  document.querySelectorAll('.pin,.chips button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j%s.objects.length))
  put('word',`<div class="spread"><h2 lang="en">${o.en}</h2>${button(card?.familiar?'★ 已熟悉':card?'✓ 复习中':'☆ 加入复习','star()','class="star"')}</div>
  <div class="ipa">${o.ipa}　${o.pos} ${o.zh}</div>
  <p lang="en">${o.exampleEn}<small>${o.exampleZh}</small></p>
  <div class="tip">💡 ${o.tip}</div><div class="sound">${audio(i)}</div>`)
 }
 function star(){
  const id=key(s.objects[index]),c=db.cards[id]
  if(c?.retry===today())return toast('已安排无提示复查，完成后再标记熟悉')
  commit(d=>{d.cards[id]=c&&!c.familiar?{...c,familiar:true,dueAt:tomorrow(1)}:{...(c||fresh()),familiar:false,dueAt:Date.now()}
   if(!d.pending[s.id]?.result&&!d.pending[s.id]?.assisted)delete d.pending[s.id]
   d.undo=null})
  pick(index)
 }
 function phrases(){
  put('lesson',`<div class="spread"><small>先试着说一遍，再看英文</small>${button(expanded.size===s.phrases.length?'全部收起':'全部展开','toggle(-1)')}</div>`+s.phrases.map((p,i)=>{
   const open=expanded.has(i)
   return `<div class="enCard"><b class="enName">${p.tag}</b><div class="spread"><strong>${p.zhPrompt}</strong>${button(open?'收起':'点击看地道英文',`toggle(${i})`,`aria-expanded="${open}"`)}</div>${open?`<h2 lang="en">${p.en.replace(p.keyChunk,'<mark>'+p.keyChunk+'</mark>')}</h2><p>${p.note}</p><div class="sound">${audio(i)}</div>`:''}</div>`
  }).join(''))
 }
 function toggle(i){
  if(i<0)expanded=new Set(expanded.size===s.phrases.length?[]:s.phrases.map((_,j)=>j))
  else if(expanded.has(i))expanded.delete(i)
  else expanded.add(i)
  phrases()
 }
 const places=restore('enPlaces',{})
 function locate(bind){
  const current=s.id,fail=()=>toast('无法识别，可先绑定当前位置，或直接在上方手动切场景')
  if(!navigator.geolocation||(!bind&&!Object.keys(places).length))return fail()
  toast('正在定位…')
  try{navigator.geolocation.getCurrentPosition(({coords:{latitude:a,longitude:b}})=>{
   if(tab!==5||s.id!==current)return
   if(bind){
    if(save('enPlaces',{...places,[current]:[a,b]})){places[current]=[a,b];render();toast('已绑定'+s.zh+'，仅保存在本机')}
    return
   }
   const rad=Math.PI/180
   let best=350,found=-1
   englishScenes.forEach((v,i)=>{
    if(!places[v.id])return
    const [x,y]=places[v.id],h=Math.sin((x-a)*rad/2)**2+Math.cos(x*rad)*Math.cos(a*rad)*Math.sin((y-b)*rad/2)**2
    const dist=12742000*Math.asin(Math.sqrt(h))
    if(dist<=best){found=i;best=dist}
   })
   if(found<0)return fail()
   select(found);toast('已识别你在：'+s.zh)
  },fail,{timeout:9000,enableHighAccuracy:true})}catch{fail()}
 }
 function clear(){const next={...places};delete next[s.id];if(save('enPlaces',next)){delete places[s.id];render()}}
 let images=restore('enPhotos',[]),preview='',serial=0
 function photos(){
  put('photos',`<button style="float:right" onclick="this.parentNode.close()">关闭</button><h2>我的实景素材本</h2>
  <p class="note">照片压缩后仅存本机。分享前请检查人脸、工牌及文件内容。</p>
  <div class="sound"><button onclick="$('camera').click()">📸 后置相机</button><button onclick="$('albumEn').click()">从相册选图</button></div>
  <input hidden type="file" id="camera" accept="image/*" capture="environment" onchange="English.compress(this)">
  <input hidden type="file" id="albumEn" accept="image/*" onchange="English.compress(this)">
  <div id="editPhoto" hidden><img id="thumb" alt="实景预览"><label>场景 <select id="photoTag">${englishScenes.map(v=>`<option ${v===s?'selected':''}>${v.zh}</option>`).join('')}</select></label>
  <textarea id="askEn" maxlength="240" placeholder="拍了 Costco 货架，帮我挑几个地道表达"></textarea>${button('保存到本机','storePhoto()','class="go"')}</div>
  <p id="photoMsg" role="status"></p><div id="gallery"></div>`)
  gallery();$('photos').showModal()
 }
 function gallery(){
  put('gallery',images.length?images.map((v,i)=>`<div class="enCard"><img alt="实景照片"><p></p>${button('📤 发给 AI 定制学习素材',`share(${i})`)}${button('删除',`remove(${i})`)}<div role="status"></div></div>`).join(''):'还没有照片，拍一张开始吧。')
  images.forEach((v,i)=>{const el=$('gallery').children[i];el.querySelector('img').src=v.src;el.querySelector('p').textContent=v.text})
 }
 async function compress(input){
  const file=input.files[0];if(!file)return
  const id=++serial,url=URL.createObjectURL(file),img=new Image()
  input.value='';$('editPhoto').hidden=true;$('photoMsg').textContent='正在压缩…'
  try{
   img.src=url;await img.decode()
   if(id!==serial||!input.isConnected)return
   const c=document.createElement('canvas'),ratio=Math.min(1,1024/Math.max(img.width,img.height))
   c.width=Math.max(1,Math.round(img.width*ratio));c.height=Math.max(1,Math.round(img.height*ratio))
   c.getContext('2d').drawImage(img,0,0,c.width,c.height)
   preview=c.toDataURL('image/jpeg',.78);$('thumb').src=preview;$('editPhoto').hidden=false;$('photoMsg').textContent=''
  }catch{$('photoMsg').textContent='无法读取，请换一张 JPG 或 PNG 照片。'}finally{URL.revokeObjectURL(url)}
 }
 function storePhoto(){
  const next=[{src:preview,text:$('photoTag').value+' · '+($('askEn').value.trim()||'请根据照片挑选常用英文词句。')},...images]
  if(!save('enPhotos',next))return $('photoMsg').textContent='空间不足，请先备份并删除部分素材。'
  images=next;$('editPhoto').hidden=true;$('askEn').value='';gallery()
 }
 function remove(i){const next=images.filter((_,j)=>i!==j);if(save('enPhotos',next)){images=next;gallery()}}
 async function share(i){
  const v=images[i],msg=$('gallery').children[i].lastElementChild
  const text=v.text+' 请结合照片给出英文物品名、音标、中文、自然例句和地道口语。',title='场景英语'
  msg.textContent=''
  try{
   const files=[new File([Uint8Array.from(atob(v.src.split(',')[1]),c=>c.charCodeAt(0))],'scene.jpg',{type:'image/jpeg'})]
   if(navigator.share&&navigator.canShare?.({files}))return await navigator.share({files,title,text})
  }catch(e){if(e.name==='AbortError')return}
  msg.textContent='请另附上方照片。'
  try{if(navigator.share)return await navigator.share({title,text});await navigator.clipboard.writeText(text);msg.textContent+='请求已复制。'}
  catch(e){if(e.name!=='AbortError')msg.textContent+='请复制：'+text}
 }
 // Keep the displayed question (including hint use) across reloads.
 let db=restore('enStudy',{cards:{},events:[],pending:{},extra:{}})
 const key=o=>s.id+'/'+o.id
 const fresh=()=>({intervalDays:0,ease:2.5,reps:0,dueAt:0,firstTryHistory:[]})
 function commit(fn){
  const d=JSON.parse(JSON.stringify(db))
  fn(d)
  if(!save('enStudy',d))return false
  db=d;return true
 }
 function tomorrow(n){
  const dt=new Date()
  dt.setDate(dt.getDate()+n)
  return dt.setHours(0,0,0,0)
 }
 const today=()=>tomorrow(0)
 const pending=()=>db.pending[s.id]
 const items=()=>s.objects.flatMap((o,i)=>s.phrases[i]?[o,s.phrases[i]]:[o])
 const item=id=>items().find(o=>key(o)===id)
 const uid=()=>Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')
 function plan(){
  const day=today(),now=Date.now(),list=items(),events=db.events.filter(e=>e.at>=day)
  const seen=o=>db.cards[key(o)]?.firstTryHistory.length
  const due=list.filter(o=>seen(o)&&db.cards[key(o)].dueAt<=now).sort((a,b)=>db.cards[key(a)].dueAt-db.cards[key(b)].dueAt)
  const retry=list.filter(o=>db.cards[key(o)]?.retry===day).sort((a,b)=>db.cards[key(a)].after-db.cards[key(b)].after)
  const unseen=list.filter(o=>!seen(o)&&(!db.cards[key(o)]||db.cards[key(o)].dueAt<=now))
   .sort((a,b)=>Number(!!db.cards[key(b)])-Number(!!db.cards[key(a)]))
  const mastered=list.filter(o=>db.cards[key(o)]?.reps>=2).length
  const overdue=Object.values(db.cards).some(c=>c.firstTryHistory.length&&c.dueAt>0&&c.dueAt<day)
  const limits=db.extra.day===day?db.extra:{}
  const used=events.length,newCount=events.filter(e=>e.isNew).length
  const totalLimit=limits.total||20,newLimit=limits.newLimit||6
  const reviewCount=due.length+retry.length
  let reason=''
  if(!reviewCount&&unseen.length&&overdue)reason='其他场景有逾期卡，暂停新词'
  else if(used>=totalLimit&&(reviewCount||unseen.length))reason='今日 '+used+' 次已完成'
  else if(!reviewCount&&unseen.length&&newCount>=newLimit)reason='今日已学 '+newCount+' 张新卡'
  const ready=retry.find(o=>db.cards[key(o)].after<=db.events.length)
  const next=due[0]||ready||(!overdue&&newCount<newLimit&&unseen[0])||retry[0]
  return {day,used,newCount,totalLimit,newLimit,mastered,due:due.length+retry.length,unseen:unseen.length,reason,next,
   canExtend:!!reason&&!!(due.length||retry.length||(!overdue&&unseen.length))}
 }
 function openQuestion(a){
  const o=a.next,id=key(o),retry=db.cards[id]?.retry===a.day
  const match=!retry&&db.events.filter(e=>e.id.startsWith(s.id+'/')).length%2===1
  const pool=(o.zh?s.objects:s.phrases).filter(v=>v!==o)
  const choices=[id]
  while(choices.length<3)choices.splice(Math.floor(Math.random()*(choices.length+1)),0,key(pool.splice(Math.floor(Math.random()*pool.length),1)[0]))
  commit(d=>{d.pending[s.id]={id,eventId:uid(),match,choices,assisted:false,day:a.day}})
 }
 const chunk=o=>o.keyChunk||o.en
 const norm=t=>t.toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?]/g,'').trim().replace(/\s+/g,' ')
 function quiz(){
  const a=plan()
  // A submitted answer still needs its rating, even at midnight or after changing scenes.
  if(pending()?.result){a.reason='';a.next=item(pending().id)}
  if(!a.reason&&a.next&&(!pending()||(!pending().result&&
   (pending().day!==a.day||(!pending().assisted&&pending().id!==key(a.next))))))openQuestion(a)
  const u=db.undo,q=pending()
  const stats=`<div class="progress"><div><small>今日待复习</small><strong>${a.due}</strong></div><div><small>已掌握</small><strong>${a.mastered}</strong></div><div><small>今日总尝试</small><strong>${a.used} / ${a.totalLimit}</strong></div></div>`
  const undo=u&&u.scene===s.id?`<div class="spread tip">${u.message}${button('↩ 撤销刚才评分','undo()')}</div>`:''
  const body=a.reason||!a.next?`<div class="enCard"><h2>${a.reason||'本场景今日已完成'}</h2><p>待复习 ${a.due} · 未学 ${a.unseen}</p>${a.canExtend?button('自主加练','extra()'):''}</div>`:q?question(q):'学习进度无法保存，请检查本机存储。'
  put('lesson',stats+undo+body+`<p class="note">三场景合计 · 今日新卡 ${a.newCount} / ${a.newLimit}　连续独立记对 2 次算掌握。<br>先复习到期卡，错过一天不扣分。提示或揭示后会再做无提示检查。</p>${button('导出学习备份 JSON','backup()','class="backup"')}`)
 }
 function question(q){
  const o=item(q.id),prompt=o.zh||o.zhPrompt
  const title=`<div class="label">${q.match?'语境辨义 · 选出最自然的表达':'主动回想 · 说出或拼写英文'}</div>`
  let body=''
  if(q.result){
   body=`<h2>${o.en}</h2><div class="tip">${q.result} · ${o.note||o.tip}</div><p>这次回想有多轻松？</p><div class="ratings">${['忘了','吃力','记得','秒答'].map((t,i)=>button(t+'<small>'+['Again','Hard','Good','Easy'][i]+'</small>',`rate('${q.eventId}',${i})`)).join('')}</div>`
  }else if(q.match){
   const gap=(o.exampleEn||o.en).replace(new RegExp(chunk(o),'i'),' ____ ')
   body=`<h2 lang="en">${gap}</h2><small>${o.exampleZh||prompt}</small>`+q.choices.map((v,i)=>button(chunk(item(v)),`answer(${i})`,'class="option"')).join('')
  }else{
   body=`<h2 class="recall">${prompt}</h2>
   <input id="spelling" aria-label="英文拼写" placeholder="输入英文，或先在心里说一遍" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">
   <div class="sound">${button('🔊 听发音提示','hint(true)')}${button('看首字母提示','hint(false)')}</div>
   <p id="enHint" role="status">${q.assisted?'已使用提示':''}</p>
   ${button('核对答案','answer(-1)','class="go"')}`
  }
  return `<div class="enCard quiz">${title+body}${q.result?'':button('想不起来，查看答案','answer(-2)','class="forget"')}</div>`
 }
 function hint(sound){
  const q=pending();if(!q||q.result)return
  if(!commit(d=>d.pending[s.id].assisted=true))return
  const en=item(q.id).en
  $('enHint').textContent=sound?'已使用发音提示':'首字母 · '+en.split(' ').map(t=>t[0]+'…').join(' ')
  if(sound)say(en)
 }
 function answer(i){
  const q=pending();if(!q||q.result)return
  if(q.day!==today()){quiz();return toast('新的一天，已更新复习安排')}
  const typed=$('spelling')?.value.trim()
  const revealed=i===-2||i===-1&&!typed
  const correct=!revealed&&(q.match?q.choices[i]===q.id:norm(typed)===norm(item(q.id).en))
  const result=revealed?(i===-2?'想不起来':'直接揭示'):!correct?'回答有误':q.assisted?'提示后答对':'独立首答正确'
  if(commit(d=>Object.assign(d.pending[s.id],{correct,revealed,result,at:Date.now(),response:q.match?q.choices[i]:typed})))quiz()
 }
 function schedule(old,event,count){
  const c=JSON.parse(JSON.stringify(old||fresh()))
  const {rating:r,independent,at}=event
  c.firstTryHistory.push({at,independent,eventId:event.eventId})
  const success=independent&&r>0
  c.reps=success?c.reps+1:0
  c.intervalDays=!success?1:Math.max(1,Math.round((c.reps===1?1:c.reps===2?6:c.intervalDays*c.ease)*[0,.65,1,1.5][r]))
  c.ease=Math.max(1.3,c.ease+(success?[0,-.14,0,.1][r]:-.2))
  if(old?.retry===today())c.intervalDays=1
  c.dueAt=tomorrow(c.intervalDays)
  c.retry=success?null:today();c.after=count+2;c.familiar=c.reps>=2
  return c
 }
 function rate(eventId,rating){
  const q=pending()
  if(!q?.result||q.eventId!==eventId||db.events.some(e=>e.eventId===eventId))return
  const old=db.cards[q.id],independent=q.correct&&!q.assisted
  const event={...q,rating,independent,isNew:!old?.firstTryHistory.length}
  const c=schedule(old,event,db.events.length+1)
  if(commit(d=>{
   d.events.push(event);d.cards[q.id]=c
   d.undo={scene:s.id,old,q,message:c.retry?'稍后再练 · 明日复习':c.intervalDays+' 天后复习'}
   delete d.pending[s.id]
  }))quiz()
 }
 function undo(){
  const u=db.undo
  if(!u||u.scene!==s.id||db.events.at(-1)?.eventId!==u.q.eventId)return
  if(commit(d=>{
   d.events.pop();if(u.old)d.cards[u.q.id]=u.old;else delete d.cards[u.q.id]
   d.pending[s.id]=u.q;d.undo=null
  }))quiz()
 }
 function extra(){
  const a=plan()
  if(commit(d=>d.extra={day:a.day,total:a.totalLimit+(a.used>=a.totalLimit?10:0),
   newLimit:a.newLimit+(a.newCount>=a.newLimit?6:0)}))quiz()
 }
 function backup(){
  const a=document.createElement('a')
  const data={schemaVersion:1,exportedAt:new Date().toISOString(),...db}
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
  a.download='scene-english-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }
 return {render,select,switchMode,pick,star,toggle,locate,clear,photos,compress,storePhoto,share,remove,hint,answer,rate,undo,extra,backup,
 speak:(i,r)=>say((mode?s.phrases:s.objects)[i].en,r),
 context:()=>`[场景英语·${s.zh}·${modes[mode]}${mode?'':'·'+s.objects[index].zh}]`}
})()
