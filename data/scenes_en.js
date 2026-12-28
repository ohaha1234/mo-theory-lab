const sceneNames=['Costco 超市','职场与汇报','材料实验室','机场差旅','餐厅社交','诊所与健身']
const lexicon=`produce|ˈproʊduːs|生鲜蔬果|熟词僻义|The produce is near the bakery.|名词重音在前，动词 pro-DUCE 才负责生产。
bananas|bəˈnænəz|疯了，离谱|双关|Buying bananas at this price is bananas!|前一串按磅称，后一个形容你的精神状态。
endcap|ˈendkæp|货架端头陈列区|零售|They put the kayak on the endcap.|抢到过道尽头的黄金位，不代表抢到最低价。
BOGO|ˈboʊɡoʊ|买一送一类优惠|缩写|Is this BOGO or just half off?|看小字，BOGO 50% off 是第二件半价。
unit price|ˈjuːnɪt praɪs|单位价格|比价|Check the unit price per ounce.|一盒和一箱，先让分母认识一下。
rain check|reɪn tʃek|缺货延期优惠凭证|熟词僻义|Can I get a rain check on the coffee?|在店里保留折扣，在饭局里保留友谊。
impulse buy|ˈɪmpʌls baɪ|冲动购物买来的东西|消费|The kayak was an impulse buy.|buy 在这里是名词，小票上的意外收获。
markdown|ˈmɑrkdaʊn|降价，减价幅度|零售|That's a steep markdown.|服装区里它和文本格式无关。
aisle|aɪl|货架间的过道|发音|It's in aisle nine.|中间的 s 不参与工作。
in bulk|ɪn bʌlk|大批量地|消费|We buy oats in bulk.|批量买入的前提是有地方放。
Can I take a rain check?|kən aɪ teɪk ə reɪn tʃek|能改天吗？|委婉拒绝|Dinner tonight? — Can I take a rain check?|真想再约就顺手补一个日期。
Is that per pound?|ɪz ðæt pər paʊnd|那是每磅的价格吗？|询价|Three dollars? Is that per pound?|先问单位，再决定惊喜还是惊吓。
That didn't ring up right.|ðæt ˈdɪdənt rɪŋ ʌp raɪt|这件扫出来的价不对。|结账|Excuse me. That didn't ring up right.|把问题留给收银机，别急着怪人。
I'm just browsing.|aɪm dʒʌst ˈbraʊzɪŋ|我随便看看。|社交|Thanks, I'm just browsing.|礼貌暂停导购的热情。
Can we split a case?|kən wi splɪt ə keɪs|咱俩分一箱吗？|拼购|That's a lot of pears. Can we split a case?|这里的 case 不需要律师。
So much for saving money.|soʊ mʌtʃ fər ˈseɪvɪŋ ˈmʌni|省钱计划泡汤了。|反讽|Another kayak? So much for saving money.|这一句通常出现在付款之后。

bandwidth|ˈbændwɪdθ|可支配精力|熟词僻义|I don't have the bandwidth this week.|路由器再快也救不了排满的日历。
table an idea|ˈteɪbəl ən aɪˈdiə|美式暂缓，英式提交讨论|熟词僻义|Why table an idea we can test today?|先看会场在哪边，再问何时讨论。
ballpark figure|ˈbɔlpɑrk ˈfɪɡjər|粗略估计|比喻|Give me a ballpark figure for beam time.|给数量级，别报到小数点后四位。
devil's advocate|ˈdevəlz ˈædvəkət|故意唱反调的人|辩论|Let me play devil's advocate.|先声明角色，免得同事以为你临阵倒戈。
scope creep|skoʊp kriːp|项目范围悄然膨胀|项目|One more control became scope creep.|每次只加一点，最后多出一篇论文。
take it offline|teɪk ɪt ˌɔfˈlaɪn|留到会后单聊|熟词僻义|Let's take it offline after lunch.|电脑不用关，其他人可以走了。
trade-off|ˈtreɪd ɔf|取舍|汇报|There's a trade-off between speed and precision.|点明牺牲了哪一项。
deliverable|dɪˈlɪvərəbəl|交付成果|项目|Is the raw file a deliverable?|明确交图还是交全套数据。
pushback|ˈpʊʃbæk|阻力，异议|沟通|Expect pushback on the budget.|有异议，未必已否决。
hard stop|hɑrd stɑp|必须结束的时间|熟词僻义|I have a hard stop at noon.|开会前说，比中途消失体面。
Let's table this.|lets ˈteɪbəl ðɪs|美式语境中先搁置。|跨文化|We're out of time. Let's table this.|在美国先收起来，英国同事可能正要打开文件。
What's the ask?|wʌts ði æsk|需要我具体做什么？|会议|I've read the brief. What's the ask?|ask 转成名词，直奔行动项。
I'll own that.|aɪl oʊn ðæt|这件事我负责。|承诺|Who checks the fit? I'll own that.|接下责任，也可能是认错。
Walk me through it.|wɔk mi θru ɪt|带我过一遍。|汇报|Start with the assumptions. Walk me through it.|从推理过程开始，别再念结论。
Can we park that?|kən wi pɑrk ðæt|这个先放一放？|控场|Interesting tangent. Can we park that?|给跑题的观点找个停车位。
I'll get back to you.|aɪl ɡet bæk tə ju|我稍后答复。|缓冲|Let me check. I'll get back to you.|加上 by Friday 才有时间承诺。

quench|kwentʃ|淬灭，终止|熟词僻义|Does oxygen quench the emission?|看宾语，反应停止和发光减弱是两回事。
backfill|ˈbækfɪl|回填气体|实操动词|We backfill with argon.|在招聘邮件里还能指补缺。
pull a vacuum|pʊl ə ˈvækjuəm|抽真空|实操动词|Can this pump pull a vacuum?|pull 的宾语不是泵。
aliquot|ˈælɪkwɑt|定量分取的一份|实验记录|Keep an aliquot for analysis.|写清体积，别让一份变成一瓶。
baseline drift|ˈbeɪslaɪn drɪft|基线漂移|谱图|The blank shows baseline drift.|空白也有故事时，先别忙着发文章。
peak deconvolution|piːk ˌdiːkɑnvəˈluːʃən|谱峰解卷积|谱图|How stable is the peak deconvolution?|日常常泛指分峰，严格反卷积还需响应模型。
hysteresis|ˌhɪstəˈriːsɪs|滞后，回滞|判据|The loop shows hysteresis.|有回线是观察，机制还得另证。
passivate|ˈpæsɪveɪt|使表面钝化|实操动词|Did you passivate the surface?|交代处理条件，比写表面变乖了好。
blank|blæŋk|空白样|熟词僻义|Run a blank first.|空白样也可能有信号。
residuals|rɪˈzɪdʒuəlz|残差|拟合|Plot the residuals against time.|小而有规律的残差也会告密。
It's within error.|ɪts wɪˈðɪn ˈerər|差异在误差范围内。|汇报|A tiny shift? It's within error.|顺手给出不确定度。
Run it in triplicate.|rʌn ɪt ɪn ˈtrɪplɪkət|做三份重复。|实验记录|For the control, run it in triplicate.|技术重复和独立样本要分开交代。
What's the limiting reagent?|wʌts ðə ˈlɪmɪtɪŋ riˈeɪdʒənt|限量试剂是什么？|双关|Another deadline. What's the limiting reagent? Sleep.|组会上答案也可能是睡眠。
The signal washed out.|ðə ˈsɪɡnəl wɑʃt aʊt|信号变得难以分辨。|谱图|After averaging, the signal washed out.|未必真的拿水洗过。
Let's call it a day.|lets kɔl ɪt ə deɪ|今天收工吧。|口语|The pump is down. Let's call it a day.|发表不了也可以下班。
That doesn't add up.|ðæt ˈdʌzənt æd ʌp|这个说不通。|质疑|A yield above 100 percent? That doesn't add up.|质疑结果，给人留余地。

layover|ˈleɪoʊvər|转机停留|差旅|A short layover makes me nervous.|通常是等下一班，时限看票规。
stopover|ˈstɑpoʊvər|途中较长停留|差旅|We planned a stopover in Seoul.|停下来逛座城，具体定义看航司。
red-eye|ˈred aɪ|过夜航班|熟词僻义|I took a red-eye to Boston.|票名已经预告了眼睛的颜色。
standby|ˈstændbaɪ|候补|票务|I'm on standby for the early flight.|登上名单不等于登上飞机。
bump|bʌmp|因超售等让旅客改乘|熟词僻义|Can they bump me from this flight?|被动常说 get bumped。
carry-on|ˈkæri ɑn|随身行李|行李|My carry-on fits under the seat.|连字符把动作装进了一只包。
through-check|θruː tʃek|行李直挂|行李|Can you through-check my bag?|再问入境时是否要提取。
connection|kəˈnekʃən|衔接航班|熟词僻义|I missed my connection.|机场里错过的多半不是人脉。
rebook|riːˈbʊk|改订|票务|Could you rebook me for tomorrow?|说清日期，尤其是午夜。
voucher|ˈvaʊtʃər|代金券|票务|Is this a meal voucher?|先看有效期和适用商户。
Is the gate still open?|ɪz ðə ɡeɪt stɪl ˈoʊpən|登机口还开着吗？|登机|I just landed. Is the gate still open?|起飞时间晚于关门时间。
Am I good to go?|æm aɪ ɡʊd tə ɡoʊ|我可以走了吗？|确认|You've scanned it. Am I good to go?|问手续是否办妥。
Can I gate-check this?|kən aɪ ɡeɪt tʃek ðɪs|能在登机口托运吗？|行李|The bins are full. Can I gate-check this?|记得问在哪里取回。
I'm cutting it close.|aɪm ˈkʌtɪŋ ɪt kloʊs|我的时间很紧。|口语|Boarding in ten. I'm cutting it close.|再晚一点就得练改签英语。
What brings you here?|wʌt brɪŋz ju hɪr|你这次来做什么？|寒暄|First time in town? What brings you here?|一般不用回答航班号。
Safe travels.|seɪf ˈtrævəlz|一路顺风。|告别|See you in May. Safe travels.|复数 travels 是惯用祝福。

half-caf|hæf kæf|一半普通一半脱咖啡因|点单|A half-caf latte, please.|要的是咖啡搭配，杯子照样装满。
light ice|laɪt aɪs|少冰|点单|Could I get light ice?|light 说的是分量。
acquired taste|əˈkwaɪərd teɪst|慢慢才欣赏得来的口味|委婉|Tonic coffee is an acquired taste.|配合表情，有时意味着请把水还我。
pick up the tab|pɪk ʌp ðə tæb|买单请客|熟词僻义|Let me pick up the tab.|浏览器标签页可以继续开着。
room|ruːm|杯里预留的空间|熟词僻义|Leave room for milk.|咖啡店问要不要 room，先别报房型。
on the side|ɑn ðə saɪd|另放一边|点单|Dressing on the side, please.|酱汁独立，决定权在你。
entrée|ˈɑntreɪ|美式主菜|跨文化|The entrée comes with soup.|换到法国菜单，位置会提前。
comp|kɑmp|免单，赠送|熟词僻义|We'll comp the dessert.|来自 complimentary，账单上应有体现。
corkage|ˈkɔrkɪdʒ|开瓶费|餐厅|Do you charge corkage?|自带酒之前问。
cold brew|koʊld bruː|冷萃咖啡|点单|I'll have a cold brew.|强调萃取方式，冰美式是另一单。
Let's split it.|lets splɪt ɪt|咱们平摊吧。|结账|Dinner was great. Let's split it.|各付各的可以问 separate checks。
I'll get the next one.|aɪl ɡet ðə nekst wʌn|下次我请。|社交|Thanks for lunch. I'll get the next one.|接受好意，顺便约了下次。
What are you having?|wʌt ər ju ˈhævɪŋ|你打算点什么？|寒暄|I'm torn. What are you having?|选择困难时把菜单变成谈资。
Could we get a box?|kʊd wi ɡet ə bɑks|能拿个打包盒吗？|打包|We're full. Could we get a box?|box 在这里有明确的使命。
I'm all set.|aɪm ɔl set|我不用了，谢谢。|委婉|More coffee? No thanks, I'm all set.|服务员不会等你宣布出发。
Make that two.|meɪk ðæt tuː|我也来一份。|点单|One espresso? Make that two.|总数变成二，别端来三杯。

OTC|ˌoʊ tiː ˈsiː|非处方的|缩写|Where's the OTC section?|over the counter 在药房里修饰药品。
deductible|dɪˈdʌktəbəl|免赔额|保险|Have I met my deductible?|常搭配 meet，关注累计金额。
DOMS|dɑmz|延迟性肌肉酸痛|缩写|We talked about DOMS after leg day.|全称 delayed onset muscle soreness。
copay|ˈkoʊpeɪ|定额自付费用|保险|What's my copay for this visit?|别和年度免赔额混成一笔。
referral|rɪˈfɜrəl|转诊，转诊单|就诊|Do I need a referral?|先问需不需要，再问找谁开。
in-network|ɪn ˈnetwɜrk|在保险合作网络内|熟词僻义|Is this clinic in-network?|这里查的是名单，连上 Wi-Fi 不算。
fill a prescription|fɪl ə prɪˈskrɪpʃən|按处方配药|熟词僻义|Can you fill a prescription here?|医生写，药房配。
spot|spɑt|训练时在旁保护|熟词僻义|Could you spot me?|举铁区里，对方通常没有让你找斑点。
rep|rep|一次重复动作|健身|One more rep.|一组 set 可以包含多个 rep。
range of motion|reɪndʒ əv ˈmoʊʃən|关节活动范围|训练|We measured range of motion.|这里的 range 不用报最大重量。
Are you using this?|ɑr ju ˈjuːzɪŋ ðɪs|这台器械你还用吗？|健身|Excuse me. Are you using this?|毛巾的主人可能还在附近。
Can I work in?|kən aɪ wɜrk ɪn|能和你轮着练吗？|健身|Between sets, can I work in?|健身房里的共享协议。
How many sets left?|haʊ ˈmeni sets left|还剩几组？|健身|No rush. How many sets left?|先加一句不着急，少一点催促感。
It comes and goes.|ɪt kʌmz ən ɡoʊz|时有时无。|描述|The ache? It comes and goes.|补上频率比反复说 sometimes 更清楚。
I'm here for a follow-up.|aɪm hɪr fər ə ˈfɑloʊ ʌp|我来复诊。|就诊|Good morning. I'm here for a follow-up.|作名词常带连字符。
Do you take walk-ins?|du ju teɪk ˈwɔk ɪnz|接受未预约来访吗？|前台|I haven't booked. Do you take walk-ins?|问是否接受临时来访，和步态无关。`.split('\n\n').map((s,i)=>s.split('\n').map((row,j)=>{
 const [word,ipa,zh,type,line,tip]=row.split('|')
 return {id:'s'+i+'-'+j,word,ipa,zh,type,line,tip,source:1,label:sceneNames[i],phrase:j>=10}
}))
