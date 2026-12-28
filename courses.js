let lessonIndex=0
const lesson=()=> (domain?bandCourse:moCourse)[lessonIndex]
function course(i=0){
 lessonIndex=i
 const [title,concept,plain,example,terms]=lesson()
 const prose=t=>t.split('\n').map(s=>'<p>'+s+'</p>').join('')
 const step=(n,t,body)=>panel('<b><em>0'+n+'</em>'+t+'</b>'+body)
 put('desk',group([1,2,3,4,5].map(n=>'第'+n+'课'),i,'course','chips spread lessons')+
 `<article data-context="${title}"><h2>${title}</h2><div class="steps">`+
 step(1,'专业概念',prose(concept))+step(2,'通俗解释',prose(plain))+
 step(3,'示意图 / 互动演示','<div id="demo"></div>')+
 step(4,'实验与表征案例',prose(example)+references(i)+(domain&&i===4?B('记录我制备的材料参数 → 采集发给 AI 定制分析','requestTopic(1)','primary full'):'')).replace('</section>','<div id="terms"></div></section>')+'</div></article>')
 renderTerms()
 if(domain)bandLab(i,true)
 else moDemo()
 scrollTo(0,0)
}
function references(i){
 const refs=domain?({3:[['Mott-Schottky 方程','https://www.biologic.net/documents/eis-iv-characterizations-mott-schottky-electrochemistry-photovoltaic-application-note-24/']],4:[['氧化物光电极综述','https://doi.org/10.1007/s12598-022-01968-5']]})[i]:
 i===4&&[['锐钛矿','https://doi.org/10.1007/s12598-019-01211-8'],['石墨烯','https://doi.org/10.5402/2012/234216']]
 return refs?'<sub>参考文献　'+refs.map(([name,url])=>`<a href="${url}" target="_blank" rel="noopener">${name}</a>`).join('　')+'</sub>':''
}
function renderTerms(){
 const terms=lesson()[4]
 put('terms','<small>术语速查</small><div class="chips">'+terms.map((w,j)=>B(w,'definition('+j+')','term')).join('')+'</div>'+saveTerm(0))
}
function saveTerm(j){
 const w=lesson()[4][j]
 return B((db.items['c'+w]?'移出复习':'＋ 加入复习')+' · '+w,'collect('+j+')','link')
}
function definition(j){
 const w=lesson()[4][j]
 sheet('术语速查','<h2>'+w+'</h2><p>'+glossary[w]+'</p>'+(formulas[w]?well(formulas[w]):'')+saveTerm(j))
}
function collect(j){
 const [title,,,,terms,q]=lesson(),word=terms[j]
 toggleItem({id:'c'+word,source:2,label:title,word,line:j?'解释「'+word+'」的含义与适用条件。':q,tip:glossary[word]})
 modal.close();renderTerms()
}
function moDemo(k=0){
 const i=lessonIndex
 const options=[['同相','反相'],['N₂','O₂'],['弱混杂','强混杂'],['短共轭','长共轭'],['锐钛矿','石墨烯']][i]
 let body='',caption=''
 const bar=(x,y,t,c='var(--teal)')=>line(x-30,y,x+30,y,c,2)+txt(x,y-8,t)
 if(i===0){
 body=[110,210].map((x,j)=>`<ellipse cx="${x}" cy="64" rx="66" ry="48" fill="var(--${j&&k?'gold':'teal'})" opacity=".3"/>`+txt(x,68,j&&k?'−':'+')).join('')+(k?line(160,6,160,122,'var(--gold)',2,'4 3'):'')
 caption=k?'1s − 1s　核间出现节面，形成 σ*。':'1s + 1s　核间密度增加，形成 σ。'
 }else if(i===1){
 body=bar(100,35,k?'↑':'空')+bar(220,35,k?'↑':'空')+txt(25,38,'π*')+bar(100,106,'↑↓')+bar(220,106,'↑↓')+txt(25,110,'π')
 caption='只看 π 轨道　·　未配对电子 '+(2*k)+' 个'
 }else if(i===2){
 body=bar(80,k?28:88,'σ2p','var(--gold)')+bar(170,58,'π2p')+bar(250,58,'π2p')+bar(80,k?128:116,'σ2s','var(--gold)')
 caption=k?'B₂ / C₂ / N₂　σ2p 上移，先填 π2p。':'O₂ / F₂　σ2p 较低，先填 σ2p。'
 }else if(i===3){
 body=bar(160,116-k*22,'HOMO')+bar(160,24+k*22,'LUMO','var(--gold)')+line(212,24+k*22,212,116-k*22)+txt(246,74,k?'较小':'较大')
 caption=k?'离域范围扩大，吸收边常向长波移动。':'短共轭模型中前沿能级间隔较大。'
 }else{
 put('demo',group(options,k,'moDemo','chips')+'<div id="spectrumPlot"></div>'+range('widthPeak','半高宽 / cm⁻¹',6,50,2,16,'raman')+B('联动推演 · 多维表征 →','enter(0,1);experiment(2);matrix(4)','link'))
 return raman()
 }
 put('demo',group(options,k,'moDemo','chips')+chart(body,138)+'<sub>'+caption+'</sub>'+B('联动推演 →','enter(0,1);experiment('+(i===3?1:0)+');'+(i===1?'mo('+(4+k)+')':i===2?'mo('+(5-k)+')':''),'link'))
}
function raman(){
 const g=$('demo').querySelector('.chips button:last-child').classList.contains('on')
 const peaks=g?[[1350,.55,'D'],[1580,1,'G']]:[[144,1,'Eɡ'],[197,.22,'Eɡ'],[399,.5,'B₁ɡ'],[518,.48,'A₁ɡ+B₁ɡ'],[639,.6,'Eɡ']]
 const min=g?1200:80,span=g?500:640,w=num('widthPeak')
 put('widthPeakV',w)
 const path=Array.from({length:601},(_,i)=>{
 const x=min+span*i/600,y=peaks.reduce((s,[p,a])=>s+a/(1+(2*(x-p)/w)**2),0)
 return (i?'L':'M')+(12+i*.49)+' '+(105-78*y)
 }).join('')
 put('spectrumPlot',chart(line(12,105,306,105)+`<path d="${path}" stroke="var(--teal)" fill="none" stroke-width="2"/>`+peaks.map(([p,a,t])=>txt(12+294*(p-min)/span,97-78*a,t)+txt(12+294*(p-min)/span,121,p)).join(''),129)+'<sub>模拟拉曼位移 / cm⁻¹　·　固定峰高，观察峰重叠</sub>')
}
