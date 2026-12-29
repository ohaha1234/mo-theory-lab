
let english=true,ep=0,current=0,loop=false,translated=false,speed=1,tokens=[],picked
const episode=()=> (english?enEpisodes:episodes)[ep]
const clock=s=>Math.floor(s/60)+':'+pad(Math.floor(s%60))
const dictionary=lexicon.flat().concat([
 ['pull a vacuum and backfill with argon','pʊl ə ˈvækjuəm ænd ˈbækfɪl wɪð ˈɑrɡɑn','抽真空再回填氩气','记录气氛时，两个动词交代先后。'],
 ['deconvolution','ˌdiːkɑnvəˈluːʃən','解卷积','分峰拟合与求逆卷积要区分。'],
 ['take a rain check','teɪk ə reɪn tʃek','改天再约','不是拒绝这个人，只是拒绝今晚。'],
 ["let's table this","lets ˈteɪbəl ðɪs","先搁置","美国主席打算暂停，英国同事听成提交讨论。"],
 ['over the counter','ˌoʊvər ðə ˈkaʊntər','无需处方，也可指隔着柜台','药房术语被拿来描述递咖啡。'],
 ['longitudinal study','ˌlɑndʒəˈtuːdɪnəl ˈstʌdi','纵向研究','追踪同一批对象随时间的变化。这里追踪的是松饼。'],
 ['technical replicates','ˈteknɪkəl ˈreplɪkəts','技术重复','同一样本重复测量，同一教授反复认识。'],
 ['sedimentary record','ˌsedəˈmentəri ˈrekərd','沉积记录','用地质学术语描述冰箱里逐年累积的香蕉。'],
 ['classified information','ˈklæsɪfaɪd ˌɪnfərˈmeɪʃən','机密信息','这里的保密理由是不好意思算浪费了多少钱。'],
 ['control group','kənˈtroʊl ɡruːp','对照组','把买松饼当试验，先问没有优惠你还买吗。'],
 ['reproducible','ˌriːprəˈduːsəbəl','可复现的','唯一稳定复现的结果，是会议每次都延期。'],
 ['referee','ˌrefəˈriː','审稿人','学术论文语境，哨子可以收起来。'],
 ['scan rate','skæn reɪt','扫描速率','谈回滞时，扫得多快也是变量。'],
 ['fare rules','fer ruːlz','票价规则','中停时间如何界定，最终看票规。'],
 ['in triplicate','ɪn ˈtrɪplɪkət','一式三份','这里指每个条件做三份重复。']
].map(([word,ipa,zh,tip])=>({word,ipa,zh,tip}))).sort((a,b)=>b.word.length-a.word.length)
function transcript(line,j){
 let out='',last=0,until=0,id
 for(const m of line.matchAll(/[A-Za-z]+(?:['-][A-Za-z]+)*/g)){
 const at=m.index,w=m[0]
 if(at>=until){
 let item=dictionary.find(d=>line.slice(at,at+d.word.length).toLowerCase()===d.word.toLowerCase()&&!/[a-z]/i.test(line[at+d.word.length]||''))
 if(ep===0&&w.toLowerCase()==='bananas'&&(j!==4||at<10))item={...item,zh:'香蕉（复数）'}
 if(ep===0&&line.slice(0,at).endsWith('they ')&&w==='produce')item={...item,ipa:'prəˈduːs',zh:'生产，种植'}
 if(ep===0&&j===11&&w==='rain')item={...item,zh:'缺货时保留优惠的凭证'}
 if(ep===1&&w==='table')item={...item,zh:'正式提出想法供讨论'}
 if(ep===3&&j===4&&w==='room')item={...item,zh:'留空间加奶（也可指房间）'}
 if(ep===0&&j===2&&w==='produce'&&line.slice(0,at).endsWith('they '))item.tip='动词重读后半。下一处同样的拼法，变成了重读前半的蔬果。'
 const word=item?.word||w
 until=at+word.length
 id=tokens.push({...item,phrase:false,word,at,line,j,ep,source:0,label:'EN-0'+(ep+1)+' · '+pad(j+1),id:`p${ep}-${j}-${at}`,marked:!!item})-1
 }
 out+=esc(line.slice(last,at))+B(w,'wordSheet('+id+')','token'+(tokens[id].marked?' idiom':'')+(db.items[tokens[id].id]?' saved':''),'data-token="'+id+'"')
 last=at+w.length
 }
 return out+esc(line.slice(last))
}
function safePlay(a){a.play().catch(e=>{if(e.name!=='AbortError')toast('音频暂不可用')})}
const audioEl=document.getElementById('vocab')
let speechTimer,utterance
function stopSpeech(){
 clearTimeout(speechTimer)
 audioEl.pause()
 utterance=null
 if(window.speechSynthesis?.speaking||window.speechSynthesis?.pending)speechSynthesis.cancel()
}
function speak(text,rate=1){
 const synth=window.speechSynthesis,wasSpeaking=synth?.speaking
 audio.pause();clip.pause();stopSpeech()
 if(Object.hasOwn(vocabAudio,text)){
  audioEl.src=vocabAudio[text]
  audioEl.defaultPlaybackRate=audioEl.playbackRate=rate
  // Start in the click handler so Safari keeps the user gesture.
  audioEl.play().catch(e=>{if(e.name!=='AbortError')toast('朗读音频未就绪，请联网后再试')})
  return
 }
 const fail=()=>toast('暂时无法朗读，请检查设备的英语语音设置')
 if(!synth||!window.SpeechSynthesisUtterance)return fail()
 const play=()=>{
  try{
   const u=utterance=new SpeechSynthesisUtterance(text)
   u.lang='en-US';u.rate=rate
   const voices=synth.getVoices().filter(v=>/^en[-_]US$/i.test(v.lang))
   if(voices.length)u.voice=voices.find(v=>v.localService)||voices[0]
   u.onerror=e=>{if(utterance===u&&!['interrupted','canceled'].includes(e.error))fail()}
   synth.speak(u)
  }catch{fail()}
 }
 if(wasSpeaking)speechTimer=setTimeout(play,60)
 else play()
}
function replay(v){
 if(v.source!==0)return speak(v.line)
 stopSpeech();audio.pause();const e=enEpisodes[v.ep]
 clip.src=e.url;clip.currentTime=e.times[v.j]
 clip.ontimeupdate=()=>{if(clip.currentTime>=(e.times[v.j+1]??e.duration)-.05)clip.pause()}
 safePlay(clip)
}
function wordSheet(i){
 audio.pause();picked=db.items[tokens[i].id]||tokens[i]
 const v=picked
 sheet('语境词卡　/　'+v.label,`<h1 class="serif">${v.word}</h1><em>${v.ipa?'/'+v.ipa+'/':''}</em><h3>${v.zh||'原句回想'}</h3>
 ${v.tip?'<p>'+v.tip+'</p>':''}<blockquote>${esc(v.line.slice(0,v.at))}<mark>${esc(v.line.slice(v.at,v.at+v.word.length))}</mark>${esc(v.line.slice(v.at+v.word.length))}</blockquote>
 ${!v.zh?'<input id="note" placeholder="补一句个人备注" value="'+esc(v.note)+'">':''}
 <div class="row">${B(icon('sound')+'朗读单词','speak(picked.word)')}${B(icon('play')+'重听原句','replay(picked)')}</div>
 ${B(icon('save')+(db.items[v.id]?'已在复习库 · 移除':'加入复习曲线'),`markToken(${i})`,'primary full')}`)
}
function markToken(i){
 const v={...picked,note:$('note')?.value||''}
 if(!toggleItem(v))return
 document.querySelectorAll('[data-token="'+i+'"]').forEach(el=>el.classList.toggle('saved',!!db.items[v.id]))
 modal.close()
}
let scene=0,objectIndex=0
function scenes(i=0){
 scene=i
 const a=atlas[i]
 put('desk',group(atlas.map(a=>a.name),i,'scenes','chips places')+
 `<div class="atlas" data-context="${a.name}"><div class="drawing" id="${a.id}">${diagram(a.id,a.name)}
 ${a.items.map(({word,xy:[x,y]},j)=>B(j+1,'pickObject('+j+')','spot',`aria-label="${word}" style="left:${x}%;top:${y}%"`)).join('')}</div>
 <div id="word"></div></div><div class="chips objects">${a.items.map((v,j)=>B('<span>'+(j+1)+'</span>'+v.zh.split('；')[0],'pickObject('+j+',true)')).join('')}</div>`+
 B('没有你眼前的场景？点击补充新场景 →','requestTopic(2)','full'))
 const active=document.querySelector('.places .on')
 active.parentElement.scrollLeft=Math.max(0,active.offsetLeft+active.offsetWidth-active.parentElement.clientWidth+50)
 pickObject(0);scrollTo(0,0)
}
const selectedWord=()=>atlas[scene].items[objectIndex]
function pickObject(j,returnToCard=false){
 objectIndex=j
 const v=selectedWord()
 const related=({road_out:{8:['landmark','ˈlændmɑrk','地标'],9:['curb','kɝb','路缘']},apparel:{7:['fabric','ˈfæbrɪk','面料']}})[atlas[scene].id]?.[j]
 document.querySelectorAll('.spot,.objects button').forEach((b,i)=>{
 const on=i%10===j
 b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)
 })
 put('word',`<small>词条　${pad(j+1)} / 10</small><h1>${v.word}</h1><em>/${v.ipa}/</em>　${v.zh}
 ${related?B(related[0]+' /'+related[1]+'/ · '+related[2]+icon('sound'),`speak('${related[0]}')`,'phrase also'):''}
 ${[v.line,v.extra].filter(Boolean).map(t=>B(t+icon('sound'),`speak(${JSON.stringify(t)})`,'phrase')).join('')}
 <div class="row">${B(icon('sound')+'朗读','speak(selectedWord().word)')}${B('0.75× 慢速','speak(selectedWord().word,.75)')}${B(db.items[v.id]?'移出复习':'+ 加入复习','toggleItem(selectedWord());pickObject(objectIndex)','primary')}</div>`)
 if(returnToCard)$('word').scrollIntoView({block:'center'})
}
