from pathlib import Path
s=Path('.check/orig').read_text()
def sub(a,b):
 global s
 assert a in s,a
 s=s.replace(a,b)
def splice(a,b,v):
 global s
 i=s.index(a);s=s[:i]+v+s[s.index(b,i):]
splice('<style>','<link rel="stylesheet"','')
for a,b in zip(['#10283c','#3658c6','#00887d','#253956','#00796e','#254bcc83','#008b8087','正在准备离线包'],['#F5F5F7','#0284C7','#EA580C','#0F172A','#EA580C','#0284C786','#EA580C88','在线']):sub(a,b)
sub('<p></p></dialog>','<p></p><div class="formula"></div></dialog>')
splice('function openPage','function learn',"""function openPage(i){
 page=i===0?2:i
 put('nav',[3,1,2].map((n,j)=>btn(['🎮 光谱破案','🧪 轨道实验台','🔬 表征速查 & 路线'][j],'openPage('+n+')',page===n)).join(''))
 if(page===3)game()
 if(page===1)play()
 if(page===2){matrix();if(i===0)$('route').open=true}
 window.scrollTo(0,0)
}
""")
sub("function learn(){put('view'","function learn(){put('course'")
sub('if(!page&&$("cloud")','if($("cloud")')
splice('function palette()', "put('bench','<div class=\"row", """function palette(){openPage(1);$('palette').scrollIntoView()}
function play(){
 put('view',`<article id="bench"></article><article id="palette"><h2>共轭链长 & 颜色调色板</h2><div id="colors"></div></article>`)
 renderMol();colors();spectrum()
}
function renderMol(){
""")
sub("""put('bench','<div class="row">""","""put('bench','<h2>双原子 MO 耦合实验台</h2><div class="molecules">""")
sub("function choose(i){mol=i;play()}","function choose(i){mol=i;renderMol()}")
sub("function colors(){put('bench'","function colors(){put('colors'")
sub("""<div id="model"></div>""","""<div id="model"></div>""")
# Reuse the phase demonstrator independently of molecule-specific ground states.
sub("""<div id="ground"></div>""","""<div id="ground"></div><h3>侧向 p 轨道 · 相位示意</h3><div id="ph"></div><canvas id="cloud" aria-label="拖动旋转轨道"></canvas><small id="caption"></small>""")
sub('ground();mix()}','ground();mix();wave(phase)}')
splice('function select(', "function matrix()", """function pills(id,arr){
 return '<div class="strip"><input type="hidden" id="'+id+'" value="0">'+tabs(arr,0,id==='how'?'method':'question')+'</div>'
}
function method(i){$('how').value=i;filterM()}
function question(i){$('ask').value=i;filterM()}
""")
sub("select('","pills('")
sub('<div class="row"><label>想知道　','<div>想知道')
sub("</label><label>表征手段　","表征手段")
sub("</label>'+btn('清空筛选'","'+btn('清空筛选'")
sub("""<div id="matches" class="grid"></div>');filterM()}""","""<div id="matches" class="grid"></div>')
 $('view').insertAdjacentHTML('afterbegin','<details id="route" ontoggle="if(this.open)wave(phase)"><summary>四阶学习路线 · 4 个应用案例</summary><div id="course"></div></details>')
 learn();filterM()}
""")
sub("b=num('how');","""b=num('how');
 for(const id of ['ask','how'])$(id).parentNode.querySelectorAll('button').forEach((el,i)=>{
  el.setAttribute('aria-pressed',el.classList.toggle('on',i===num(id)))
 })
 """)
splice('<select id="fc"', '</label><div id="cvRead"',"""<input id="fc" type="hidden" value="4.8"></label><div id="refs"></div><label>""")
sub('<label></label>','')
sub(" put('oxV'", """ put('refs',[4.8,5.1].map(v=>btn(v+' eV',"$('fc').value="+v+";cvCalc()",v===c)).join(''))
 put('oxV'""")
splice("head('MYSTERY FILES", "tabs(cases", """'<div class="cases">'+""")
splice("(state[j].done?", "score>=80", """(state[j].done?(state[j].a===cases[j][4]?'✓':'×'):'')+'案件 '+(j+1)),ci,'caseGo')+'</div><div class="spread rank"><small>每案 20 分 · 答错 0 分 · 可重练</small><b>'+(""")
sub('class="ey">CASE','class="ey">CASE')
sub("let fig=['',","""let fig=[svg(108,line(60,76,420,76)+[0,1].map(j=>txt(144+192*j,38,'↑')+line(86+192*j,48,202+192*j,48,blue,4)+txt(144+192*j,98,'未成对电子 '+(j+1))).join('')),""")
sub("波数 / cm⁻¹'),'',","波数 / cm⁻¹'),svg(86,txt(95,50,'CO')+line(132,44,344,44,blue,3)+txt(240,30,'移除 5σ 电子')+txt(343,49,'❯')+txt(392,50,'CO⁺')),")
sub("fig+hints.slice(0,x.h).map(well).join('')","fig+(x.h?'<details open><summary>已解锁线索</summary>'+hints.slice(0,x.h).map(well).join('')+'</details>':'')")
sub("解锁提示 ","查看线索 ")
sub(":'下一案 →'",":'进入下一案 →'")
sub('function submitCase(){if(state[ci].a>=0)state[ci].done=true;game()}',"""function submitCase(){if(state[ci].a>=0)state[ci].done=true;game();document.querySelector('.answer.ok').scrollIntoView({block:'center'})}""")
Path('index.html').write_text(s)
s=Path('.check/origjs').read_text()
sub('M3 7V4h7l2 3h9v13H3ZM3 10h18m-12 4h6','M3 10L12 2l9 8v11h-6v-7H9v7H3Z')
sub("'档案室','小说','播客','实验破案'","'首页','小说','播客','玩实验'")
sub("if(!$('view').children.length)openPage(0);else if($('cloud'))wave(phase)","openPage(3)")
splice(' const cards=', ' <details><summary>在 iPhone',""" const icons=[paths[1],'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10','M2 13h4l3-9 5 16 3-10 2 3h3','M14 2L4 14h7l-1 8 10-12h-7Z',paths[3]]
 const shelf=seasons.map((s,i)=>`<div class="volume ${s.chapters?'unlocked':''}">
 <i>${icon(icons[i])}</i><div><b>${serial(s)} · ${[s.book,'晶体结构与能带','表征手段进阶','电化学材料理论','电化学新材料探索'][i]||s.name}</b><small>${s.topics||s.name}</small></div>
 ${s.chapters?`<button onclick="activate(${i},1)">已解锁 · 立即进入</button>`:`<button onclick="go(4,'[预留专题·${serial(s)} ${s.name}]')">🔥 催更</button>`}</div>`).join('')
 const counts=['r','p'].map(k=>vol.chapters.filter((_,j)=>completed[vol.id+k+j]).length)
 counts.push(state.filter((x,i)=>x.done&&x.a===cases[i][4]).length)
 put('room',`<div class="cover">
 <svg class="atom" viewBox="-100 -100 200 200" aria-hidden="true">
 <defs><radialGradient id="halo"><stop stop-color="#70dbff" stop-opacity=".9"/><stop offset="1" stop-color="#4eb8ff" stop-opacity="0"/></radialGradient></defs>
 <circle r="70" fill="url(#halo)"/><circle r="8" fill="white"/>
 ${[-35,25,85].map((a,j)=>`<g transform="rotate(${a})"><ellipse rx="86" ry="31"/><circle cx="${j?-86:86}" r="4" fill="#c4efff"/></g>`).join('')}</svg>
 <div class="label">CHEMNOIR LAB　 /　 卷一</div><h1>${vol.book}</h1><div>${vol.name}</div>
 <div class="actions"><button onclick="go(1)">📖 读悬疑小说</button><button onclick="go(3)">🎮 开始光谱破案</button></div></div>
 <div class="box progress"><div class="spread"><b>学习进度</b><small>已完成 ${done}/${count} 项</small></div><progress value="${done}" max="${count}"></progress>
 <div class="quick">${['小说','播客','破案'].map((t,i)=>`<button onclick="go(${i+1})">${icon(i===2?icons[2]:paths[i+1])}${t}<small>${counts[i]} / 5</small></button>`).join('')}</div></div>
 <div class="spread"><h2>五卷书架</h2><small>已解锁 ${opened.length} 卷</small></div>${shelf}
""")
sub('离线包已就绪','离线就绪')
splice('function chooser','function changeChapter',"""function icon(path){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'}
const short=['液氧磁针','碳端之吻','午夜蓝光','针尖花纹','伏安暗语']
const tick=(k,j)=>completed[vol.id+k+j]?'<em>✓</em> ':''
function chooser(i){
 return '<div class="strip">'+vol.chapters.map(([t],j)=>btn(tick('r',j)+'第'+(j+1)+'章 '+(short[j]||t),'changeChapter('+j+')',i===j)).join('')+'</div>'
}
function centerStrip(id){
 const item=document.querySelector('#'+id+' .strip .on')
 if(item)item.parentElement.scrollLeft=item.offsetLeft-(item.parentElement.clientWidth-item.offsetWidth)/2
}
""")
splice('chooser(i)+',' <div id="story"',r"""chooser(i)+`<article class="paper"><div class="label">${vol.book}　/　第 ${i+1} 章</div>
 <h1>${title}</h1><small>${place}　 ·　约 ${Math.ceil(body.length/400)} 分钟读完</small>
 <div class="terms">本章术语　${[...new Set([...body.matchAll(/【(.*?)】/g)].map(m=>m[1]))].slice(0,3).map(t=>'<button class="term" onclick="memoryCard(this.textContent)">'+t+'</button>').join(' ')}</div>
""")
sub('<div class="row"><button class="go" onclick="finishChapter()', '</article><div class="box links"><h2>下一站</h2><button class="go" onclick="finishChapter()')
sub('听本章配套播客','听本章播客')
sub('提意见</button></div>`)','''提意见</button></div>
 <div class="tools"><button onclick="changeChapter(${i-1})" ${i?'':'disabled'}>上一章</button><button onclick="font(-1)">A−</button><button onclick="font(1)">A+</button><button aria-label="切换夜读" onclick="toggleNight(this)">${night?'☀️':'🌙'}</button><button onclick="changeChapter(${i+1})" ${i+1<vol.chapters.length?'':'disabled'}>下一章</button></div>`)
 centerStrip('reader')''')
sub("night?'日间':'夜读'","night?'☀️':'🌙'")
sub("sheet.showModal()", """sheet.querySelector('.formula').textContent=({AO:'概率密度 = |ψ|²',LCAO:'ψ = Σ cᵢφᵢ',节面:'ψ = 0',CV:'先确认参比，再读起始电位',激子结合能:'同体系估算 · 输运隙 − 光学隙',HOMO:'已占据轨道中能量最高',LUMO:'空轨道中能量最低','π*':'反相组合 · 多一个核间节面'})[t]||'记忆锚点 · '+glossary[t].split('。')[0];sheet.showModal()""")
sub("openPage(2);$('how').value=[0,0,3,4,6][i];filterM()","openPage(2);method([0,0,3,4,6][i]);$('matches').scrollIntoView()")
sub("if(i===2)$('cvRead').closest('details').open=true","if(i===2){const cv=$('cvRead').closest('details');cv.open=true;cv.scrollIntoView()}")
splice("function stopAudio", "function listen", """function transport(active){
 const button=$('toggle')
 if(!button)return
 button.innerHTML=icon(active?'M7 5v14M17 5v14':'M6 3L21 12 6 21Z')
 button.setAttribute('aria-label',active?'暂停':'播放')
}
function stopAudio(){if($('player'))$('player').pause();stopVoice();transport(false)}
function skip(seconds){seekTo(Math.max(0,Math.min(vol.episodes[episode].duration,+$('seek').value+seconds)))}
const rates=[1,1.25,1.5,.75],rateText=()=>speed===1?'1.0×':speed+'×'
function playEpisode(i){listen(i);togglePlay()}
""")
splice("put('studio',chooser", ' <audio id=',"""put('studio',`<article class="playerCard"><div class="album"><img src="./icons/apple-touch-icon.png" alt=""><div>
 <div class="label">正在收听　/　EP 0${i+1}</div><h2>${vol.chapters[i][0]}</h2><small>老陈 × 小周 · 双人科学对谈</small></div></div>
""")
splice(' <div class="spread"><button id="toggle"', ' <div id="fallback"',""" <div class="spread" id="timer"></div>
 <div class="controls"><button aria-label="后退15秒" onclick="skip(-15)">↺ 15s</button><button id="toggle" onclick="togglePlay()"></button><button aria-label="快进15秒" onclick="skip(15)">15s ↻</button><button id="rate" aria-label="倍速" onclick="setRate(rates[(rates.indexOf(speed)+1)%4])">${rateText()}</button></div></article>
 <div class="spread"><h2>全部剧集</h2><small>共 ${vol.episodes.length} 期</small></div>
 <div class="strip">${vol.episodes.map((e,j)=>btn(`<small>${tick('p',j)}${j===i?'▮▥▮ ':''}0${j+1}　${clock(Math.round(e.duration))}</small>${short[j]}`,'playEpisode('+j+')',j===i)).join('')}</div>
""")
sub('双人字幕 · 点句跳转','对话字幕 · 点句跳转')
sub("<b>${j%2?'小周':'老陈'}<br><small>${clock(ep.times[j])}</small></b>${s}", """<i>${j%2?'周':'陈'}</i><span><small>${j%2?'小周':'老陈'}　${clock(ep.times[j])}</small>${s}</span>""")
sub("const a=$('player')\n a.onloaded","transport(false);centerStrip('studio')\n const a=$('player')\n a.onloaded")
sub("$('toggle').textContent='Ⅱ 暂停'","transport(true)")
sub("$('toggle').textContent='▶ 播放'","transport(false)")
sub("$('toggle').textContent='停止朗读'","transport(true)")
sub("$('timer').textContent=clock(t)+' / '+clock(ep.duration)", """$('seek').style.setProperty('--at',100*t/ep.duration+'%');put('timer','<span>'+clock(t).padStart(5,'0')+'</span><span>'+clock(Math.round(ep.duration)).padStart(5,'0')+'</span>')""")
sub("document.querySelector('#studio .cover').getBoundingClientRect().bottom","$('mast').getBoundingClientRect().bottom")
sub("speed=x;save","speed=x;$('rate').textContent=rateText();save")
sub("想加表征或案例','小说剧情建议','播客节奏/口吻','催更新卷','界面/Bug","想加表征/案例','小说剧情','播客节奏','催更新卷','界面建议")
sub("($('how')?.selectedOptions[0]?.text||'')","($('route')?.open?'学习路线 · 第'+(stage+1)+'阶':$('how')?.parentNode.querySelector('.on')?.textContent||'')")
sub("target=ctx","target=ctx")
sub("$('target').textContent=ctx","$('target').textContent='当前关联 · '+ctx.slice(1,-1)")
sub('>系统分享</button>','>微信/系统分享</button>')
sub('还没有意见。','暂无记录。保存后可通过微信/系统分享、复制迭代单或提交 GitHub Issue。')
sub('● 离线就绪','离线就绪')
Path('app.js').write_text(s)
