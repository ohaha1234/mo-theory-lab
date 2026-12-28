// Electron energy increases upward. Positive electrode bias lowers bulk electron energies.
function bandLab(i=0,embedded=false){
 if(!embedded)put('desk',group(['载流子','界面接触','平带电位','Mott-Schottky'],i,'bandLab','chips spread')+panel('<div id="demo"></div>'))
 const controls=(labels,k=0)=>group(labels,k,'bandChoice','chips type')
 put('demo',[
 controls(['n 型','本征','p 型']),
 controls(['n 型','p 型'])+group(['接触前','接触平衡后'],1,'contactChoice','chips contact'),
 range('applied','外加偏压 / V vs RHE',-.6,.8,.05,.45,'drawBand'),
 controls(['n 型 TiO₂','p 型 Cu₂O'])+range('dop','掺杂浓度 / 10¹⁸ cm⁻³',1,10,1,3,'drawBand'),
 controls(['TiO₂','ZnO','WO₃','α-Fe₂O₃'])
 ][i]+'<div id="plot" data-mode="'+i+'"></div>')
 drawBand()
}
function chooseBandRow(row,k){
 document.querySelectorAll('#demo .'+row+' button').forEach((b,j)=>{b.classList.toggle('on',j===k);b.setAttribute('aria-pressed',j===k)})
 drawBand()
}
function bandChoice(k){chooseBandRow('type',k)}
function contactChoice(k){chooseBandRow('contact',k)}
const bandPath=(d,c='teal')=>`<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="2.2"/>`
function drawBand(){
 const previous=[...$('plot').querySelectorAll('path')].map(el=>el.getAttribute('d'))
 const i=+$('plot').dataset.mode,k=[...document.querySelectorAll('#demo .type button')].findIndex(b=>b.classList.contains('on'))
 let svg='',note=''
 if(i===0){
 const f=55+k*34
 svg=line(25,37,295,37,'var(--teal)',2)+line(25,141,295,141,'var(--teal)',2)+line(25,f,295,f,'var(--gold)',1.6,'5 3')+txt(12,f+4,'Eꜰ')+txt(13,34,'E꜀')+txt(13,155,'Eᵥ')+line(274,37,274,141)+txt(296,82,'Eɡ')
 ;[7-3*k,1+3*k].forEach((n,j)=>{for(let a=0;a<n;a++)svg+=`<circle cx="${55+a*29}" cy="${j?157:21}" r="5" stroke="var(--teal)" fill="${j?'none':'var(--teal)'}"/>`})
 note='实心电子 · 空心空穴（数量示意）　'+['施主使 Eꜰ 上移','电子与空穴等量','受主使 Eꜰ 下移'][k]+'，Eɡ 保持不变。'
 }else if(i<3){
 const slider=i===2,joined=slider||!!document.querySelector('.contact button:last-child.on')
 const p=!slider&&k===1,delta=slider?num('applied')+.1:joined?(p?-.55:.55):0
 if(slider)values('applied')
 const flat=Math.abs(delta)<1e-6,acc=slider&&delta<0
 const w=flat?0:acc?24:Math.sqrt(Math.abs(delta))*150
 const shift=delta*58,y=50+shift*.55,ef=y+(p?58:14),top=ef-shift
 const edge=225,start=edge-w
 svg=`<rect x="${start}" y="18" width="${w}" height="134" fill="var(--teal)" opacity=".09"/><rect x="225" y="18" width="21" height="134" fill="var(--highlight)"/>`+txt(56,12,'半导体')+txt(278,12,'电解液')+line(225,18,225,152)
 for(const offset of [0,72]){
 const base=y+offset
 svg+=bandPath(`M28 ${base} H${start} Q${start+w/2} ${base} 225 ${base-shift}`)+txt(13,base+3,offset?'Eᵥ':'E꜀')
 }
 svg+=line(28,ef,225,ef,'var(--gold)',1.4,'5 3')+txt(13,ef+4,'Eꜰ')
 const redox=slider?top:joined?ef:ef+(p?-30:30)
 svg+=line(246,redox,312,redox,'var(--gold)',1.4)+txt(278,redox-6,'Redox')
 if(slider){
 svg+=line(start,155,225,155,'var(--teal)',2)+txt(153,172,flat?'Wsc = 0':acc?'积累层':'← Wsc →')+txt(264,172,'亥姆霍兹层')
 note=(flat?'<mark>达到平带电位！</mark>':acc?'反向弯曲 · 电子积累':'上弯 · 表面耗尽')+'　Efb = −0.10 V vs RHE<br>Δφsc ≈ '+delta.toFixed(2)+' V　'+(acc?'耗尽近似失效':'Wsc ≈ '+(Math.sqrt(2*40*8.854e-12*Math.abs(delta)/(1.602e-19*1e24))*1e9).toFixed(1)+' nm')+'<br>n 型示例 · εᵣ = 40，Nᴅ = 10¹⁸ cm⁻³，层宽不按比例。'
 }else{
 svg+=txt(154,170,joined?(p?'← 电场　　e⁻ →　　← h⁺':'电场 →　　← e⁻　　h⁺ →'):'尚未交换电荷')
 note=joined?'暗态平衡 · 费米能级对齐。箭头示意光生载流子漂移。':p?'溶液电子将进入半导体。':'半导体电子将流向溶液。'
 }
 }else if(i===3){
 values('dop')
 const n=num('dop'),sign=k?-1:1,fb=k?.65:-.1,cut=fb+sign*.0257,eps=k?7.6:40
 const slope=sign*2/(1.602e-19*eps*8.854e-14*n*1e18)*1e-12
 const X=e=>40+(e+.25)*230,x=X(cut),x2=X(cut+sign*.7)
 svg=line(40,30,40,143)+line(40,143,303,143)+txt(45,14,'1/Csc² · cm⁴/µF²','start')+txt(39,155,'0')+txt(208,177,'E / V vs RHE')+line(x,143,x2,143-Math.abs(slope)*.7*8,'var(--teal)',2.5)+txt(x,158,cut.toFixed(3))+txt(21,66,'10')+line(36,63,44,63)
 note=`斜率 ${slope.toFixed(3)} cm⁴/(µF²·V)　εᵣ = ${eps}<br>截距 ${cut.toFixed(3)} V　Efb = ${fb.toFixed(2)} V vs RHE<br>模拟 · 298 K，截距 = Efb ${k?'−':'+'} 0.0257 V。固定平带电位，只改变浓度时截距不变。`
 }else{
 const cb=[48,51,83,76][k],vb=[151,153,166,145][k]
 svg=line(15,58,305,58,'var(--gold)',1,'4 3')+line(15,104,305,104,'var(--gold)',1,'4 3')+txt(90,51,'H⁺/H₂　0 V')+txt(90,97,'O₂/H₂O　1.23 V')+line(180,cb,294,cb,'var(--teal)',3)+line(180,vb,294,vb,'var(--teal)',3)+txt(235,cb-7,'CB')+txt(235,vb-7,'VB')
 note='典型相对带位示意 · V vs RHE，25 °C，非实测。'+['锐钛矿可跨两线，主要利用紫外光。','ZnO 可跨两线，需考察光腐蚀。','WO₃ 导带偏正，单独还原质子困难。','赤铁矿导带偏正，还需关注空穴扩散距离。'][k]
 }
 put('plot',chart(svg,183)+'<sub>'+note+'</sub>')
 if(i===1&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 $('plot').querySelectorAll('path').forEach((el,j)=>{
 if(!previous[j])return
 const motion=document.createElementNS(el.namespaceURI,'animate')
 motion.setAttribute('attributeName','d')
 motion.setAttribute('from',previous[j])
 motion.setAttribute('to',el.getAttribute('d'))
 motion.setAttribute('dur','0.35s')
 el.append(motion);motion.beginElement()
 })
 }
}
