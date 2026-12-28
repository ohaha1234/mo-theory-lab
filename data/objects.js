// Positions use the same 360 × 230 drawing coordinates as scene-diagrams.js.
const atlas=[
 ['tesla_in','Model Y 车内',`58 158|steering wheel|ˈstɪrɪŋ wiːl|方向盘|Can you adjust the steering wheel?
224 112|touchscreen|ˈtʌtʃskriːn|中控触摸屏|Tap the map to start navigation.|Open Controls on the touchscreen.
31 112|turn signal|ˈtɝːn ˌsɪɡnəl|转向灯拨杆|Signal left before you turn.|Put your right turn signal on.
99 83|windshield wiper|ˈwɪndʃiːld ˌwaɪpɚ|雨刮器|Set the wipers to auto.
213 28|rearview mirror|ˈrɪrˌvjuː ˈmɪrɚ|车内后视镜|Adjust the rearview mirror.
280 56|windshield|ˈwɪndʃiːld|前挡风玻璃|The windshield is fogging up.
212 190|wireless charging pad|ˈwaɪɚləs ˈtʃɑrdʒɪŋ pæd|无线充电板|Place your phone on the charging pad.
315 151|glove compartment|ɡlʌv kəmˈpɑrtmənt|手套箱|Open the glove compartment.
109 211|accelerator pedal|əkˈseləreɪtɚ ˈpedəl|加速踏板|Ease off the accelerator.
281 107|dashboard|ˈdæʃbɔrd|仪表台|There's a white strip across the dashboard.`],
 ['road_out','车外道路与交通',`79 82|overpass|ˈoʊvɚpæs|立交桥|Go under the overpass.
212 83|pedestrian bridge|pəˈdestriən brɪdʒ|人行天桥|Take the pedestrian bridge across.
142 109|tunnel|ˈtʌnəl|隧道|Stay in this lane through the tunnel.
229 147|exit ramp|ˈeɡzɪt ræmp|出口匝道|Take the next exit ramp.
128 162|lane|leɪn|车道|Stay in the left lane.
191 207|solid line|ˈsɑlɪd laɪn|实线|Don't cross the solid line.
55 136|traffic light|ˈtræfɪk laɪt|红绿灯|Turn right at the traffic light.
292 181|roundabout|ˈraʊndəbaʊt|环岛|Take the second exit at the roundabout.
326 32|high-rise|ˈhaɪ raɪz|高层建筑|Use that high-rise as a landmark.
73 202|crosswalk|ˈkrɔswɔk|斑马线|Wait at the curb by the crosswalk.`],
 ['apparel','商场与服装店',`76 24|storefront|ˈstɔrfrʌnt|店面与招牌|Meet me by the storefront.
39 86|mannequin|ˈmænəkɪn|橱窗模特|Do you have the jacket on the mannequin?
98 87|clothing rack|ˈkloʊðɪŋ ræk|挂衣杆|Is everything on this rack on sale?
154 93|hanger|ˈhæŋɚ|衣架|Could I get another hanger?
211 67|fitting room|ˈfɪtɪŋ ruːm|试衣间|Can I try this on?
281 87|collar|ˈkɑlɚ|领口|The collar feels a little tight.
341 156|cuff|kʌf|袖口|Can you shorten the cuffs?
269 185|care label|ker ˈleɪbəl|洗护标签|Check the care label before washing.|What fabric is this?
321 47|size tag|saɪz tæɡ|尺码标|The size tag says medium.
170 175|checkout counter|ˈtʃekaʊt ˈkaʊntɚ|收银台|Can I pay at the checkout counter?`],
 ['grocery','Costco 与超市',`45 48|produce section|ˈproʊduːs ˈsekʃən|生鲜蔬果区|Where’s the produce section?
140 78|endcap|ˈendkæp|货架端头|Look on the endcap.
213 35|BOGO|ˈboʊɡoʊ|买一赠一类促销|Is it buy one, get one free?
315 115|rain check|reɪn tʃek|缺货保价凭证|Can I get a rain check?
194 128|unit price|ˈjuːnɪt praɪs|单位价格|Compare the unit price per ounce.
53 115|bananas|bəˈnænəz|香蕉；离谱的|Buying bananas at this price is bananas!
99 177|shopping cart|ˈʃɑpɪŋ kɑrt|购物车|Can I leave my cart here?
250 192|checkout lane|ˈtʃekaʊt leɪn|结账通道|Is this checkout lane open?
328 177|card reader|kɑrd ˈriːdɚ|刷卡机|Tap your card on the reader.
273 83|scale|skeɪl|电子秤|Put the bag on the scale.`],
 ['office','办公室与会议室',`62 55|whiteboard|ˈwaɪtbɔrd|白板|Let’s map out the dependencies on the whiteboard.
170 32|projector|prəˈdʒektɚ|投影仪|Can you connect to the projector?
265 66|projection screen|prəˈdʒekʃən skriːn|投影幕布|Could you pull down the screen?
114 139|laptop|ˈlæptɑp|笔记本电脑|Let me share my screen.
184 161|speakerphone|ˈspiːkɚfoʊn|会议电话|You’re on speakerphone.
287 177|conference table|ˈkɑnfərəns ˈteɪbəl|会议桌|Let’s table this for now.
44 190|swivel chair|ˈswɪvəl tʃer|转椅|Pull up a chair.
325 116|power outlet|ˈpaʊɚ ˈaʊtlet|电源插座|Is there a power outlet nearby?
224 122|notepad|ˈnoʊtpæd|便笺本|I’ll jot down the action items.
33 109|marker|ˈmɑrkɚ|白板笔|Do we have a dry-erase marker?`],
 ['lab','化学与材料实验室',`55 38|fume hood|fjuːm hʊd|通风橱|Is the fume hood in use?
170 79|glovebox|ˈɡlʌvbɑks|手套箱|Who booked the glovebox?
287 118|Raman spectrometer|ˈrɑmən spekˈtrɑmətɚ|拉曼光谱仪|Is the Raman spectrometer calibrated?
50 115|quench|kwentʃ|淬灭反应|How did you quench the reaction?
125 41|backfill|ˈbækfɪl|回填气体|Did you backfill with argon?
309 47|deconvolution|ˌdiːkɑnvəˈluːʃən|解卷积|What response function did you use for deconvolution?
103 179|beaker|ˈbiːkɚ|烧杯|Pass me the clean beaker.
172 171|sample vial|ˈsæmpəl ˈvaɪəl|样品瓶|Label each sample vial.
235 196|pipette|paɪˈpet|移液管|Has this pipette been calibrated?
28 189|hot plate|hɑt pleɪt|加热板|Is the hot plate still on?`],
 ['airport','机场与差旅',`42 32|terminal|ˈtɝmənəl|航站楼|Which terminal do we fly out of?
135 52|boarding gate|ˈbɔrdɪŋ ɡeɪt|登机口|Has the boarding gate changed?
300 32|overhead bin|ˌoʊvɚˈhed bɪn|头顶行李舱|Will this fit in the overhead bin?
216 76|customs|ˈkʌstəmz|海关|Do I need to go through customs here?
54 91|departures board|dɪˈpɑrtʃɚz bɔrd|出发航班屏|Check the departures board.
132 151|boarding pass|ˈbɔrdɪŋ pæs|登机牌|Can I use a mobile boarding pass?
221 164|baggage carousel|ˈbæɡɪdʒ ˌkærəˈsel|行李转盘|Which carousel is for our flight?
64 188|carry-on|ˈkæri ɑn|随身行李|Is this small enough for a carry-on?
289 134|aisle seat|aɪl siːt|靠过道座位|Could I get an aisle seat?
335 196|seat belt|siːt belt|安全带|Please fasten your seat belt.`],
 ['cafe','餐厅与咖啡馆',`53 49|menu board|ˈmenjuː bɔrd|菜单牌|Can I get a small latte?
167 82|espresso machine|eˈspresoʊ məˈʃiːn|意式咖啡机|Could I get an extra shot?
295 55|pickup counter|ˈpɪkʌp ˈkaʊntɚ|取餐台|Where do I pick up my order?
316 159|check|tʃek|账单|Could we get separate checks?
79 184|fork|fɔrk|餐叉|Could I have a clean fork?
180 184|knife|naɪf|餐刀|Could I get a steak knife?
236 139|to-go box|tə ɡoʊ bɑks|打包盒|Can I get a to-go box?
38 134|napkin|ˈnæpkɪn|餐巾|Could we get more napkins?
247 198|coffee mug|ˈkɔfi mʌɡ|咖啡杯|Can I get that in a mug?
129 150|plate|pleɪt|餐盘|Could we get an extra plate?`]
].map(([id,name,rows])=>({id,name,items:rows.split('\n').map((s,j)=>{
 const [xy,word,ipa,zh,line,extra]=s.split('|')
 return {id:'atlas-'+id+'-'+j,xy:xy.split(' ').map(Number),word,ipa,zh,line,extra,source:1,label:name,tip:zh+(extra?' · '+extra:'')}
})}))
