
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
function podcast(en,i=0){
 english=en;ep=i;current=0;tokens=[];loop=false
 const e=episode(),title=en?e.title:cases[i][0],step=en?10:15
 put('desk',`<div class="listen"><div class="player" data-context="${esc(title)}">${panel(`<div class="row"><small>${en?'EN':'CN'}-0${i+1}　/　${en?'ENGLISH':'中文双人播客'}</small>${B(icon('list')+'剧集','episodeList()')}</div>
 <h2 class="serif">${title}</h2>
 <input type="range" aria-label="播放进度" id="seek" step=".01" min="0" max="${e.duration}" value="0" oninput="jump(+this.value)">
 <div class="row time"><em id="elapsed">0:00</em><em>${clock(e.duration)}</em></div>
 <div class="row transport">${B(speed.toFixed(2).replace(/0$/,'')+'×','cycle(this)')}
 ${B('−'+step+'s','jump(audio.currentTime-'+step+')')}
 ${B(icon('play'),'togglePlay()','round','id="toggle" aria-label="播放或暂停"')}
 ${B('+'+step+'s','jump(audio.currentTime+'+step+')')}
 ${B(icon('loop')+'单句循环','loop=!loop;this.classList.toggle("on",loop);if(loop)playLine(current)','','aria-label="单句循环" title="单句循环"')}</div>
 ${en?`<div class="row info"><span>点词查义 · 点时间重听</span>${B(translated?'隐藏中文译文':'显示中文译文','translateLines(this)','link')}</div>`:''}`)}</div>
 <div><h3>逐句原文 <em>${pad(e.lines.length)}</em></h3><div id="lines" class="${translated?'cn':''}">${e.lines.map((l,j)=>`<article id="l${j}" class="${j?'':'live'}">${B(icon('play')+clock(e.times[j]),'playLine('+j+')','stamp')}<div><small>${en?['SAM','DAN'][j%2]:['老陈','小周'][j%2]}</small><div class="sentence">${en?transcript(l,j):B(l,'playLine('+j+')')}</div>${en?'<p>'+e.zh[j]+'</p>':''}</div></article>`).join('')}</div></div></div>`)
 audio.src=e.url;audio.playbackRate=speed
 audio.onplay=()=>put('toggle',icon('pause'))
 audio.onpause=()=>{if($('toggle'))put('toggle',icon('play'))}
 audio.ontimeupdate=()=>syncLine(audio.currentTime)
 audio.onended=()=>{if(loop&&$('lines'))playLine(current)}
}
function episodeList(){sheet('剧集列表',(english?enEpisodes:episodes).map((e,i)=>B(pad(i+1)+'　'+(english?e.title:cases[i][0]),`modal.close();podcast(english,${i})`,'future')).join(''))}
function translateLines(b){translated=$('lines').classList.toggle('cn');b.textContent=translated?'隐藏中文译文':'显示中文译文'}
function cycle(b){speed=speed===1?1.25:speed===1.25?.75:1;audio.playbackRate=speed;b.textContent=(speed===1?'1.0':speed)+'×'}
function safePlay(a){a.play().catch(e=>{if(e.name!=='AbortError')toast('音频暂不可用')})}
function togglePlay(){clip.pause();audio.paused?safePlay(audio):audio.pause()}
function jump(t){audio.currentTime=Math.min(episode().duration,Math.max(0,t));syncLine(audio.currentTime,true)}
function playLine(j){clip.pause();jump(episode().times[j]);safePlay(audio)}
function syncLine(t,manual=false){
 const e=episode()
 if(!manual&&loop&&t>=(e.times[current+1]??e.duration)){audio.currentTime=e.times[current];return}
 $('seek').value=t;put('elapsed',clock(t))
 let j=e.times.filter(x=>x<=t+.001).length-1
 if(j<0||current===j)return
 $('l'+current).classList.remove('live');current=j
 const el=$('l'+j);el.classList.add('live')
 if(!manual&&!modal.open&&!audio.paused)el.scrollIntoView({block:'center',behavior:'smooth'})
}
function speak(t,r=1){
 audio.pause();clip.pause()
 if(!window.speechSynthesis)return toast('本机未启用朗读')
 speechSynthesis.cancel()
 const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=r;speechSynthesis.speak(u)
}
function replay(v){
 if(v.source!==0)return speak(v.line)
 audio.pause();const e=enEpisodes[v.ep]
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
let scene=0,filterIndex=0,masked=false
const puzzles=[
 ['“Let’s table this.” 现在聊吗？','美国主席准备散会，英国同事刚翻开第一页。问一句 When should we discuss it?'],
 ['“Take it offline.” 要断网吗？','保住 Wi-Fi，放走另外十位参会者。'],
 ['“Where do they produce the produce?”','前一个重读后半，后一个重读前半。蔬果没变，词性换了。'],
 ['“Buying bananas is bananas.”','前者称重，后者评价你的购物决策。'],
 ['“Want room?” 要订房吗？','咖啡师只是想给牛奶留个位置。'],
 ['“Can I work in?” 要入职吗？','对方想趁你组间休息，借用器械。']]
function scenes(){
 const p=puzzles[Math.floor(Date.UTC(...[new Date().getFullYear(),new Date().getMonth(),new Date().getDate()])/86400000)%6]
 put('desk',`<div data-context="${sceneNames[scene]}">${group(sceneNames,scene,'selectScene','chips places')}</div>
 <details class="quiz"><summary><small>每日 15 秒 · 老外真意避坑</small><strong>${p[0]}${icon('next')}</strong></summary><p>${p[1]}</p></details>
 <details class="options" ${document.querySelector('.options')?.open?'open':''}><summary>筛选与定位</summary>
 <div class="row locate">${B(icon('pin')+'识别我在哪','locate(false)')}<small>仅本机</small>${B(restore('enPlaces',{})[scene]?'解除绑定':'绑定此地','locate(true)')}</div>
 <div class="row filters">${group(['全部','熟词僻义','地道表达'],filterIndex,'filterScene','chips')}${B('遮盖英文','masked=!masked;scenes()',masked?'on':'','aria-pressed="'+masked+'"')}</div></details><div class="grid" id="cards"></div>`)
 const bar=document.querySelector('.places'),active=bar.querySelector('.on')
 bar.scrollLeft=active.offsetLeft-(bar.clientWidth-active.offsetWidth)/2
 sceneCards()
}
function selectScene(i){scene=i;filterIndex=0;scenes()}
function filterScene(i){filterIndex=i;scenes()}
function sceneCards(){
 put('cards',lexicon[scene].map((v,i)=>{
 if(filterIndex===1&&v.type!=='熟词僻义'||filterIndex===2&&!v.phrase)return ''
 const ref='lexicon[scene]['+i+']'
 return panel(`<small>${pad(i+1)}　/　${v.type}</small>
 <div class="row"><h2 class="serif">${masked?B('回想后揭晓','this.closest("section").classList.add("show")','reveal'):''}<span class="answer">${v.word}</span></h2><em class="answer">/${v.ipa}/</em></div>
 <b>${v.zh}</b><div class="answer"><div class="example">${v.line}</div><sub>${v.tip}</sub></div>
 <div class="row actions">${B(icon('sound')+'正常朗读','speak('+ref+'.word)')}${B('0.75× 慢速','speak('+ref+'.word,.75)')}${B(db.items[v.id]?'已加入 · 移除':'＋ 加入复习曲线','toggleItem('+ref+');sceneCards()','link')}</div>`)
 }).join(''))
 $('cards').classList.toggle('masked',masked)
}
function locate(bind){
 const places=restore('enPlaces',{}),index=scene
 if(bind&&places[index]){delete places[index];save('enPlaces',places);return scenes()}
 const fail=()=>toast('暂时无法定位，请手动选择场景')
 if(!navigator.geolocation)return fail()
 navigator.geolocation.getCurrentPosition(({coords:{latitude:a,longitude:b}})=>{
 if(!$('cards')||index!==scene)return
 if(bind){places[index]=[a,b];if(save('enPlaces',places))scenes();return}
 let best=350,found=-1
 sceneNames.forEach((_,i)=>{
 if(!places[i])return
 const [x,y]=places[i],d=111195*Math.hypot(x-a,(y-b)*Math.cos(a*Math.PI/180))
 if(d<best){found=i;best=d}
 })
 found<0?toast('附近未绑定场景，请手动选择'):selectScene(found)
 },fail,{timeout:9000})
}
