
const studyKey='studio6',policy={algorithm:'SM-2/6.0',budget:20,newLimit:5,quality:[1,3,4,5]}
let db=null,sourceFilter=0
const uid=()=>Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')
function commit(edit){
 const next=JSON.parse(JSON.stringify(db));edit(next)
 if(!save(studyKey,next))return false
 db=next;return true
}
function toggleItem(v){
 const remove=!!db.items[v.id]
 if(!commit(d=>{
 if(remove){delete d.items[v.id];if(d.pending?.id===v.id)d.pending=null}
 else d.items[v.id]=v
 d.undo=null
 }))return false
 if(!modal.open)toast(remove?'已移除':'已加入复习曲线')
 return true
}
function day(n=0){
 const d=new Date();d.setDate(d.getDate()+n);return d.setHours(0,0,0,0)
}
function plan(){
 const keys=Object.keys(db.items),p=db.progress,now=Date.now(),today=day()
 const events=db.events.filter(e=>!e.undone&&e.at>=today)
 const due=keys.filter(k=>p[k]?.due<=now).sort((a,b)=>p[a].due-p[b].due)
 const fresh=keys.filter(k=>!p[k])
 const retries=keys.filter(k=>p[k]?.retry===today&&p[k].after<=events.length)
 const available=Math.max(0,policy.newLimit-events.filter(e=>!e.before).length)
 const used=events.length+(db.pending?1:0)
 const next=db.pending?.id||(used<policy.budget&&(due[0]||retries[0]||(available&&fresh[0])))
 return {next,used,count:due.length+retries.length+Math.min(available,fresh.length),backlog:due.length,mastered:keys.filter(k=>p[k]?.reps>=2).length,events}
}
function review(){
 let q=plan()
 if(q.next&&!db.pending){
 if(!commit(d=>d.pending={id:q.next,eventId:uid(),started:Date.now(),assisted:false,hints:[]}))return
 q=plan()
 }
 const a=db.pending,v=db.items[a?.id]
 main.innerHTML=`<div class="row"><h1>复习</h1>${B(icon('down')+'导出 JSON 备份','backup()','link')}</div>
 <section class="stats">${['今日待复习','已掌握','今日预算'].map((t,i)=>'<div><sub>'+t+'</sub><strong>'+[q.count,q.mastered,q.used+' / 20'][i]+'</strong></div>').join('')}</section>
 ${q.backlog?'<p>优先复习到期项，暂缓新卡。</p>':''}
 ${v?question(a,v):panel(`<small>今日回顾</small><h2>${q.used>=20?'今日预算已用完':q.used?'本轮已完成':'暂无待复习项'}</h2><p>独立答对 ${q.events.filter(e=>e.success).length} · 借助提示 ${q.events.filter(e=>e.assisted).length} · 待再练 ${q.events.filter(e=>!e.success).length}</p>${B('前往学习领域','navigate(0)','link')}`)}
 <div class="row"><sub>${q.events.length?'最近一次排期 · '+new Date(q.events.at(-1).after.due).toLocaleDateString():'SM-2 · 口述自评'}</sub>${B('撤销上一条评分','undoGrade()','link',db.undo?'':'disabled')}</div>
 <details id="library"><summary>我的生词与收藏库　${Object.keys(db.items).length}</summary><div id="shelf"></div></details>`
 libraryList(sourceFilter)
}
function question(a,v){
 const concept=v.source===2
 const target=v.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
 const blank=v.source===0?v.line.slice(0,v.at)+'_____'+v.line.slice(v.at+v.word.length):v.line.replace(new RegExp('\\b'+target+'\\b','gi'),'_____')
 const clue=concept?v.line:v.phrase||blank===v.line?v.zh:blank
 return panel(`<div class="row"><small>${esc(v.label)}</small><em>${a.assisted?'辅助回想':'主动提取'}</em></div>
 <blockquote>${esc(clue)}</blockquote>
 ${!concept&&!v.phrase&&clue!==v.zh?'<p>'+esc(v.zh||'补全原句中缺少的词')+'</p>':''}
 ${a.hints.some(h=>h.kind==='initial')?'<mark>'+esc(v.word[0])+'…</mark>':''}
 ${a.reveal?`<h2>${esc(v.word)}</h2><p>${esc(v.tip||v.note||'对照原句核对用法')}</p>
 ${concept?'':'<p>'+esc(v.line)+'</p>'}
 <sub>${a.forgot?'已记录想不起来，请选忘了':a.assisted?'本次不计独立成功，次日再练':'按揭晓前的口述结果自评'}</sub>
 <div class="row grades">${['忘了','吃力','记得','秒答'].map((t,i)=>B(t+'<sub>'+['Again','Hard','Good','Easy'][i]+'</sub>',`grade('${a.eventId}',${i})`,'',a.forgot&&i?'disabled':'')).join('')}</div>`:
 `<sub>${concept?'说出核心概念，并解释判断依据。':'先说出英文，再核对答案。'}</sub>
 <div class="row">${concept?'':B(icon('sound')+'听原句发音',"hint('audio')")}${B('首字母提示',"hint('initial')")}</div>
 <div class="row pair">${B('想不起来','reveal(true)')}${B('核对答案','reveal(false)','primary')}</div>`}`)
}
function hint(kind){
 if(commit(d=>{d.pending.assisted=true;d.pending.hints.push({kind,at:Date.now()})})){
 if(kind==='audio')replay(db.items[db.pending.id])
 review()
 }
}
function reveal(forgot){if(commit(d=>Object.assign(d.pending,{forgot,reveal:Date.now()})))review()}
function grade(eventId,rating){
 const a=db.pending
 if(!a?.reveal||a.eventId!==eventId||db.events.some(e=>e.eventId===eventId)||!policy.quality[rating]||a.forgot&&rating)return
 const before=db.progress[a.id]||null,retry=before?.retry===day()
 const success=!a.assisted&&!retry&&rating>0
 const quality=success?policy.quality[rating]:1
 const reps=success?(before?.reps||0)+1:0
 const oldEase=before?.ease??2.5
 const ease=retry||a.assisted?oldEase:Math.max(1.3,oldEase+.1-(5-quality)*(.08+(5-quality)*.02))
 const interval=reps<2?1:reps===2?6:Math.round(before.interval*oldEase)
 const after={ease,reps,interval,due:day(interval),retry:success||retry?null:day(),after:plan().events.length+2}
 const event={...a,rating,before,after,success,retry,quality,at:Date.now(),localDay:day(),zone:Intl.DateTimeFormat().resolvedOptions().timeZone}
 if(commit(d=>{d.progress[a.id]=after;d.events.push(event);d.undo=a;d.pending=null})){clip.pause();review();scrollTo(0,0)}
}
function undoGrade(){
 if(!db.undo)return
 if(commit(d=>{
 const a=d.undo,e=d.events.find(v=>v.eventId===a.eventId)
 e.undone=Date.now()
 if(e.before)d.progress[a.id]=e.before;else delete d.progress[a.id]
 d.pending={...a,eventId:uid()};d.undo=null
 }))review()
}
function libraryList(i){
 sourceFilter=i
 put('shelf',group(['全部','播客标注','实景英语','专业概念'],i,'libraryList','chips')+Object.values(db.items).filter(v=>!i||v.source===i-1).map(v=>panel(`<small>${esc(v.label)}</small><h3>${esc(v.word)}</h3>${esc(v.zh||v.note||v.tip)}<p>${esc(v.line)}</p>
 ${v.source===2?'':B('重听原句',`replay(db.items['${v.id}'])`)}${B('移除',`toggleItem(db.items['${v.id}']);review();$('library').open=true`)}`)).join(''))
}
function backup(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}))
 a.download='studio-review.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
