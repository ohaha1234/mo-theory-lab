'use strict'
function restore(k,d){try{return JSON.parse(localStorage.getItem('noir:'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('noir:'+k,JSON.stringify(v));return true}catch{toast('本机存储不可用，请先复制内容');return false}}

const $=id=>document.getElementById(id),put=(id,v)=>$(id).innerHTML=v;
const main=document.querySelector('main'),modal=document.querySelector('dialog'),audio=$('audio'),clip=$('clip')
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths={
 atom:'M12 10.5a1.5 1.5 0 1 0 .01 0M21 6C25 12 6 23 3 18S18 1 21 6ZM3 6C-1 12 18 23 21 18S6 1 3 6ZM12 1C18 1 18 23 12 23S6 1 12 1Z',
 bands:'M2 8 12 3l10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
 speak:'M8 16l-4 4 .5-5A8 8 0 0 1 2 10C2 0 22 0 22 10c0 5-6 9-14 6ZM8 13l3-7h2l3 7m-7-2h6',
 crystal:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
 bolt:'M14 2 4 14h7l-1 8 10-12h-7z',
 studio:'M3 16 9 4M7 20l8-16M13 20l8-16M19 20l3-6',
 moon:'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 grid:'M5 3h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2V5Q3 3 5 3Zm11 0h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2V5q0-2 2-2ZM5 14h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2v-3q0-2 2-2Zm11 0h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2v-3q0-2 2-2Z',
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
function toast(t){
 const el=$('toast')
 const parent=modal.open?modal:$('now').open?$('now'):document.body
 if(parent!==document.body){
  const notice=parent.querySelector('.notice')||document.createElement('div')
  notice.className='notice';notice.setAttribute('role','status');notice.textContent=t
  parent.append(notice);clearTimeout(notice.timer);notice.timer=setTimeout(()=>notice.remove(),2900)
  return
 }
 el.textContent=t;el.hidden=false;clearTimeout(delay);delay=setTimeout(()=>el.hidden=true,2900)
}
function sheet(name,body){
 modal.innerHTML=`<div class="row"><small>${name}</small>${B(icon('close'),'modal.close()','','aria-label="关闭"')}</div>${body}`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
modal.onclick=e=>{if(e.target===modal&&e.clientY<modal.getBoundingClientRect().top)modal.close()}
modal.onclose=()=>{clip.pause();stopSpeech()}
function brand(){
 const title=(restore('alias','Dr. Li')||'Dr. Li')+' Studio'
 document.title=title
 document.querySelector('header').innerHTML=B('<span>'+icon('studio')+'</span>'+esc(title),'renameStudio()','brand')+B('','toggleTheme()','','id="theme"')
 applyTheme(restore('theme','light')==='dark')
}
function applyTheme(dark){
 document.documentElement.dataset.theme=dark?'dark':'light'
 document.querySelector('meta[name="theme-color"]').content=dark?'#000000':'#F5F5F7'
 put('theme',icon(dark?'sun':'moon'))
 $('theme').setAttribute('aria-label',dark?'切换至浅色模式':'切换至深色模式')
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
function resetView(){clip.pause();stopSpeech();modal.close();$('toast').hidden=true;scrollTo(0,0)}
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
function motif(i){
 const stroke=['<ellipse cx="82" cy="44" rx="67" ry="24" transform="rotate(ANGLE 82 44)"/>',
 '<path d="M-5 80 Q55 80 86 38 T180 0" transform="translate(0 N)"/>',
 '<path d="M0 52 Q25 52 40 40 T80 52 T120 40 T170 52" transform="translate(0 N)"/>'][i]
 return '<svg class="motif" aria-hidden="true" viewBox="0 0 160 96" stroke="currentColor" fill="none" stroke-width="1.2">'+Array.from({length:12},(_,j)=>stroke.replace('ANGLE',j*6-50).replace('N',j*4-20)).join('')+'</svg>'
}
function cover(d,i){
 return B(`<span class="badge">${icon(['atom','bands','speak'][i])}</span>${motif(i)}
 <span class="subject"><small>${d.en}</small><h2>${d.title}</h2><sub>${d.desc}</sub></span>
 <footer>${d.meta}${icon('next')}</footer>`,'enter('+i+')','cover c'+i)
}
function home(){
 const q=plan()
 const overview=B(icon('review')+'<span>今日待复习 <b>'+q.count+'</b> 项<span class="divider"></span>已收藏 <b>'+Object.keys(db.items).length+'</b> 个词条</span>'+icon('next'),'navigate(1)','overview')
 const future=domains.map((d,i)=>d.sections?'':B(`<i>${icon(['crystal','bolt','plus'][i-3])}</i><span><b>${d.title}</b><sub>${d.desc}</sub></span>${icon('next')}`,d.action?'domains['+i+'].action()':"sheet('规划中',domains["+i+"].title+'<p>'+domains["+i+"].desc+'</p>'+B('提出学习需求','navigate(3,domains["+i+"].title)','primary full'))",'future')).join('')
 main.innerHTML='<div class="homeTitle"><h1>学习领域</h1>'+overview+'</div><div class="grid covers">'+domains.map((d,i)=>d.sections?cover(d,i):'').join('')+'</div><h3>拓展方向</h3>'+panel(future)
}
let photo='',repo=restore('repo',''),tags=['内容纠错','交互建议','新增方向','播放问题']
if(!/^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/.test(repo))repo=''
function chooseSubject(i){
 $('subject').value=domains[i].title
 put('subjects',group(['分子轨道','半导体','实景英语','晶体结构','电化学','新主题'],i,'chooseSubject','chips subjects'))
 if(i===5)$('topic').focus()
}
function requestTopic(i){
 navigate(2);chooseSubject(i)
 $('topic').value=i===1?'半导体氧化物材料分析':'补充新场景'
 $('memo').placeholder=i===1?'材料与制备条件、pH、参比、频率、斜率、吸收边及拉曼峰':'写下地点和想查的物件，或附一张照片'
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
const cloudConfig=()=>restore('feedbackCloud',null)||window.STUDIO_CONFIG||{}
const sending=new Set()
function feedback(){
 const {supabaseUrl='',supabaseAnonKey=''}=cloudConfig()
 main.innerHTML=`<h1>反馈</h1><div class="grid feedback"><div>${panel(`<small>反馈来源</small><h3>${esc(origin)}</h3>
 <div class="chips" id="tags">${tags.map(t=>B(t,"this.classList.toggle('on');this.setAttribute('aria-pressed',this.classList.contains('on'))",'','aria-pressed="false"')).join('')}</div>
 <textarea id="memo" aria-label="反馈内容" placeholder="哪里不顺手，或下一次想学什么？"></textarea>
 <sub>${supabaseUrl&&supabaseAnonKey?'提交后将同步至云端，请勿填写个人隐私。':'当前仅保存在本机，可随时配置云端补传。'}</sub>
 ${B('提交反馈','record(true)','primary full')}
 <details id="cloud"><summary>云端直连设置</summary>
 <label>Supabase 项目网址<input type="url" id="cloudUrl" value="${esc(supabaseUrl)}" placeholder="https://项目编号.supabase.co" autocomplete="off"></label>
 <label>公开匿名密钥<input type="password" id="cloudKey" value="${esc(supabaseAnonKey)}" autocomplete="off" placeholder="anon key"></label>
 <sub>只使用公开 anon 密钥。两项留空并保存可恢复站点设置。</sub>
 <div class="row">${B('测试连接','configureCloud(true)','link')}${B('保存设置','configureCloud(false)','link')}</div></details>
 <details><summary>配置 GitHub Issue</summary><input id="repo" value="${esc(repo)}" placeholder="https://github.com/用户名/仓库">
 ${B('保存仓库地址','setRepo()','link')}</details>`)}</div><div id="history"></div></div>`
 historyList(true)
}
function validateCloud({supabaseUrl,supabaseAnonKey}){
 const u=new URL(supabaseUrl)
 if(u.protocol!=='https:'||u.username||u.password||u.pathname!=='/'||u.search||u.hash||!supabaseAnonKey||supabaseAnonKey.startsWith('sb_secret_'))throw Error()
 if(supabaseAnonKey.startsWith('eyJ')){
  const payload=supabaseAnonKey.split('.')[1].replaceAll('-','+').replaceAll('_','/')
  if(JSON.parse(atob(payload)).role!=='anon')throw Error()
 }
 return {supabaseUrl:u.origin,supabaseAnonKey}
}
async function postFeedback(config,payload){
 const {supabaseUrl,supabaseAnonKey:key}=validateCloud(config)
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000)
 try{
  const res=await fetch(supabaseUrl+'/rest/v1/dr_li_feedback',{
   method:'POST',redirect:'error',signal:controller.signal,
   headers:{apikey:key,Authorization:'Bearer '+key,Prefer:'return=minimal','Content-Type':'application/json'},
   body:JSON.stringify(payload)
  })
  if(!res.ok)throw Error()
 }finally{clearTimeout(timer)}
}
async function configureCloud(test){
 const supabaseUrl=$('cloudUrl').value.trim(),supabaseAnonKey=$('cloudKey').value.trim()
 let config=null
 if(test||supabaseUrl||supabaseAnonKey){
  try{config=validateCloud({supabaseUrl,supabaseAnonKey})}
  catch{return toast('请填写 HTTPS 项目网址和公开 anon 密钥')}
 }
 if(test){
  // An empty insert tests the REST endpoint without creating a feedback record.
  try{await postFeedback(config,[]);toast('连接成功，未写入反馈')}
  catch{toast('连接失败，请检查网络、配置及建表脚本')}
 }else if(save('feedbackCloud',config)){
  feedback();toast(config?'已保存到本机':'已恢复站点设置')
 }
}
async function syncFeedback(id){
 const v=records(true).find(r=>r.id===id),config=cloudConfig()
 if(!v||v.synced||sending.has(id))return
 if(!config.supabaseUrl||!config.supabaseAnonKey){
  $('cloud').open=true
  return toast('已保存在本机，请先设置云端直连')
 }
 if(!navigator.onLine)return toast('已保存，联网后可补传云端')
 sending.add(id);historyList(true)
 try{
  await postFeedback(config,{app_version:v.version,origin:v.ctx,tags:v.tags,body:v.body,device:v.device})
  const notes=records(true),item=notes.find(r=>r.id===id)
  if(item){
   item.synced=true
   if(save('notes',notes)&&tab===3)toast('反馈已同步云端')
  }
 }catch{if(tab===3)toast('已保存到本机，云端暂不可用')}
 finally{sending.delete(id);if(tab===3)historyList(true)}
}
function retryFeedback(i){
 const notes=records(true),item=notes[i]
 if(!item.id){
  Object.assign(item,{id:uid(),version:'历史版本',device:'未知'})
  if(!save('notes',notes))return
 }
 syncFeedback(item.id)
}
function syncStatus(v,i){
 const busy=sending.has(v.id)
 return '<div class="row status">'+(v.synced?'<span>'+icon('check')+'已同步云端</span>':busy?'同步中…':'待同步'+B('补传云端','retryFeedback('+i+')','link'))+'</div>'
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
 const item=f?{id:uid(),version:'8.0',device:matchMedia('(pointer:coarse)').matches?'触屏设备':'桌面设备',synced:false,ctx:origin,date,tags:[...document.querySelectorAll('#tags .on')].map(b=>b.textContent),body}:{date,src:photo,text:($('topic').value.trim()||$('subject').value)+' · '+body}
 if(save(f?'notes':'enPhotos',[item,...records(f)])){if(f){
  $('memo').value=''
  document.querySelectorAll('#tags .on').forEach(b=>b.click())
  historyList(true)
  if(cloudConfig().supabaseUrl)return syncFeedback(item.id)
 }else capture()
 toast('已保存到本机')}
}
function historyList(f){
 put('history','<h3>本机历史</h3>'+(records(f).map((v,i)=>panel(`<small>${esc(v.date)}</small>${!f&&v.src?.startsWith('data:image/jpeg;base64,')?'<img src="'+esc(v.src)+'">':''}<p>${esc(f?v.ctx+' · '+v.tags.join(' / ')+'　'+v.body:v.text)}</p>
 ${f?syncStatus(v,i):''}
 <div class="row">${B(f?'分享':'分享给 AI 定制素材',`shareItem(${f},${i})`,'link')}${f?B('复制迭代单',`shareItem(true,${i},true)`):''}
 ${f&&repo?`<a target="_blank" rel="noopener" href="${esc(repo)}/issues/new?body=${encodeURIComponent(ticket(v))}">Issue</a>`:''}
 ${B('删除',`removeItem(${f},${i})`)}</div>`)).join('')||'<p>还没有记录</p>'))
}
function removeItem(f,i){
 if(confirm('删除这条本机记录？')&&save(f?'notes':'enPhotos',records(f).filter((_,j)=>i!==j)))historyList(f)
}
const ticket=v=>['Studio '+(v.version||'历史版本')+' 迭代单',v.date,'来源｜'+v.ctx,'分类｜'+v.tags.join(' / '),'建议｜'+v.body].join('\n')
async function shareItem(f,i,copy=false){
 const v=records(f)[i],text=f?ticket(v):'学习素材｜'+v.text+'\n请结合'+(v.src?'照片和':'')+(v.text.startsWith('半导体氧化物材料分析')?'参数分析能带、缺陷及测量局限。':'主题制作专业案例、术语辨析与主动回想题。'),payload={title:f?'迭代单':'定制学习素材',text}
 try{
 if(!f&&v.src)payload.files=[new File([Uint8Array.from(atob(v.src.split(',')[1]),c=>c.charCodeAt(0))],'scene.jpg',{type:'image/jpeg'})]
 if(!copy&&navigator.share&&(!navigator.canShare||navigator.canShare(payload)))return await navigator.share(payload)
 }catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(text);toast(payload.files?'文案已复制，请另附照片':'已复制')}catch{sheet('请手动复制','<textarea readonly>'+esc(text)+'</textarea>')}
}
db=restore(studyKey,{policy,items:{},progress:{},events:[],pending:null})
brand();navigate(0)
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>toast('离线缓存暂不可用'))
