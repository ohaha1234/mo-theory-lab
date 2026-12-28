'use strict'
function restore(k,d){try{return JSON.parse(localStorage.getItem('noir:'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('noir:'+k,JSON.stringify(v));return true}catch{toast('本机存储不可用，请先复制内容');return false}}

const $=id=>document.getElementById(id),put=(id,v)=>$(id).innerHTML=v;
const main=document.querySelector('main'),modal=document.querySelector('dialog'),audio=$('audio'),clip=$('clip')
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths={
 moon:'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 review:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v6l4 2',
 camera:'M2 8q0-2 2-2h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 chat:'M5 4h14q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 2-2M8 9h8M8 13h5',
 next:'M9 5l7 7-7 7',back:'M11 5l-7 7 7 7M4 12h16',arrow:'M5 19 19 5M6 5h13v13',
 close:'M5 5l14 14M5 19 19 5',plus:'M12 4v16M4 12h16',play:'M6 3l14 9-14 9z',pause:'M8 4v16M16 4v16',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',pin:'M12 22Q4 14 4 10a8 8 0 0 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 save:'M6 3h12v18l-6-4-6 4z',down:'M12 3v12M7 10l5 5 5-5M4 16v5h16v-5',
 list:'M4 6h16M4 12h16M4 18h16',loop:'M3 11V8q0-3 3-3h14l-3-3M21 13v3q0 3-3 3H4l3 3',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',check:'M3 12l6 6L21 5'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const B=(label,fn,cls='',attr='')=>`<button class="${cls}" onclick="${esc(fn)}" ${attr}>${label}</button>`
const group=(items,index,fn,cls='seg')=>`<div class="${cls}">${items.map((x,i)=>B(x,fn+'('+i+')',i===index?'on':'','aria-pressed="'+(i===index)+'"')).join('')}</div>`
const panel=t=>'<section>'+t+'</section>', pad=n=>String(n).padStart(2,'0')
let delay,tab=0,domain=-1,section=0,origin='领域'
function toast(t){const el=$('toast');el.textContent=t;el.hidden=false;clearTimeout(delay);delay=setTimeout(()=>el.hidden=true,2900)}
function sheet(name,body){
 modal.innerHTML=`<div class="row"><small>${name}</small>${B(icon('close'),'modal.close()','','aria-label="关闭"')}</div>${body}`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
modal.onclick=e=>{if(e.target===modal&&e.clientY<modal.getBoundingClientRect().top)modal.close()}
modal.onclose=()=>{clip.pause();window.speechSynthesis?.cancel()}
function brand(){
 const title=(restore('alias','Dr. Li')||'Dr. Li')+' Studio'
 document.title=title
 document.querySelector('header').innerHTML=B(esc(title),'renameStudio()','brand')+B('','toggleTheme()','','id="theme"')
 applyTheme(restore('theme','light')==='dark')
}
function applyTheme(dark){
 document.documentElement.dataset.theme=dark?'dark':'light'
 document.querySelector('meta[name="theme-color"]').content=dark?'#0E0E10':'#F4F3EF'
 put('theme',icon(dark?'sun':'moon'))
 $('theme').setAttribute('aria-label',dark?'切换至象牙出版物':'切换至暗夜书房')
}
function toggleTheme(){
 applyTheme(document.documentElement.dataset.theme!=='dark')
 save('theme',document.documentElement.dataset.theme)
}
function renameStudio(){
 sheet('本机称呼','<h2>你的 Studio</h2><input id="alias" maxlength="24" placeholder="Dr. Li" value="'+esc(restore('alias',''))+'"><p>仅保存在此设备，留空恢复默认称呼。</p>'+B('保存',"if(save('alias',$('alias').value.trim())){brand();modal.close()}",'primary full'))
}
function navigate(n,ctx){
 if(n===3&&tab!==3)origin=ctx||contextLabel()
 tab=n;domain=-1;section=0
 document.querySelector('nav').innerHTML=['领域','复习','采集','反馈'].map((x,i)=>B(icon(['grid','review','camera','chat'][i])+x,'navigate('+i+')',i===tab?'active':'')).join('')
 resetView()
 ;[home,review,capture,feedback][tab]()
}
function resetView(){audio.pause();clip.pause();audio.ontimeupdate=null;window.speechSynthesis?.cancel();modal.close();$('toast').hidden=true;scrollTo(0,0)}
function contextLabel(){
 if(domain<0)return ['领域','复习','采集','反馈'][tab]
 return [domains[domain].title,Object.keys(domains[domain].sections)[section],document.querySelector('[data-context]')?.dataset.context].filter(Boolean).join(' · ')
}
function enter(i,j=0){
 resetView();domain=i;section=j
 const d=domains[i]
 main.innerHTML=`<div class="crumb">${B(icon('back')+'领域','navigate(0)')}<b>${d.title}</b></div>${group(Object.keys(d.sections),j,'changeSection')}<div id="desk"></div>`
 Object.values(d.sections)[j]()
}
function changeSection(j){enter(domain,j)}
function cover(d,i){
 const caption=i?'从日常对话到科研现场，听懂一词多义':'从分子成键出发，读懂光谱背后的机制'
 const counts=i?[`${enEpisodes.length} 期播客`,`${lexicon.length} 大实景`,`${lexicon.flat().length} 张词卡`]:[`${cases.length} 篇专栏`,'6 组推演',`${episodes.length} 期播客`]
 return B(`<small>${pad(i+1)}　/　${d.en}</small><h2>${d.title}</h2><sub>${caption}</sub>
 <footer>${counts.join('　·　')}${icon('arrow')}</footer>`,'enter('+i+')','cover c'+i)
}
function home(){
 const q=plan()
 main.innerHTML=B(icon('review')+'<span>今日待复习 <b>'+q.count+'</b> 项　·　已收藏词条 <b>'+Object.keys(db.items).length+'</b> 个</span>'+icon('next'),'navigate(1)','overview')+
 '<h1>学习领域</h1><div class="grid">'+domains.map((d,i)=>d.sections?cover(d,i):'').join('')+'</div><h3>拓展方向</h3>'+panel(domains.map((d,i)=>d.sections?'':B(`<em>${pad(i+1)}</em><span><b>${d.title}</b><sub>${d.desc}</sub></span>${icon(d.action?'plus':'next')}`,d.action?'domains['+i+'].action()':"sheet('规划中',domains["+i+"].title+'<p>'+domains["+i+"].desc+'</p>'+B('提出学习需求','navigate(3,domains["+i+"].title)','primary full'))",'future')).join(''))
}

let photo='',repo=restore('repo',''),tags=['内容纠错','交互建议','新增方向','播放问题']
if(!/^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/.test(repo))repo=''
function chooseSubject(i){
 const index=i===3?5:i
 $('subject').value=domains[index].title
 put('subjects',group(['分子轨道','实景英语','晶体与电化学','新主题'],i,'chooseSubject','chips subjects')+
 (i===2?group(['晶体结构','材料表征','电化学'],0,'chooseDetail','chips spread details'):''))
 if(i===3)$('topic').focus()
}
function chooseDetail(i){
 $('subject').value=domains[i+2].title
 document.querySelectorAll('.details button').forEach((b,j)=>{
  b.classList.toggle('on',i===j)
  b.setAttribute('aria-pressed',i===j)
 })
}
function capture(){
 photo=''
 main.innerHTML=`<h1>采集</h1><div class="grid"><div>${panel(`<label class="photo">${icon('camera')}<b>拍下眼前实景</b><sub>轻触拍照 · 压缩后仅存本机</sub><input hidden type="file" accept="image/*" capture="environment" onchange="compress(this)"></label>
 <label class="album">从相册选择<input hidden type="file" accept="image/*" onchange="compress(this)"></label>
 <div id="thumb"></div><h2>记录想学的内容</h2><input type="hidden" id="subject"><div id="subjects"></div>
 <input id="topic" placeholder="或填写新主题"><textarea id="memo" placeholder="一句话备注，也可以只存文字"></textarea>
 ${B('保存到本机','record(false)','primary full','id="store"')}`)}</div><div id="history"></div></div>`
 chooseSubject(0)
 historyList(false)
}
async function compress(input){
 const f=input.files[0],btn=$('store')
 if(!f)return
 const url=URL.createObjectURL(f),img=new Image()
 btn.disabled=true
 try{
 img.src=url;await img.decode()
 if(!btn.isConnected)return
 const canvas=document.createElement('canvas'),r=Math.min(1,960/Math.max(img.width,img.height))
 canvas.width=Math.max(1,img.width*r);canvas.height=Math.max(1,img.height*r)
 canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height)
 photo=canvas.toDataURL('image/jpeg',.74)
 put('thumb',`<img src="${photo}">`+B('移除照片',"photo='';put('thumb','')"))
 }catch{toast('照片读取失败，请换用 JPG 或 PNG')}finally{btn.disabled=false;URL.revokeObjectURL(url);input.value=''}
}
function feedback(){
 main.innerHTML=`<h1>反馈</h1><div class="grid"><div>${panel(`<small>来源</small><p>${esc(origin)}</p>
 <div class="chips" id="tags">${tags.map(t=>B(t,"this.classList.toggle('on')")).join('')}</div>
 <textarea id="memo" placeholder="哪里不顺手，或下一次想学什么？"></textarea>
 ${B('保存迭代单','record(true)','primary full')}
 <details><summary>配置 GitHub Issue</summary><input id="repo" value="${esc(repo)}" placeholder="https://github.com/用户名/仓库">
 ${B('保存仓库地址','setRepo()')}</details>`)}</div><div id="history"></div></div>`
 historyList(true)
}
function setRepo(){
 const u=$('repo').value.trim().replace(/\/$/,'')
 if(u&&(!/^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/.test(u)||/\/\.{1,2}$/.test(u)))return toast('请填写 GitHub 仓库网址')
 if(save('repo',u)){repo=u;historyList(true);toast('已保存')}
}
const records=f=>restore(f?'notes':'enPhotos',[])
function record(f){
 const body=$('memo').value.trim(),date=new Date().toLocaleString()
 if(!body&&(f||(!photo&&!$('topic').value.trim())))return toast('请先添加内容')
 const item=f?{ctx:origin,date,tags:[...document.querySelectorAll('#tags .on')].map(b=>b.textContent),body}:{date,src:photo,text:($('topic').value.trim()||$('subject').value)+' · '+body}
 if(save(f?'notes':'enPhotos',[item,...records(f)])){f?feedback():capture();toast('已保存到本机')}
}
function historyList(f){
 put('history','<h3>本机历史</h3>'+(records(f).map((v,i)=>panel(`<small>${esc(v.date)}</small>${!f&&v.src?.startsWith('data:image/jpeg;base64,')?'<img src="'+esc(v.src)+'">':''}<p>${esc(f?v.ctx+' · '+v.tags.join(' / ')+'　'+v.body:v.text)}</p>
 <div class="row">${B(f?'分享':'分享给 AI 定制素材',`shareItem(${f},${i})`,'link')}${f?B('复制迭代单',`shareItem(true,${i},true)`):''}
 ${f&&repo?`<a target="_blank" rel="noopener" href="${esc(repo)}/issues/new?body=${encodeURIComponent(ticket(v))}">Issue</a>`:''}
 ${B('删除',`removeItem(${f},${i})`)}</div>`)).join('')||'<p>还没有记录</p>'))
}
function removeItem(f,i){
 if(confirm('删除这条本机记录？')&&save(f?'notes':'enPhotos',records(f).filter((_,j)=>i!==j)))historyList(f)
}
const ticket=v=>['Studio v6.1 迭代单',v.date,'来源｜'+v.ctx,'分类｜'+v.tags.join(' / '),'建议｜'+v.body].join('\n')
async function shareItem(f,i,copy=false){
 const v=records(f)[i],text=f?ticket(v):'学习素材｜'+v.text+'\n请结合'+(v.src?'照片和':'')+'主题制作专业案例、术语辨析与主动回想题。',payload={title:f?'迭代单':'定制学习素材',text}
 try{
 if(!f&&v.src)payload.files=[new File([Uint8Array.from(atob(v.src.split(',')[1]),c=>c.charCodeAt(0))],'scene.jpg',{type:'image/jpeg'})]
 if(!copy&&navigator.share&&(!navigator.canShare||navigator.canShare(payload)))return await navigator.share(payload)
 }catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(text);toast(payload.files?'文案已复制，请另附照片':'已复制')}catch{sheet('请手动复制','<textarea readonly>'+esc(text)+'</textarea>')}
}
db=restore(studyKey,{policy,items:{},progress:{},events:[],pending:null})
brand();navigate(0)
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>toast('离线缓存暂不可用'))
