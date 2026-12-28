'use strict'
function restore(k,d){try{return JSON.parse(localStorage.getItem('noir:'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('noir:'+k,JSON.stringify(v));return true}catch{toast('本机存储不可用，请先复制内容');return false}}

const $=id=>document.getElementById(id),put=(id,v)=>$(id).innerHTML=v;
const btn=(t,f,on=false)=>'<button class="'+(on?'on':'')+'" aria-pressed="'+on+'" onclick="'+f+'">'+t+'</button>',tabs=(a,v,f)=>a.map((t,i)=>btn(t,f+'('+i+')',v===i)).join(''),well=t=>'<div class="well">'+t+'</div>',range=(id,t,a,b,s,v,f)=>'<label for="'+id+'"><output id="'+id+'V"></output>'+t+'</label><input type="range" id="'+id+'" min="'+a+'" max="'+b+'" step="'+s+'" value="'+v+'" oninput="'+f+'()">',num=id=>+$(id).value;
const line=(x,y,u,v,c='#b9c6da',w=1,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>',txt=(x,y,s,a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'">'+s+'</text>',dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
function arm(t){return '<div class="formula">'+t+'</div>'}
const data=[
['UV–Vis / 荧光','3','吸光度与发光强度随波长变化。','共轭、溶剂和聚集改变激发态。极性溶剂常使 π→π* 红移，氢键稳定 n 态可使 n→π* 蓝移。','E光子 ≈ 1240/λ(nm) eV。长波吸收边可估光学隙，吸收峰给强跃迁能。','理想 H/J 聚集常分别蓝移/红移，构象和振动也会移峰。荧光来自弛豫态。'],
['UPS / XPS','17','光电子动能分布。UPS 看价区，XPS 看芯能级及价带。','占据态移除谱近似反映截面加权 DOS。薄膜 UPS 由二次电子截止算功函数，再加 HOMO 起始结合能求电离能。','接地样品 E_B = hν − E_k − Φ分析器。Φ样品 = hν − 谱宽（费米边至截止）。','芯能级位移也受充电、终态屏蔽影响。UPS 单独不给 LUMO，需 IPES 等补充。'],
['循环伏安 CV','127','扫描工作电极电位，记录氧化及还原电流和回扫峰。','单电子起始电位粗估得失电子能量。改变扫速、看回扫峰与峰间距，评估自由基离子的时间尺度稳定性。','相对 Fc⁺/Fc，HOMO ≈ −(Eox,on + C)，LUMO ≈ −(Ered,on + C)，V 换算 eV。','C 常取 4.8 或 5.1，两能级平移 0.3 eV。回扫峰消失也可能因动力学或后续反应。'],
['STM / nc-AFM','124','STM 记录隧穿电流或 dI/dV。nc-AFM 记录振频偏移。','弱耦合、简单针尖下 dI/dV 近似局域态密度。并五苯在隔离层上的共振图可对照轨道瓣。','样品相对针尖负偏压探占据态，正偏压探空态。小振幅 Δf 关联力梯度。','恒流图混合高度和电子信息。CO 针尖弯曲能产生键状衬度，不能直接读相位或键级。'],
['IR / Raman','5','红外吸收与拉曼散射频移给出振动模式。','CO 得到 dπ 反馈后，2π* 占据增加，C–O 变软，伸缩波数降低。','ν̃ = √(k/μ)/(2πc)。IR 要求偶极矩变化，Raman 要求极化率变化。','同位素、桥式与端基、模式耦合和局部电场都会移峰。只在可比系列中排序。'],
['EPR / ESR','6','磁场扫描下的微波共振、g 张量与超精细耦合。','比较不同核的 A 张量，结合计算约束 SOMO 相关自旋密度。','hν ≈ gμB B。一级近似 n 个等价 I 核给 2nI+1 条线，S = ½。','自旋极化与偶极项影响 A。快速弛豫和零场分裂可导致静默。'],
['NMR','67','相对参照的核共振频率、裂分和耦合。','屏蔽与电子响应相关。芳环反磁环电流常使外侧质子去屏蔽、内侧屏蔽。','δ = (ν − νref)/ν₀ × 10⁶ ppm，去屏蔽通常使 δ 增大。','氢键、溶剂和局部各向异性也影响位移。单个化学位移不足以证明芳香性。']]
function cvBox(){
 return '<details><summary>动手算 · 更换真空参照</summary>'+range('ox','氧化起始 / V',0,2,.05,.6,'cvCalc')+range('red','还原起始 / V',-3,0,.05,-2,'cvCalc')+'<label>常数 C　<input id="fc" type="hidden" value="4.8"></label><div id="refs"></div><div id="cvRead"></div></details>'
}
function cvCalc(){
 let o=num('ox'),r=num('red'),c=num('fc')
 put('refs',[4.8,5.1].map(v=>btn(v+' eV',"$('fc').value="+v+";cvCalc()",v===c)).join(''))
 put('oxV',o.toFixed(2));put('redV',r.toFixed(2))
 put('cvRead',well('HOMO '+(-(o+c)).toFixed(2)+' eV　/　LUMO '+(-(r+c)).toFixed(2)+' eV<br>电化学间隔 '+(o-r).toFixed(2)+' eV，参照常数在相减时抵消。'))
}
let delay
function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(delay);delay=setTimeout(()=>$('toast').hidden=true,3200)}
const panels=['room','reader','studio','lab','mail','english'],paths=[
'M3 10L12 2l9 8v11h-6v-7H9v7H3Z',
'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
'M3 16v-4a9 9 0 0 1 18 0v4M3 14h4v7H5q-2 0-2-2ZM21 14h-4v7h2q2 0 2-2Z',
'M9 3h6m-5 0v7L4 20q0 1 1 1h14q1 0 1-1l-6-10V3M8 14h8',
'M3 4h18v14H10l-6 4v-4H3ZM7 9h10m-10 4h6','M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M2 12h20M12 2C6 7 6 17 12 22C18 17 18 7 12 2Z']
let tab=0,vol=seasons.find(s=>s.id===restore('vol','S1')&&s.chapters)||seasons[0]
let chapter=restore(vol.id+'chapter',0),episode=restore(vol.id+'episode',0)
const serial=s=>'卷'+('一二三四五六七八九'[seasons.indexOf(s)]||s.id)
const completed=restore('done',{})
function mark(k){completed[vol.id+k]=true;save('done',completed)}
function icon(path){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'}
const short=['液氧磁针','碳端之吻','午夜蓝光','针尖花纹','伏安暗语']
const tick=(k,j)=>completed[vol.id+k+j]?'<em>✓</em> ':''
function centerStrip(id){
 const item=document.querySelector('#'+id+' .strip .on')
 if(item)item.parentElement.scrollLeft=item.offsetLeft-(item.parentElement.clientWidth-item.offsetWidth)/2
}
function memoryCard(t){
 const sheet=$('sheet');sheet.querySelector('h2').textContent=t;sheet.querySelector('p').textContent=glossary[t];sheet.querySelector('.formula').textContent=({'洪特规则':'πₓ ↑　πᵧ ↑　总自旋 S = 1','s-p 混杂':'N₂　π₂ₚ < σ₂ₚ','d-π* 反馈键':'dπ → 2π*　ν̃ ∝ √k','Koopmans 定理':'Iᵢ ≈ −εᵢ',TADF:'T₁ → S₁ → S₀ + hν',UPS:'IP ≈ Φ + E起始',LDOS:'dI/dV ∝ ρ(r,E)（近似）',XPS:'Eᵦ = hν − Eₖ − Φ',SOMO:'轨道占据数 = 1',EPR:'hν ≈ gμB B',超精细耦合:'等价核一阶裂分 2nI + 1',AO:'概率密度 = |ψ|²',LCAO:'ψ = Σ cᵢφᵢ',节面:'ψ = 0',CV:'先确认参比，再读起始电位',激子结合能:'同体系估算 · 输运隙 − 光学隙',HOMO:'已占据轨道中能量最高',LUMO:'空轨道中能量最低','π*':'反相组合 · 多一个核间节面'})[t]||'记忆锚点 · '+glossary[t].split('。')[0];sheet.showModal()
}
$('sheet').onclick=e=>{if(e.clientY<$('sheet').getBoundingClientRect().top)$('sheet').close()}
const labels=['首页','互动剧','玩游戏','场景英语','播客']
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const art=(s,h=140,w=340)=>`<svg viewBox="0 0 ${w} ${h}">${s}</svg>`
const path=(d,c,w=2,fill='none')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const paint=id=>'url(#'+id+')'
const rect=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const group=(x,y,s,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`
const gradient=(id,colors,rad=false)=>{
 const type=rad?'radialGradient':'linearGradient'
 return `<${type} id="${id}" ${rad?'cx="35%" cy="26%" r="78%"':''}>${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</${type}>`
}
const ice='#69eaff',gold='#ffbf56',azure='#197aff'
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute"><defs>
${gradient('orb',['white',ice,'#1787ff','#27399e'],true)}
${gradient('sun',['#fffce6','#ffe6a6','#ffab46','#a95820'],true)}
${gradient('metal',['#284976','#a1dbf9','#507cb3','#14264a','#528fbe'])}
${gradient('glow',['#d8ffff','#5ce5ff','#189afe88','#0040ff00'],true)}
${gradient('rainbow',['#794be8','#215aff','#00bde8','#5ada91','#ffd749','#ff6648','#d52054'])}
<filter id="blur"><feGaussianBlur stdDeviation="5"/></filter></defs></svg>`)
const sphere=(x,y,r,warm=false)=>dot(x,y,r,paint(warm?'sun':'orb'))
const stars=times(64,i=>dot(i*79%358,i*i*37%167,i%3*.56+.27,'#abebff99'))
const atom=art(stars+group(100,94,dot(3,3,87,paint('glow'))+times(3,i=>`<g transform="rotate(${i*60-18})"><ellipse rx="88" ry="32" fill="none" stroke="#acf7ff" stroke-width="1.3"/>${sphere(i===1?-82:82,11,8,i===1)}</g>`)+sphere(0,0,27)+sphere(17,12,13,true)),190,200)
function go(n,ctx){
 if(tab===5&&n!==5)stopVoice()
 if(tab===2&&n!==2)stopAudio()
 if(n===4&&!ctx&&tab!==4)ctx=currentContext()
 document.querySelectorAll('.shower').forEach(el=>el.remove())
 tab=n
 $('toast').hidden=true
 panels.forEach((id,i)=>$(id).hidden=i!==n)
 putDock()
 if(n===5)English.render()
 if(n===0)home()
 if(n===1)story()
 if(n===2){if(!$('player'))listen(episode);centerStrip('studio')}
 if(n===3&&!$('play'))startBoard()
 if(n===4&&ctx)mailbox(ctx)
 scrollTo(0,0)
}
function putDock(){
 $('dock').firstElementChild.innerHTML=[0,1,3,5,2].map((i,j)=>btn(icon(paths[i])+labels[j],'go('+i+')',i===tab)).join('')
}
function home(){
 put('room',`<div class="cover"><div class="atom">${atom}</div><div class="label">CHEMNOIR　 /　 VOL. 01</div><h1>能级迷局</h1>一枚偏转的磁针，<br>牵出五起实验室疑案。</div>
 <button class="challenge" onclick="start(0)"><span class="label">⚡ 30 秒开玩　·　推荐挑战</span><h2>让液氧悬起来</h2>把 12 颗电子放进轨道。<br><b>开始挑战　→</b><aside>${magnet(false)}</aside></button>
 <button class="enHome" onclick="go(5)"><span>🌍</span><div>场景英语 <small>Scene English</small><br><small>商场 · 办公室 · 实验室</small></div>→</button>
 <div class="pair">${[1,2].map((v,j)=>`<button onclick="go(${v})"><i>${icon(paths[v])}</i>${j?'图文播客':'互动剧'}<small>${j?'老陈 × 小周':'第 1 幕 · 液氧磁针'}</small></button>`).join('')}</div>
 <div class="spread"><h2>五卷档案室</h2><small>01 / 05 已上线</small></div>
 ${seasons.map((s,i)=>`<div class="volume ${i?'':'unlocked'}"><i>0${i+1}</i><div><small>${serial(s)} · ${i?'筹备中':'已上线'}</small><b>${s.name}</b></div>${btn(i?'🔥 催更':'进入 →',i?`go(4,'[预留·${serial(s)} ${s.name}]')`:'go(1)')}</div>`).join('')}`)
}
const compass=group(0,0,sphere(0,0,48,true)+dot(0,0,42,'#172e49')+times(36,i=>`<g transform="rotate(${10*i})">${line(0,-39,0,i%3?-36:-32,gold,1.4)}</g>`)+`<g class="needle">${path('M0 -32L7 0H-7Z','coral',1,'#ff5544')+path('M0 32L7 0H-7Z','white',1,'white')}</g>`+sphere(0,0,5,true))
const rings=times(5,i=>group(66+i*52,72,path('M0 -30L26 -15V15L0 30L-26 15V-15Z',ice,1.6)))
function scene(i){
 const tank=rect(-38,-49,76,110,paint('metal'),20)+rect(-35,-36,70,5,ice)+rect(-35,40,70,6,'#182e52')+rect(-13,-58,26,12,paint('metal'))+path('M0 -58V-69H46V32',paint('metal'),7)+rect(-23,-17,46,30,'#122747')+txt(0,4,i?'CO':'07')
 const screen=path('M0 0L91 -18V51L0 73Z','#beffff',2,'#0b82ff90')
 const obj=[group(210,90,tank)+group(282,107,compass),group(223,92,tank)+group(288,54,dot(0,0,28,'#ff363644')+dot(0,0,10,'#ff5642'))+path('M36 125H88L95 89L102 125H138L145 66L152 125H176','#ff745b',3),times(3,j=>group(152+32*j,55+12*j,screen)),group(128,56,rings,.63)+path('M214 0H263L238 80Z',gold,1,paint('sun'))+dot(238,84,15,paint('glow')),group(244,86,rect(-59,0,118,26,paint('metal'))+'<ellipse rx="59" ry="20" fill="#bcf4ff" stroke="#6eacdf" stroke-width="4"/>'+path('M-9 0H9M0 -6V6','#247ab2',3))+path('M125 126Q180 132 208 116T244 98T314 120Q276 114 248 135T125 126',ice)][i]
 return `<div class="scene">${art(stars+times(10,j=>rect(j*40,20,2,115,'#9bdeff22')+line(200,111,j*70-160,170,'#86eaff33'))+rect(0,111,340,2,'#62c9ff44')+group(246,96,'<g opacity=".42" filter="url(#blur)">'+dot(0,0,70,i===1?'#ff513e':'#009dff')+'</g>')+obj,165)}<aside>CASE　0${i+1}<h2>${short[i]}</h2>${chapters[i][1]}</aside></div>`
}
let step=1,expanded=false,acted=false
function chooseAct(i){chapter=i;step=1;expanded=acted=false;save('S1chapter',i);story();scrollTo(0,0)}
function micro(){
 const i=chapter
 const visual=[group(50,50,compass),path('M4 82H16L25 15L34 82H96',azure,4)+(acted?path('M5 82H61L70 21L79 82H96','#f05c52',4):''),rect(10,acted?35:12,80,6,azure)+rect(10,acted?85:62,80,6,azure),group(0,27,cloud(acted?1:-1),.29),path('M0 50H32L42 8L53 91L63 50H99',azure,4)+(acted?path('M0 50H16L26 12L37 87L47 50H99','#ff6940',3):'')][i]
 return `<button id="micro" class="${acted?'acted':''}" onclick="acted=!acted;this.outerHTML=micro()">${art(visual,100,100)}<div><small>动手查线索　 ↗</small><br>${(acted?['指针向西偏了 11°','峰向低波数移动 ↓','5.1 eV · 同降 0.30 eV','正偏压 · 空态','¹³C 标记 · 新增分裂']:['点罗盘，回放偏转','叠加红外谱','切换 4.8 eV 参照','切换到正偏压','换上碳十三标签'])[i]}</div></button>`
}
function story(){
 const lines=chapters[chapter][2],n=expanded?lines.length:step
 if(n===lines.length)mark('r'+chapter)
 put('reader',`<div class="strip">${tabs(short.map((t,i)=>tick('r',i)+'第'+(i+1)+'幕 '+t),chapter,'chooseAct')}</div>${scene(chapter)}
 <div class="spread"><small>剧情　${n} / 10</small><button onclick="expanded=!expanded;story()">${expanded?'回到逐句模式':'一口气全展开'}</button></div>
 <div id="dialogue">${lines.slice(0,n).map((s,j)=>{
 const name=['沈砚','老葛','林工','旁白'][+s[0]]
 const body=s.slice(1).replace(new RegExp(Object.keys(glossary).sort((a,b)=>b.length-a.length).map(t=>t.replaceAll('*','[*]')).join('|'),'g'),t=>`<button class="term" onclick="memoryCard(this.textContent)">${t}</button>`)
 return `<div class="line ${s[0]==='0'?'right':''}"><i>${name[0]}</i><span><small>${name}</small>${body}</span></div>`+(j===2?micro():'')
 }).join('')}</div>
 ${n<10?'<button class="go" id="continue" onclick="advance()">继续剧情 →</button>':`<div class="links"><button class="go" onclick="verifyChapter(chapter)">🎮 亲手玩这一幕的实验游戏</button><button onclick="go(2);playEpisode(chapter)">🎧 听老陈小周复盘</button>${chapter<4?btn('下一幕 →','chooseAct(chapter+1)'):''}</div>`}`)
 centerStrip('reader')
}
function advance(){step++;story();const el=$('reader').lastElementChild;if(el.getBoundingClientRect().bottom>innerHeight-80)el.scrollIntoView({block:'end'})}
function verifyChapter(i){start([0,2,1,2,2][i],[0,0,1,1,2][i])}
const titles=['轨道填填乐','分子调色师','仪器破案']
const tasks=[['让液氧悬在磁铁中间','拉紧氮气的三重键','为什么 He₂ 弹开了？'],['胡萝卜的活力橙','湛蓝 OLED 发光层','深红光敏染料'],['反应釜中毒 · 追踪异常峰','针尖下的并五苯','伏安红线 · 阻止产气']]
let game=0,level=0,won=false,slots=[],levels=[],chain=3,don=0,acc=0,bias=-1,voltage=3.5
function start(g,l=0){
 put('view','')
 game=g;level=l;won=false
 chain=3;don=acc=0;bias=-1;voltage=3.5
 levels=[['σ2s','σ*2s','σ2p','π2p','π*2p','σ*2p'],['σ2s','σ*2s','π2p','σ2p','π*2p','σ*2p'],['σ1s','σ*1s']][l]
 slots=levels.map(t=>Array(t.includes('π')?4:2).fill(false))
 go(3)
}
function gameNav(){
 put('nav',titles.map((t,i)=>btn(`<strong>${['🧲','⚗️','🔬'][i]}</strong>${t}${[0,1,2].every(j=>completed['S1win'+i+j])?' ✓':''}`,'start('+i+')',game===i)).join(''))
}
function startBoard(){
 if(!slots.length)return start(0)
 won=false
 gameNav()
 put('view',`<div class="spread bar"><b>${['ORBITAL BUILDER','CHROMOPHORE STUDIO','INSTRUMENT LAB'][game]}</b><button onclick="$('reference').showModal()">🔬 表征速查</button></div>
 <article class="board"><div class="spread"><h2>${tasks[game][level]}</h2><div class="levels">${times(3,i=>btn(tick('win'+game,i)||String(i+1),`start(${game},${i})`,level===i))}</div></div><div id="play"></div><div id="result" aria-live="polite"></div></article>`)
 if(game===0)orbital()
 if(game===1)studio()
 if(game===2)[infrared,scope,cell][level]()
}
document.body.insertAdjacentHTML('beforeend',`<dialog id="reference"><button style="float:right" onclick="this.parentNode.close()">关闭</button><h2>表征速查</h2>${data.map(([t,,p,m,f,c],i)=>`<details><summary>${t}</summary><p>${p}</p>${arm(f)}${m}<p><small>${c}</small></p>${i===2?cvBox():''}</details>`).join('')}</dialog>`)
cvCalc()
function resetWin(){won=false;put('result','');$('play').classList.remove('win')}
function win(s){
 $('toast').hidden=true
 if(won)return
 won=true;mark('win'+game+level);gameNav()
 document.querySelectorAll('.levels button')[level].textContent='✓'
 put('result',`<b>✓ 挑战成功</b>　${s}<div class="spread">${btn('再玩一次','start(game,level)')}${btn(level<2?'下一关 →':game===2?'返回首页':'下个游戏 →',level<2?'start(game,level+1)':game===2?'go(0)':'start(game+1)',true)}</div>`)
 $('play').classList.add('win')
 const shower=document.createElement('div')
 shower.className='shower'
 shower.innerHTML=times(42,i=>`<i style="left:${i*37%100}%;background:${[ice,azure,gold,'#fa6690','#33cca3'][i%5]};animation-delay:${i%8/20}s"></i>`)
 document.body.append(shower);setTimeout(()=>shower.remove(),1900)
 if($('result').getBoundingClientRect().bottom>innerHeight-70)$('result').scrollIntoView({block:'end',behavior:'smooth'})
}
function magnet(idle=true){
 return art(times(5,i=>path(`M32 46Q90 ${-18+22*i} 148 46`,'#59c7ff80',1.4))+path('M35 39V75A55 44 0 0 0 145 75V39','#cadcf5',30)+path('M35 38V76Q35 95 50 101','#f44d64',30)+path('M145 38V76Q145 95 130 101','#267cff',30)+rect(20,29,30,14,'#ffc4c1')+rect(130,29,30,14,'#99efff')+txt(35,69,'N')+txt(145,69,'S')+`<g class="${idle?'drop':'float'}">${path('M90 11C85 27 63 41 74 58C86 77 113 65 108 44Q106 36 90 11Z','#a2edff',1.4,paint('orb'))+path('M85 36Q78 43 81 50','white',4)}</g>`,140,180)
}
function stageArt(){
 if(!level)return magnet()
 const he=level===2
 return art(path('M60 68l10 -9 10 18 10 -18 10 18 10 -18 10 9',ice,3).replace('<path','<path class="spring"')+(he?'':`<g class="bond">${times(3,i=>line(55,58+10*i,125,58+10*i,ice,5))}</g>`)+times(2,i=>`<g class="ball${i}">${sphere(58+64*i,68,27,he)+txt(58+64*i,74,he?'He':'N')}</g>`)+(he?'<g class="bond">'+txt(90,122,'无法成键')+'</g>':''),140,180)
}
function orbital(){
 put('play',`<div class="stage ${level===2?'he':''}">${stageArt()}<div><strong>${['O₂','N₂','He₂'][level]}</strong><br>${['12 颗价电子','10 颗价电子','4 颗价电子'][level]}<br><small>${['目标 · 顺磁悬浮','π2p 低于 σ2p','目标 · 检查键级'][level]}</small></div></div>
 <div class="spread tips"><small>↑ 能量升高 · 从底部点槽放电子</small>${btn('清空','start(0,level)')}${btn('提示','hint()')}</div>
 <div class="ladder">${levels.map((t,i)=>`<div class="rung"><b>${t}</b>${times(slots[i].length/2,j=>`<div>${times(2,k=>`<button aria-label="${t} 槽 ${2*j+k+1}" id="s${i}${2*j+k}" onclick="fillSlot(${i},${2*j+k})"></button>`)}</div>`)}</div>`).reverse().join('')}</div><div id="meters"></div>`)
 meters()
}
function hint(){
 const i=slots.findIndex(a=>a.includes(false))
 if(i<0||won)return
 const a=slots[i],j=a.length===4&&a.slice(2).every(v=>!v)&&a.some(Boolean)?2:a.indexOf(false)
 $('s'+i+j).animate([{background:'#ffcb66'},{background:'white'}],{duration:700,iterations:3})
 toast('点亮处可放电子。同层先单占，再配对。')
}
function fillSlot(i,j){
 const a=slots[i],el=$('s'+i+j),remove=a[j]
 // 每两槽一个轨道，j ^ 1 是同轨道的另一槽，j ^ 2 与 j ^ 3 是简并伙伴。
 function reject(msg){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');toast(msg)}
 if(!remove){
 if(won)return toast('电子用完啦，点已放的球可以取回。')
 if(slots.slice(0,i).some(row=>row.includes(false)))return reject('楼下还有空位！先填低能轨道。')
 if(a.length===4&&a[j^1]&&!a[j^2]&&!a[j^3])return reject('洪特规则 · 电子也有社恐，两间等大的房要先各住一人！')
 }
 $('toast').hidden=true
 a[j]=!remove
 if(won)resetWin()
 meters()
}
function meters(){
 let left=[12,10,4][level],order=0,singles=0
 slots.forEach((a,i)=>{
 a.forEach((v,j)=>{
 const el=$('s'+i+j)
 el.className=v?'electron':''
 el.textContent=v?(j%2&&a[j-1]?'↓':'↑'):'＋'
 if(v){left--;order+=levels[i].includes('*')?-.5:.5;if(!a[j^1])singles++}
 })
 })
 put('meters',`<div><small>待放电子</small><strong>${left}</strong><div>${times(left,()=>'<u></u>')}</div></div><div><small>键级</small><strong>${order}</strong></div><div><small>未成对</small><strong>${singles}</strong></div>`)
 if(!left){
 win(['两个 π* 轨道各有一个未成对电子，液氧被吸向强磁场。','s-p 混杂使 π2p 低于 σ2p，氮分子形成三重键。','成键与反键贡献抵消，基态 He₂ 不形成稳定共价键。'][level])
 }
}
function flask(x,id){
 return group(x,0,path('M-12 10V34L-41 80Q-46 92 -33 93H33Q46 92 41 80L12 34V10','#81aed8',2,'#d9edff66')+`<g id="${id}">${path('M-20 54Q-9 48 1 54T20 54L37 81Q39 88 31 88H-31Q-39 88 -37 81Z','none',0,'currentColor')}</g>`+rect(-17,6,34,7,'#afd5f3')+path('M-7 17V36L-32 79','white',4)+times(3,i=>dot(6+i*5,64+i*7,3,'#ffffff99')))
}
const donors=['无','–OMe','–NMe₂'],acceptors=['无','–CN','–NO₂']
function spectrumPlot(ir=false){
 const target=ir?1890:[450,465,600][level],x=position(target,ir),w=ir?0:[18,6,22][level]*.75
 const peak=times(101,i=>`${i?'L':'M'}${i-50} ${78-67*Math.exp(-(((i-50)/(ir?9:17))**2))}`)
 return art('<defs><clipPath id="bounds">'+rect(5,0,330,84,'white')+'</clipPath></defs>'+times(4,i=>line(6,18+i*20,334,18+i*20,'#e1e9f7'))+(ir?group(x,0,path(peak,'#ff4863',3).replace('<path','<path stroke-dasharray="5 4"')):rect(x-w,3,w*2,77,'#22cb7855')+rect(20,80,300,5,paint('rainbow')))+`<g clip-path="url(#bounds)"><g id="peak">${path(peak,azure,2.8,'#258bff22')+dot(0,11,5,azure)}</g></g>`+times(5,i=>txt(21+74*i,103,ir?2200-i*100:300+i*100)),108)
}
const position=(n,ir)=>ir?20+(2200-n)*.75:20+(n-300)*.75
function studio(){
 put('play',`<small>${['吸收 450 ± 18 nm · 观察透射色','发光 465 ± 6 nm · 2.67 eV · 接上给体和受体','吸收 600 ± 22 nm · 观察透射色'][level]}</small>
 <div class="flasks">${art(flask(65,'goal')+flask(275,'mix')+txt(65,114,'目标色')+txt(275,114,level===1?'你的发光色':'你的溶液色'),121)}<div><small>匹配度</small><h2 id="pct"></h2><progress id="match" max="100"></progress></div></div>
 <div id="chain"></div><div class="spread tune">${btn('－ 减一段','grow(-1)')}<b id="count"></b>${btn('＋ 接一段双键','grow(1)',true)}</div>
 ${[donors,acceptors].map((list,i)=>`<div class="stickers"><b>${i?'受体':'给体'}</b>${list.map((t,j)=>btn(t,`${i?'acc':'don'}=${j};mix()`)).join('')}</div>`).join('')}
 <div class="spread chart"><small>${level===1?'OLED 发射':'UV-Vis 吸收'} · 绿色为靶心</small><b id="nm"></b></div>${spectrumPlot()}
 <small>教学示意 · ${level===1?'光子能量 ≈ 1240 / λ，非实测带隙':'吸收色与透射色近似互补'}</small>`)
 mix()
}
function grow(d){
 if(chain+d<2||chain+d>11)return toast('本模型支持 2 到 11 个共轭双键。')
 chain+=d
 mix()
}
function mix(){
 $('toast').hidden=true
 const n=chain,lambda=352+20*(n-3)+[0,23,42][don]+[0,30,46][acc],target=[450,465,600][level],delta=Math.abs(lambda-target)
 const color=l=>level===1?`hsl(${Math.max(0,Math.min(275,218-(l-465)*1.3))} 96% 56%)`:l<380?'#b2dafa':`hsl(${(32-(l-450)*1.26+360)%360} 98% 56%)`
 $('goal').style.color=color(target);$('mix').style.color=color(lambda)
 const ok=delta<=[18,6,22][level]&&(level!==1||don&&acc)
 const score=ok?100:Math.max(0,Math.min(99,Math.round(100-delta/2)))
 put('pct',score+'%');$('match').value=score
 put('count',n+' 个双键');put('nm',lambda+' nm · '+(1240/lambda).toFixed(2)+' eV')
 $('peak').style.transform='translateX('+position(lambda,false)+'px)'
 const x=170-(2*n-1)*5
 put('chain',art(times(2*n-1,i=>group(x+i*10,0,i%2?line(0,34,10,19,'#284969',2):line(0,19,10,34,azure,2)+line(4,17,14,32,azure,2)))+[[don,donors,x-28,'#0079df'],[acc,acceptors,368-x,'#c34f94']].map(([v,list,a,c])=>group(a,0,rect(-27,12,54,29,c,11)+txt(0,31,list[v]===list[0]?'H':list[v]))).join(''),52))
 document.querySelectorAll('.stickers').forEach((row,i)=>row.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',b.classList.toggle('on',j===(i?acc:don)))))
 if(delta<=6&&level===1&&!ok)toast('波长对上了，还要在两端都贴上基团。')
 if(ok)win(['共轭链变长，吸收峰红移。吸收蓝光，溶液呈橙色。','给受体推拉配合共轭链，模型发光峰落在蓝光区。','吸收深红光的染料，透射色反而偏青。'][level])
 else if(won)resetWin()
}
function infrared(){
 put('play',`<small>点试剂换配体，让蓝峰追上红色虚线。</small><div class="stage" id="metalStage"></div><div class="bottles">${['游离 CO','PF₃','PPh₃','PMe₃'].map((s,i)=>btn(art(rect(12,1,24,12,'#425276')+rect(15,13,18,7,'#b5d7ea')+rect(4,19,40,46,'#ddecfc',9)+rect(7,31,34,31,['#41cbd5','#ac8af9','#ffb43f','#fa7291'][i])+rect(10,24,4,32,'#ffffffbb'),70,48)+s+'<small>'+['2143','强吸电子','普通','强给电子'][i]+'</small>','ligand('+i+')')).join('')}</div>
 <div class="spread chart"><b id="wave"></b><strong style="color:#e14755">现场 1890 cm⁻¹</strong></div>${spectrumPlot(true)}<small>同系列模拟峰 · 仅凭峰位不能唯一鉴定配体</small>`)
 ligand(0)
}
function ligand(i){
 const nu=[2143,2090,1970,1890][i]
 put('wave',nu+' cm⁻¹')
 $('peak').style.transform='translateX('+position(nu,true)+'px)'
 document.querySelectorAll('.bottles button').forEach((b,j)=>b.classList.toggle('on',i===j))
 put('metalStage',art((i?sphere(62,70,32)+txt(62,76,'M')+line(94,70,192,70,'#c2eaff',4)+path('M68 34Q139 -8 213 34L196 32M213 34L206 19',ice,i*2):'')+line(221,70,270,70,'white',8-i*2)+sphere(214,70,24,true)+sphere(274,70,24)+txt(214,76,'C')+txt(274,76,'O')+txt(170,123,i?['','PF₃','PPh₃','PMe₃'][i]+'　d → π*　反馈 '+'▰'.repeat(i):'游离 CO · 未配位')))
 if(i===3)win('给电子配体增强金属反馈，C–O 变弱，伸缩峰红移。')
 else if(won)resetWin()
}
function cloud(v){
 const t=.5+.5*Math.tanh(v*2.7)
 return rings+times(10,i=>{
 const x=66+i%5*52,y=i<5?-1:1,a=Math.abs(i%5-2)
 return group(x,72+y*(18+17*t),`<ellipse rx="${27-t*6}" ry="${15+t*12}" opacity="${.3+.7*((1-t)*(1-a/2)+t*a/2)}" fill="url(#glow)"/>`)
 })
}
function scope(){
 put('play',`<small>调到正样品偏压，再点最亮的边缘热点。</small><div id="scope" class="stage"></div>
 <div class="spread dial"><b>−2.0 V</b><input type="range" aria-label="样品偏压" id="bias" min="-2" max="2" step=".05" value="-1" oninput="bias=+this.value;scan()"><b>+2.0 V</b></div><div class="knobs"><div id="knob" role="slider" aria-label="旋转样品偏压" aria-valuemin="-2" aria-valuemax="2" tabindex="0"><i></i></div><div><div class="readout" id="scan"></div><small>左右拖动旋钮，寻找空态</small></div></div><small>模拟共振图 · 负偏压探占据态，正偏压探空态</small>`)
 const dial=$('knob')
 function tune(value){
  $('bias').value=value
  bias=+$('bias').value
  scan()
 }
 dial.onpointerdown=e=>{
  dial.setPointerCapture(e.pointerId)
  const initial=bias,origin=e.clientX
  dial.onpointermove=m=>tune(initial+(m.clientX-origin)/28)
 }
 dial.onlostpointercapture=()=>dial.onpointermove=null
 dial.onkeydown=e=>{
  if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault()
   tune(bias+(['ArrowRight','ArrowUp'].includes(e.key)?.1:-.1))
  }
 }
 scan()
}
function scan(){
 $('knob').setAttribute('aria-valuenow',bias)
 $('knob').style.transform='rotate('+bias*65+'deg)'
 if(won&&bias<=0)resetWin()
 $('toast').hidden=true
 put('scope',art(stars+group(0,28,cloud(bias))+times(4,i=>`<circle role="button" tabindex="0" aria-label="边缘热点 ${i+1}" cx="${i%2?274:66}" cy="${100+(i<2?-1:1)*(18+17*(.5+.5*Math.tanh(bias*2.7)))}" r="23" class="hot" onclick="spot()" onkeydown="if(event.key==='Enter')spot()"/>`),200))
 put('scan',(bias>0?'+':'')+bias.toFixed(2)+' V　'+(bias>0?'LUMO · 空态':bias<0?'HOMO · 占据态':'零偏压'))
}
function spot(){if(bias<=0)return toast('旋钮向右滑，先进入正偏压。');win('正样品偏压探测空态，亮度反映局域态密度线索。')}
function cell(){
 put('play',`<small>容量尽量高，停在 4.25 – 4.40 V 安全窗。</small><div class="stage" id="battery"></div><div class="spread chart"><b>截止电压</b><output id="volt"></output></div>
 <input type="range" id="charge" aria-label="截止电压" min="3.5" max="4.8" step=".01" value="3.5" oninput="voltage=+this.value;chargeCell()">
 <div class="spread"><small>3.50 V</small><small>4.80 V</small></div><button class="go" onclick="lockCell()">锁定安全电压</button><small>本关模拟阈值，仅用于教学。真实电池须按体系实测。</small>`)
 chargeCell()
}
function chargeCell(){
 if(won)resetWin()
 $('toast').hidden=true
 const gas=voltage>4.45,h=gas?39:6,x=20+(voltage-3.5)*140
 put('volt',voltage.toFixed(2)+' V')
 put('battery',art(rect(26,42,75,43,'#d4efff')+rect(101,54,6,19,'white')+rect(30,46,6+(voltage-3.5)*46,35,gas?'salmon':'#18dda0')+(gas?times(5,i=>`<circle class="gas" style="animation-delay:-${i*.23}s" cx="${39+i*12}" cy="40" r="4" fill="white"/>`):'')+txt(205,66,gas?'产气报警！':'监测中')+rect(125,116,21,85,'#24e29e70')+line(153,108,153,204,'#ff5367',3,'4 4')+txt(120,105,'HOMO 氧化红线 4.45 V')+line(13,200,220,200,'#8bbbe3')+path(`M12 193H${x-14}q14 -122 28 0H225`,ice,3)+path(`M233 159H265l8 -${h} 12 ${2*h} 9 -${h}H330`,gas?'salmon':ice,3)+txt(102,229,'氧化电流')+txt(280,229,'EPR'),248))
}
function lockCell(){if(voltage<4.25||voltage>4.4)return toast(voltage<4.25?'还能充一点，推入绿窗。':'电压偏高，往左收一点。');win('锁定 '+voltage.toFixed(2)+' V，避开了本模型的氧化产气区。')}
function diagram(i,j){
 const k=i===0?(j<6?0:j<8?1:j<12?2:3):i===1?(j<8?0:j<10?1:2):i===2?(j<6?0:j<12?1:2):i===3?(j<4?0:j<12?1:2):(j<5?0:j<10?1:2)
 const box=(x,t)=>rect(x,15,55,45,'#d9eaff',10)+txt(x+27,46,t)
 const bars=(a,b)=>txt(48,32,a)+rect(104,20,204,12,azure)+txt(48,69,b)+rect(104,58,150,12,'#22bda0')
 const [title,pic]=[
 [['液氧奔向强磁场',sphere(65,42,25)+txt(145,47,'O₂　→')+rect(206,16,46,53,'#f65b65')+rect(268,16,46,53,azure)+txt(229,48,'N')+txt(291,48,'S')],['振幅先相加',sphere(56,42,21)+txt(101,49,'+')+sphere(143,42,21)+txt(194,49,'→')+sphere(262,42,36)],['两个 π* 轨道各住一颗电子',txt(66,45,'O₂　π*')+box(130,'↑')+box(195,'↑')],['氮气 · 全部配对',txt(44,46,'N₂')+box(93,'↑↓')+box(162,'↑↓')+box(231,'↑↓')]],
 [['碳端 5σ 给电子',sphere(60,42,28)+txt(60,48,'M')+txt(147,47,'←　5σ')+line(218,43,273,43,azure,6)+sphere(216,43,24,true)+sphere(274,43,24)+txt(216,49,'C')+txt(274,49,'O')],['金属反馈',txt(170,50,'金属 dπ　⟶　CO 2π*')],['C–O 变软 · 波数降低',path('M30 70H62L86 10L108 70H300',azure,3)+path('M185 70L209 18L233 70','#fa6763',3)+txt(145,39,'→')]],
 [['参照改变 · 间隔不变',times(2,a=>group(90+150*a,0,rect(-48,4+a*12,96,5,azure)+rect(-48,40+a*12,96,5,'#22bda0')+txt(0,78,a?'5.1 eV':'4.8 eV')))],['环境不同 · 不宜直接相减',bars('电化学隙','光学隙')],['热辅助反向系间窜越',txt(170,48,'T₁　⟶　S₁　⟶　S₀ + 光')]],
 [['负偏压 · 占据态',group(15,-6,cloud(-2),.68)+txt(274,48,'− V')],['正偏压 · 空态',group(15,-6,cloud(2),.68)+txt(274,48,'+ V')],['XPS · 先排查整体充电',path('M28 72H94L120 14L146 72H290',azure,3)+path('M154 72L180 14L206 72',gold,3)+txt(254,32,'ΔE')]],
 [['氧化红线 · 警惕副反应',path('M22 69H100Q160 66 194 9L233 69H305',azure,3)+line(171,5,171,82,'salmon',3,'4 4')+txt(258,30,'HOMO')],['EPR · 自旋线索',path('M20 43H100L111 6L127 81L143 43H173L189 6L205 81L219 43H310',azure,3)],['加回与同位素示踪',txt(170,48,'¹³C 标记　⟶　¹³CO₂')]]
 ][i][k]
 put('diagram',`<div class="spread"><b>同步图解</b><small>${title}</small></div>${art(pic,88)}<small>第 ${j+1} 句　·　${short[i]}</small>`)
}
function currentContext(){if(tab===5)return English.context();if(tab===4)return target;return '['+['档案室','互动剧 · '+short[chapter],'播客 · '+short[episode]+' '+clock(+$('seek')?.value||0),titles[game]+' · '+tasks[game][level]][tab]+']'}

let speed=restore('speed',1),speaking=false,voiceIndex=0
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
function stopVoice(){speaking=false;if(window.speechSynthesis)speechSynthesis.cancel()}
function transport(active){
 const button=$('toggle')
 if(!button)return
 $('mini').textContent=active?'暂停':'播放'
 button.innerHTML=icon(active?'M7 5v14M17 5v14':'M6 3L21 12 6 21Z')
 button.setAttribute('aria-label',active?'暂停':'播放')
}
function stopAudio(){if($('player'))$('player').pause();stopVoice();transport(false)}
function skip(seconds){seekTo(Math.max(0,Math.min(vol.episodes[episode].duration,+$('seek').value+seconds)))}
const rates=[1,1.25,1.5,.75],rateText=()=>speed===1?'1.0×':speed+'×'
function playEpisode(i){listen(i);togglePlay()}
function listen(i){
 if($('player')){const old=$('player');old.onpause=old.ontimeupdate=old.onerror=old.onloadedmetadata=null}
 stopAudio();episode=i;save(vol.id+'episode',i)
 const ep=vol.episodes[i]
 put('studio',`<article class="playerCard"><div class="album"><img src="./icons/apple-touch-icon.png" alt=""><div>
 <div class="label">正在收听　/　EP 0${i+1}</div><h2>${vol.chapters[i][0]}</h2><small>老陈 × 小周 · 双人科学对谈</small></div></div>
 <audio id="player" preload="metadata" playsinline></audio>
 <input type="range" aria-label="播放进度" id="seek" min="0" max="${ep.duration}" step=".01" value="0" oninput="seekTo(+this.value)">
 <div class="spread" id="timer"></div>
 <div class="controls"><button aria-label="后退15秒" onclick="skip(-15)">↺ 15s</button><button id="toggle" onclick="togglePlay()"></button><button aria-label="快进15秒" onclick="skip(15)">15s ↻</button><button id="rate" aria-label="倍速" onclick="setRate(rates[(rates.indexOf(speed)+1)%4])">${rateText()}</button></div></article>
 <article id="diagram"></article>
 <div class="strip">${vol.episodes.map((e,j)=>btn(`<small>${tick('p',j)}0${j+1} · ${clock(Math.round(e.duration))}</small><strong>${short[j]}</strong>`,'playEpisode('+j+')',j===i)).join('')}</div>
 <div id="now" hidden class="spread"><button onclick="window.scrollTo(0,0)">↑ ${short[i]}</button><small id="elapsed"></small><button onclick="togglePlay()" id="mini"></button></div>
 <div id="fallback" hidden class="box">音频无法播放，可尝试 Web Speech 系统朗读，离线取决于本机语音。<button onclick="speakLine(voiceIndex)">朗读字幕</button></div>
 <div class="spread" style="margin:18px 0"><b>对话字幕 · 点句跳转</b><button onclick="opine()">本期提意见</button></div>
 ${ep.lines.map((s,j)=>`<button class="line" onclick="seekTo(${ep.times[j]});if($('player').paused&&!speaking)togglePlay()"><i>${j%2?'周':'陈'}</i><span><small>${j%2?'小周':'老陈'}　${clock(ep.times[j])}</small>${s}</span></button>`).join('')}`)
 transport(false);centerStrip('studio')
 const a=$('player')
 a.onloadedmetadata=()=>{a.playbackRate=speed;sync(a.currentTime)}
 a.ontimeupdate=()=>{if(!speaking)sync(a.currentTime)}
 a.onplay=()=>transport(true)
 a.onpause=()=>{if(!speaking)transport(false)}
 a.onerror=()=>$('fallback').hidden=false
 a.onended=()=>{mark('p'+i);const el=document.querySelector('#studio .strip .on small');if(!el.querySelector('em'))el.insertAdjacentHTML('afterbegin',tick('p',i));toast('本期已听完')}
 a.src=ep.url;sync(0);window.scrollTo(0,0)
}
window.addEventListener('scroll',()=>{
 if(tab===2&&$('now'))$('now').hidden=$('toggle').getBoundingClientRect().bottom>54
},{passive:true})
function sync(t){
 $('elapsed').textContent=clock(t)
 const ep=vol.episodes[episode],prev=voiceIndex
 $('seek').value=t;$('seek').style.setProperty('--at',100*t/ep.duration+'%');put('timer','<span>'+clock(t).padStart(5,'0')+'</span><span>'+clock(Math.round(ep.duration)).padStart(5,'0')+'</span>')
 voiceIndex=ep.times.reduce((n,x,i)=>t>=x?i:n,0)
 if(prev!==voiceIndex||!$('diagram').innerHTML)diagram(episode,voiceIndex)
 document.querySelectorAll('#studio .line').forEach((el,i)=>el.classList.toggle('active',i===voiceIndex))
 if(tab===2&&prev!==voiceIndex){
  const el=document.querySelector('#studio .line.active'),r=el.getBoundingClientRect()
  if(r.bottom>innerHeight-$('dock').offsetHeight-$('now').offsetHeight||r.top<$('diagram').getBoundingClientRect().bottom)
   el.scrollIntoView({block:'center',behavior:'smooth'})
 }
}
function seekTo(t){sync(t);if(speaking)speakLine(voiceIndex);else if(!$('player').error)$('player').currentTime=t}
function setRate(x){speed=x;$('rate').textContent=rateText();save('speed',x);$('player').playbackRate=x;if(speaking)speakLine(voiceIndex)}
async function togglePlay(){
 const a=$('player')
 if(speaking)return stopAudio()
 if(!a.paused)return a.pause()
 if(a.error)return speakLine(voiceIndex)
 try{a.playbackRate=speed;await a.play()}catch{if(a===$('player'))$('fallback').hidden=false}
}
let utterance
function speakLine(j){
 stopAudio()
 if(!window.speechSynthesis)return toast('系统朗读不可用，请阅读下方字幕')
 const ep=vol.episodes[episode]
 if(j>=ep.lines.length){mark('p'+episode);return}
 speaking=true;sync(ep.times[j]);transport(true)
 const u=utterance=new SpeechSynthesisUtterance(ep.lines[j])
 u.lang='zh-CN';u.rate=speed
 u.onend=()=>{if(speaking&&u===utterance)speakLine(j+1)}
 u.onerror=()=>{if(speaking&&u===utterance){stopAudio();toast('未能朗读，请检查中文语音包')}}
 speechSynthesis.speak(u)
}
const tags=['太难了/补基础','太浅了/上硬度','想加表征/案例','互动剧剧情','播客节奏','催更新卷','界面建议']
let notes=restore('notes',[]),target=''
function opine(){go(4,currentContext())}
function mailbox(ctx){
 target=ctx
 const draft=restore('draft'+ctx,{body:'',tags:ctx.includes('预留')?[5]:[]})
 put('mail',`<div class="label">CHEMNOIR / FEEDBACK</div><h1>意见箱</h1><div class="box"><b id="target"></b>
 <div class="row" id="tags" style="margin-top:14px">${tags.map((t,i)=>btn(t,'tagNote(this)',draft.tags.includes(i))).join('')}</div>
 <textarea rows="4" maxlength="1800" id="request" placeholder="哪里卡住了？希望下一版怎么改？" oninput="saveDraft()"></textarea>
 <button class="go" onclick="addNote()">保存并生成迭代单</button>
 <p class="note">意见仅保存在这台设备上。分享、复制或提交 Issue 后，可手动勾选已发。</p></div>
 <details><summary>配置 GitHub 仓库</summary><input type="url" id="repo" placeholder="https://github.com/用户名/仓库名"><button onclick="setRepo()">保存仓库</button><p>公开仓库的 Issue 人人可见，提交前请移除隐私信息。</p></details>
 <h2>历史意见</h2><div id="history"></div>`)
 $('target').textContent='当前关联 · '+ctx.slice(1,-1);$('request').value=draft.body;$('repo').value=restore('repo','');listNotes()
}
function tagNote(el){el.setAttribute('aria-pressed',el.classList.toggle('on'));saveDraft()}
function draftData(){return {body:$('request').value,tags:[...$('tags').children].flatMap((el,i)=>el.matches('.on')?[i]:[])}}
function saveDraft(){save('draft'+target,draftData())}
function addNote(){
 const d=draftData()
 if(!d.body.trim()&&!d.tags.length)return toast('请选择标签或填写意见')
 const next=[{...d,ctx:target,date:new Date().toLocaleString('zh-CN'),sent:false},...notes]
 if(!save('notes',next))return
 notes=next;save('draft'+target,{body:'',tags:[]});mailbox(target);$('history').scrollIntoView();toast('已保存在本机')
}
function ticket(n){return ['《物相侦探局》迭代单',n.ctx,n.date,'分类｜'+(n.tags.map(i=>tags[i]).join('、')||'其他'),'需求｜'+(n.body.trim()||n.tags.map(i=>tags[i]).join('、')),'验收｜复核科学口径，验证手机操作和离线可用性。'].join('\n')}
function listNotes(){
 put('history',notes.map((n,i)=>`<div class="box"><pre id="ticket${i}"></pre><div class="row"><button onclick="shareNote(${i})">微信/系统分享</button><button onclick="copyNote(${i})">复制迭代单</button><button onclick="issue(${i})">GitHub Issue ↗</button></div><div class="spread"><label><input type="checkbox" ${n.sent?'checked':''} onchange="notes[${i}].sent=this.checked;save('notes',notes)"> 已发给团队</label><button onclick="deleteNote(${i})">删除</button></div></div>`).join('')||'<p>暂无记录。保存后可通过微信/系统分享、复制迭代单或提交 GitHub Issue。</p>')
 notes.forEach((n,i)=>$('ticket'+i).textContent=ticket(n))
}
function deleteNote(i){if(confirm('删除这条本机意见？')){notes.splice(i,1);save('notes',notes);listNotes()}}
async function copyNote(i){
 try{await navigator.clipboard.writeText(ticket(notes[i]))}
 catch{
  const range=document.createRange();range.selectNodeContents($('ticket'+i))
  const sel=getSelection();sel.removeAllRanges();sel.addRange(range)
  try{if(!document.execCommand('copy'))throw Error()}catch{return toast('已选中迭代单，请长按复制')}
 }
 toast('迭代单已复制')
}
async function shareNote(i){
 if(!navigator.share)return copyNote(i)
 try{await navigator.share({title:'物相侦探局迭代单',text:ticket(notes[i])})}catch(e){if(e.name!=='AbortError')copyNote(i)}
}
function setRepo(){
 const url=$('repo').value.trim().replace(/\/$/,'').replace(/\.git$/,'')
 if(!/^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/.test(url)||/\/\.{1,2}$/.test(url))return toast('请填写完整 GitHub 仓库网址')
 if(save('repo',url))toast('已保存仓库')
}
function issue(i){
 const url=restore('repo','')
 if(!url){$('repo').parentNode.open=true;$('repo').focus();return toast('请先配置仓库')}
 const n=notes[i]
 window.open(url+'/issues/new?'+new URLSearchParams({title:n.ctx+' '+(n.tags.map(j=>tags[j]).join(' ')||'改进建议'),body:ticket(n)}),'_blank','noopener')
}
go(0)
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 const sw=navigator.serviceWorker
 let active=!!sw.controller
 sw.addEventListener('controllerchange',()=>{if(active)location.reload();active=true})
 sw.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
  function check(){if(reg.installing)reg.installing.addEventListener('statechange',e=>{if(e.target.state==='redundant')$('status').textContent='缓存失败 · 请联网重试'})}
  check();reg.addEventListener('updatefound',check)
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&navigator.onLine)reg.update().catch(()=>{})})
  return sw.ready
 }).then(()=>{$('status').textContent='离线就绪'}).catch(()=>$('status').textContent='缓存失败 · 请联网重试')
}else $('status').textContent='离线安装需要 HTTPS'
