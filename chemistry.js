const well=t=>'<div class="well">'+t+'</div>',range=(id,t,a,b,s,v,f)=>'<label for="'+id+'"><output id="'+id+'V"></output>'+t+'</label><input type="range" id="'+id+'" min="'+a+'" max="'+b+'" step="'+s+'" value="'+v+'" oninput="'+f+'()">',num=id=>+$(id).value;
const line=(x,y,u,v,c='var(--weak)',w=1,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>',txt=(x,y,s,a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'">'+s+'</text>';
const data=[
['UV–Vis / 荧光','3','吸光度与发光强度随波长变化。','共轭、溶剂和聚集改变激发态。极性溶剂常使 π→π* 红移，氢键稳定 n 态可使 n→π* 蓝移。','E光子 ≈ 1240/λ(nm) eV。长波吸收边可估光学隙，吸收峰给强跃迁能。','理想 H/J 聚集常分别蓝移/红移，构象和振动也会移峰。荧光来自弛豫态。'],
['UPS / XPS','17','光电子动能分布。UPS 看价区，XPS 看芯能级及价带。','占据态移除谱近似反映截面加权 DOS。薄膜 UPS 由二次电子截止算功函数，再加 HOMO 起始结合能求电离能。','接地样品 E_B = hν − E_k − Φ分析器。Φ样品 = hν − 谱宽（费米边至截止）。','芯能级位移也受充电、终态屏蔽影响。UPS 单独不给 LUMO，需 IPES 等补充。'],
['循环伏安 CV','127','扫描工作电极电位，记录氧化及还原电流和回扫峰。','单电子起始电位粗估得失电子能量。改变扫速、看回扫峰与峰间距，评估自由基离子的时间尺度稳定性。','相对 Fc⁺/Fc，HOMO ≈ −(Eox,on + C)，LUMO ≈ −(Ered,on + C)，V 换算 eV。','C 常取 4.8 或 5.1，两能级平移 0.3 eV。回扫峰消失也可能因动力学或后续反应。'],
['STM / nc-AFM','124','STM 记录隧穿电流或 dI/dV。nc-AFM 记录振频偏移。','弱耦合、简单针尖下 dI/dV 近似局域态密度。并五苯在隔离层上的共振图可对照轨道瓣。','样品相对针尖负偏压探占据态，正偏压探空态。小振幅 Δf 关联力梯度。','恒流图混合高度和电子信息。CO 针尖弯曲能产生键状衬度，不能直接读相位或键级。'],
['IR / Raman','5','红外吸收与拉曼散射频移给出振动模式。','CO 得到 dπ 反馈后，2π* 占据增加，C–O 变软，伸缩波数降低。','ν̃ = √(k/μ)/(2πc)。IR 要求偶极矩变化，Raman 要求极化率变化。','同位素、桥式与端基、模式耦合和局部电场都会移峰。只在可比系列中排序。'],
['EPR / ESR','6','磁场扫描下的微波共振、g 张量与超精细耦合。','比较不同核的 A 张量，结合计算约束 SOMO 相关自旋密度。','hν ≈ gμB B。一级近似 n 个等价 I 核给 2nI+1 条线，S = ½。','自旋极化与偶极项影响 A。快速弛豫和零场分裂可导致静默。'],
['NMR','67','相对参照的核共振频率、裂分和耦合。','屏蔽与电子响应相关。芳环反磁环电流常使外侧质子去屏蔽、内侧屏蔽。','δ = (ν − νref)/ν₀ × 10⁶ ppm，去屏蔽通常使 δ 增大。','氢键、溶剂和局部各向异性也影响位移。单个化学位移不足以证明芳香性。']]

let caseIndex=0
function columns(i=caseIndex){
 caseIndex=i
 const [title,metric,a,b,c,term,question]=cases[i]
 const link=t=>t.replace(/d-π\* 反馈键|π\*|洪特规则|s-p 混杂|HOMO|LUMO|CV|TADF|UPS|激子结合能|LDOS|EPR|超精细耦合/g,w=>B(w,`definition('${w}')`,'term'))
 put('desk',group(['液氧','羰基','TADF','并五苯','正极'],i,'columns','chips spread')+panel(`<div class="paper" data-context="${title}"><small>CASE　0${i+1}　/　案例推演</small><h1>${title}</h1><p>${link(a)}</p><div class="well">${metric}</div><h3>机制拆解</h3><p>${link(b)}</p><h3>证据边界</h3><p>${link(c)}</p>
 ${i===4?'<a href="https://pubs.acs.org/doi/10.1021/acsaem.1c04112" target="_blank" rel="noopener">延伸阅读 · Oxygen Redox Intercalation Cathodes</a>':''}
 <details><summary>${question}</summary>${link(term)} · ${glossary[term]}</details>
 ${B(icon('save')+(db.items['c'+term]?'已收藏 · 移除':'收藏核心概念'),`collect('${term}')`,'link')}</div>`))
}
function concept(w){
 const c=cases[caseIndex]
 return {id:'c'+w,word:w,source:2,label:'专栏 · 0'+(caseIndex+1),line:w===c[5]?c[6]:glossary[w].replaceAll(w,'_____'),tip:glossary[w]+' '+(formulas[w]||'')}
}
function collect(w){toggleItem(concept(w));modal.close();columns()}
function definition(w){
 sheet('核心定义与公式',`<h2>${w}</h2><p>${glossary[w]}</p><div class="well">${formulas[w]}</div>${B(db.items['c'+w]?'已收藏 · 移除':'加入复习曲线',`collect('${w}')`,'primary full')}`)
}
const molecules=['H₂','He₂','B₂','C₂','N₂','O₂','F₂','CO','HF']
let molecule=5,method=0
function lab(){
 put('desk',group(['MO 能级','UV-Vis','表征矩阵','CV','红外','STM'],0,'experiment','chips spread tools')+'<div id="instrument"></div>')
 experiment(0)
}
function experiment(i){
 document.querySelectorAll('.tools button').forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',j===i)})
 const title=['双原子分子 · 能级与混杂','共轭体系 · 吸收光谱','多维表征矩阵','绝对能级 · Fc⁺/Fc','金属羰基 · 反馈键','并五苯 · 偏压窗口'][i]
 const hook=['双键的氧气，哪来的两个单电子？','每多加一个双键，红移都一样大吗？','都叫测能级，为什么七台仪器不能互相代班？','能级一起下移 0.3 eV，带隙会追着跑吗？','金属抓得越紧，为什么 C–O 反而越松？','只换电压的正负，为什么同一个分子像换了张脸？'][i]
 put('instrument',panel(`<small data-context="${title}">0${i+1}　/　${title}</small><h2 id="hook">${hook}</h2><div id="controls"></div>`))
 ;[mo,uv,matrix,cv,ir,stm][i]()
}
function mo(i=molecule){
 molecule=i
 put('hook',['两个氢原子靠近，哪条能级先被填满？','电子翻倍，键级怎么反而归零？','硼的两个 π 电子为何各坐一边？','没有占据 σ2p，也能算出双键吗？','氮和氧只差两颗电子，磁性为何相反？','双键的氧气，哪来的两个单电子？','电子更多了，为什么只剩单键？','氧更电负，为什么金属偏爱碳端？','HF 有八颗价电子，几颗真正参与成键？'][i])
 put('controls',group(molecules,i,'mo','chips spread mol')+'<div id="levels"></div>'+range('chi','电负性差 Δχ',0,3,.01,i===7?.89:i===8?1.78:0,'levels')+range('over','重叠积分 S',.05,.55,.01,.25,'levels')+'<div id="explain"></div>')
 levels()
}
function values(...ids){ids.forEach(id=>put(id+'V',num(id).toFixed(2)))}
const chart=(body,h=180)=>`<svg class="chart" viewBox="0 0 320 ${h}">${body}</svg>`
function levels(){
 values('chi','over')
 const i=molecule,s=num('over'),x=num('chi'),n=[2,4,6,8,10,12,14,10,8][i]
 const split=Math.hypot(x,6*s),weight=50*(1+x/split),mix=[0,0,1.6,1.4,1.15,.45,.25,1.35,0][i]*s/.25/(1+x*.25)
 const invert=mix>.9,one=i<2,hf=i===8
 const sig=['σ2p',1,1],pi=['π2p',2,1]
 const rows=one?[['σ1s',1,1],['σ*1s',1,-1]]:hf?[['n 2s',1,0],['σ',1,1],['n 2p',2,0],['σ*',1,-1]]:[['σ2s',1,1],['σ*2s',1,-1],...(invert?[pi,sig]:[sig,pi]),['π*2p',2,-1],['σ*2p',1,-1]]
 let left=n,bo=0,spin=0
 const A=one?'1s':hf?'1s':'2p',R=one?'1s':'2p',ya=97-10*x,yb=97+10*x
 let g=line(12,175,12,12)+txt(12,10,'E')+txt(55,ya-8,A)+txt(280,yb-8,R)+line(35,ya,75,ya,'var(--muted)',2)+line(260,yb,300,yb,'var(--muted)',2)
 rows.forEach(([label,deg,bond],j)=>{
 const fill=Math.min(left,2*deg);left-=fill;bo+=bond*fill/2;spin+=Math.min(fill,deg*2-fill)
 const y=one?97+(j?-1:1)*(28+split*9):hf?[165,125+split*3,81,43-split*4][j]:[169,140,111,81,51,22][j]+(j===2?1:j===3?-1:0)*Math.min(10,(Math.abs(mix-.9)-.5)*6)+(j===4||j===5?-1:j===2||j===3?1:0)*(split-1.5)*3
 if(one||j>=(hf?1:2))g+=line(75,ya,130,y,'var(--guide)',.9,'3 3')+line(190,y,260,yb,'var(--guide)',.9,'3 3')
 g+=txt(208,y+4,label,'start')
 for(let k=0;k<deg;k++){
 const cx=160+(k-(deg-1)/2)*39,occ=+(fill>k)+(fill>k+deg)
 g+=line(cx-16,y,cx+16,y,bond>0?'var(--teal)':bond<0?'var(--red)':'var(--ink)',2)
 if(occ)g+=`<text x="${cx}" y="${y-4}" text-anchor="middle" style="font-size:16px;fill:var(--ink)">${occ===1?'↑':'↑↓'}</text>`
 }
 })
 put('levels',chart(g,184)+`<div class="stats"><div><sub>形式键级</sub><strong>${bo}</strong></div><div><sub>未成对电子</sub><strong>${spin}</strong></div><div><sub>σ 权重 A / B</sub><strong>${100-Math.round(weight)} / ${Math.round(weight)}%</strong></div></div>`)
 put('explain',`<p>${one?'仅取两端 1s。':hf?'F 2s 和两个横向 2p 近似非键。':(invert?'π2p 低于 σ2p，混杂推高 σ。':'σ2p 低于 π2p，混杂较弱。')+(i===7?'CO 的 5σ 在碳端伸展，利于向金属给电子。二能级权重不代表 5σ 的真实组成。':'')}</p><sub>定性价层图 · 纵轴仅示次序。以 3S 近似有效耦合，二能级成键权重 wᴮ = (1 + Δχ / √(Δχ² + 36S²)) / 2。滑块为假想扰动，混杂强度按分子预设。</sub>`)
}
function spectrum(min,max,peak,width){
 const x=v=>22+276*(v-min)/(max-min)
 let g=''
 for(let j=0;j<=4;j++){
 const v=min+(max-min)*j/4
 g+=line(x(v),10,x(v),145,'var(--guide)')+txt(x(v),163,v)
 }
 let d=''
 for(let j=0;j<=276;j++){
 const v=min+(max-min)*j/276
 d+=(j?'L':'M')+(22+j)+' '+(135-112*Math.exp(-.5*((v-peak)/width)**2))
 }
 return chart(g+line(22,135,298,135)+`<path d="${d}" stroke="var(--ink)" fill="none" stroke-width="2"/>`+line(x(peak),22,x(peak),135,'var(--teal)',1,'3 3')+txt(x(peak),15,Math.round(peak)),170)
}
function uv(){
 put('controls','<div id="uvPlot"></div>'+range('pairs','共轭双键 N',1,16,1,5,'drawUV')+range('donor','给受体推拉强度',0,1,.01,.4,'drawUV')+'<p>经验演示模型 · Eɡ = 1.5 + 7/(N + 0.5) − 0.45D。取强吸收能量为 Eɡ + 0.25 eV，λₘₐₓ ≈ 1240/E。高斯峰示意，吸收边与峰顶分开读。</p>')
 drawUV()
}
function drawUV(){
 values('donor');put('pairsV',num('pairs'))
 const gap=1.5+7/(num('pairs')+.5)-.45*num('donor'),peak=1240/(gap+.25)
 put('uvPlot',well('Eɡ '+gap.toFixed(2)+' eV　 λₘₐₓ '+peak.toFixed(0)+' nm')+spectrum(100,900,peak,peak*.065)+'<div class="rainbow"></div><sub>归一化吸收 · 波长 / nm</sub>')
}
function matrix(i=0){
 method=i
 const [title,,a,b,c,d]=data[i]
 put('controls',group(data.map(r=>r[0]),i,'matrix','chips')+`<h3>${title}</h3><p>${a}</p><p>${b}</p>${well(c)}<p>${d}</p>`)
}
function cv(){
 put('controls',range('ox','氧化起始 / V vs Fc⁺/Fc',0,2,.05,.6,'calcCV')+range('red','还原起始 / V vs Fc⁺/Fc',-3,0,.05,-2,'calcCV')+'<div id="refs"></div><div id="read"></div>'+range('edge','薄膜吸收边 / nm',300,900,5,550,'calcCV')+'<p>ε ≈ −(Eonset + C)。溶液氧化还原间隔受溶剂化影响。薄膜输运隙 IE − EA 需同环境移除与添加电荷的证据，不能据此差值直接认定激子结合能。</p>')
 calcCV(0)
}
let refIndex=0
function calcCV(i=refIndex){
 refIndex=i;values('ox','red');put('edgeV',num('edge'))
 const c=[4.8,5.1][i],o=num('ox'),r=num('red')
 put('refs',group(['4.8 eV','5.1 eV'],i,'calcCV'))
 put('read',well(`HOMO ${(-o-c).toFixed(2)}　LUMO ${(-r-c).toFixed(2)} eV<br>电化学间隔 ${(o-r).toFixed(2)} eV<br>光学隙 ${(1240/num('edge')).toFixed(2)} eV`))
}
function ir(i=0){
 const peak=[2090,2060,1970,1890][i]
 put('controls',group(['PF₃','CO','PPh₃','PMe₃'],i,'ir')+spectrum(2200,1800,peak,13)+well('ν̃CO '+peak+' cm⁻¹　Δν̃ '+(peak-2143)+' cm⁻¹')+'<p>以游离 CO 2143 cm⁻¹ 为参照。假想同构系列的示意峰位，非实测配体参数。增强给电子能力可增大 dπ → 2π* 反馈，降低伸缩力常数。</p>')
}


// Pentacene has two mirror-related zigzag rows. Diagonalize the
// symmetric and antisymmetric 11-site blocks of its nearest-neighbor graph.
function acene(){
 const states=[]
 for(const parity of [-1,1]){
 for(let k=1;k<=5;k++){
 const theta=Math.PI*k/12
 for(const sign of [-1,1]){
 const lambda=(parity+sign*Math.sqrt(1+16*Math.cos(theta)**2))/2
 const row=Array.from({length:11},(_,j)=>Math.sin((j+1)*theta)*(j%2?2*Math.cos(theta)/lambda:1))
 states.push({energy:-lambda,parity,row})
 }
 }
 states.push({energy:-parity,parity,row:Array.from({length:11},(_,j)=>Math.cos(j*Math.PI/2))})
 }
 return states.sort((a,b)=>a.energy-b.energy).slice(10,12)
}
const frontier=acene()
function stm(){
 put('controls','<canvas id="map" width="540" height="220"></canvas><div id="biasLabel"></div>'+range('bias','样品偏压 / V',-2,2,.01,-1,'drawSTM')+'<p>并五苯 22 位点 Hückel 模型 · 两个前线态振幅经高斯展宽后取模平方。将共振设在 ±1 V，亮度按洛伦兹线形加权。模拟 dI/dV，未含衬底、针尖与弛豫。</p>')
 drawSTM()
}
function drawSTM(){
 values('bias')
 const v=num('bias'),ctx=$('map').getContext('2d'),image=ctx.createImageData(540,220)
 frontier.forEach(state=>{
 if(state.field)return
 const norm=Math.sqrt(state.row.reduce((s,x)=>s+x*x,0)*2)
 state.field=Float32Array.from({length:540*220},(_,k)=>{
 const x=k%540,y=Math.floor(k/540)-110
 let sum=0
 state.row.forEach((a,j)=>{
 const dx=x-270-(j-5)*43,h=j%2?50:25
 sum+=a*Math.exp(-dx*dx/880)*(Math.exp(-((y-h)**2)/880)+state.parity*Math.exp(-((y+h)**2)/880))
 })
 return (sum/norm)**2
 })
 })
 const weights=[-1,1].map(e=>1/(1+((v-e)/.32)**2))
 for(let k=0;k<540*220;k++){
 const t=Math.min(1,7*(weights[0]*frontier[0].field[k]+weights[1]*frontier[1].field[k]))
 image.data.set([14+229*t*t,14+227*t,16+220*t,255],k*4)
 }
 ctx.putImageData(image,0,0)
 put('biasLabel',well(v<-.3?'HOMO · 占据态侧':v>.3?'LUMO · 空态侧':'隙内 · 低 LDOS'))
}
