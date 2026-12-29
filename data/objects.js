// Positions are percentages from the top left of each 16:9 scene.
const atlas=[
 ['tesla_in','Model Y 车内',`24 63|steering wheel|ˈstɪrɪŋ wiːl|方向盘|Can you adjust the steering wheel?
50 57|touchscreen|ˈtʌtʃskriːn|中控触摸屏|Tap the map to start navigation.|Open Controls on the touchscreen.
16 56|turn signal|ˈtɝːn ˌsɪɡnəl|转向灯拨杆|Signal left before you turn.|Put your right turn signal on.
38 41|windshield wiper|ˈwɪndʃiːld ˌwaɪpɚ|雨刮器|Set the wipers to auto.
50 19|rearview mirror|ˈrɪrˌvjuː ˈmɪrɚ|车内后视镜|Adjust the rearview mirror.
72 27|windshield|ˈwɪndʃiːld|前挡风玻璃|The windshield is fogging up.
50 82|wireless charging pad|ˈwaɪɚləs ˈtʃɑrdʒɪŋ pæd|无线充电板|Place your phone on the charging pad.
76 68|glove compartment|ɡlʌv kəmˈpɑrtmənt|手套箱|Open the glove compartment.
39 89|accelerator pedal|əkˈseləreɪtɚ ˈpedəl|加速踏板|Ease off the accelerator.
77 57|dashboard|ˈdæʃbɔrd|仪表台|There's a white strip across the dashboard.`],
 ['road_out','车外道路与交通',`21 28|overpass|ˈoʊvɚpæs|立交桥|Go under the overpass.
80 30|pedestrian bridge|pəˈdestriən brɪdʒ|人行天桥|Take the pedestrian bridge across.
49 34|tunnel|ˈtʌnəl|隧道|Stay in this lane through the tunnel.
79 52|exit ramp|ˈeɡzɪt ræmp|出口匝道|Take the next exit ramp.
55 56|lane|leɪn|车道|Stay in the left lane.
64 65|solid line|ˈsɑlɪd laɪn|实线|Don't cross the solid line.
32 51|traffic light|ˈtræfɪk laɪt|红绿灯|Turn right at the traffic light.
78 85|roundabout|ˈraʊndəbaʊt|环岛|Take the second exit at the roundabout.
79 14|high-rise|ˈhaɪ raɪz|高层建筑|Use that high-rise as a landmark.
30 86|crosswalk|ˈkrɔswɔk|斑马线|Wait at the curb by the crosswalk.`],
 ['apparel','商场与服装店',`31 14|storefront|ˈstɔrfrʌnt|店面与招牌|Meet me by the storefront.
17 56|mannequin|ˈmænəkɪn|橱窗模特|Do you have the jacket on the mannequin?
31 52|clothing rack|ˈkloʊðɪŋ ræk|挂衣杆|Is everything on this rack on sale?
83 17|hanger|ˈhæŋɚ|衣架|Could I get another hanger?
44 56|fitting room|ˈfɪtɪŋ ruːm|试衣间|Can I try this on?
77 29|collar|ˈkɑlɚ|领口|The collar feels a little tight.
89 67|cuff|kʌf|袖口|Can you shorten the cuffs?
85 84|care label|ker ˈleɪbəl|洗护标签|Check the care label before washing.|What fabric is this?
83 26|size tag|saɪz tæɡ|尺码标|The size tag says medium.
54 79|checkout counter|ˈtʃekaʊt ˈkaʊntɚ|收银台|Can I pay at the checkout counter?`],
 ['grocery','Costco 与超市',`15 38|produce section|ˈproʊduːs ˈsekʃən|生鲜蔬果区|Where’s the produce section?
36 43|endcap|ˈendkæp|货架端头|Look on the endcap.
56 17|BOGO|ˈboʊɡoʊ|买一赠一类促销|Is it buy one, get one free?
89 56|rain check|reɪn tʃek|缺货保价凭证|Can I get a rain check?
57 43|unit price|ˈjuːnɪt praɪs|单位价格|Compare the unit price per ounce.
8 55|bananas|bəˈnænəz|香蕉；离谱的|Buying bananas at this price is bananas!
24 78|shopping cart|ˈʃɑpɪŋ kɑrt|购物车|Can I leave my cart here?
56 81|checkout lane|ˈtʃekaʊt leɪn|结账通道|Is this checkout lane open?
81 85|card reader|kɑrd ˈriːdɚ|刷卡机|Tap your card on the reader.
88 27|scale|skeɪl|电子秤|Put the bag on the scale.`],
 ['office','办公室与会议室',`30 35|whiteboard|ˈwaɪtbɔrd|白板|Let’s map out the dependencies on the whiteboard.
50 11|projector|prəˈdʒektɚ|投影仪|Can you connect to the projector?
76 35|projection screen|prəˈdʒekʃən skriːn|投影幕布|Could you pull down the screen?
41 63|laptop|ˈlæptɑp|笔记本电脑|Let me share my screen.
53 69|speakerphone|ˈspiːkɚfoʊn|会议电话|You’re on speakerphone.
66 81|conference table|ˈkɑnfərəns ˈteɪbəl|会议桌|Let’s table this for now.
21 79|swivel chair|ˈswɪvəl tʃer|转椅|Pull up a chair.
94 49|power outlet|ˈpaʊɚ ˈaʊtlet|电源插座|Is there a power outlet nearby?
60 76|notepad|ˈnoʊtpæd|便笺本|I’ll jot down the action items.
28 51|marker|ˈmɑrkɚ|白板笔|Do we have a dry-erase marker?`],
 ['lab','化学与材料实验室',`20 24|fume hood|fjuːm hʊd|通风橱|Is the fume hood in use?
55 31|glovebox|ˈɡlʌvbɑks|手套箱|Who booked the glovebox?
90 36|Raman spectrometer|ˈrɑmən spekˈtrɑmətɚ|拉曼光谱仪|Is the Raman spectrometer calibrated?
18 46|quench|kwentʃ|淬灭反应|How did you quench the reaction?
38 44|backfill|ˈbækfɪl|回填气体|Did you backfill with argon?
78 31|deconvolution|ˌdiːkɑnvəˈluːʃən|解卷积|What response function did you use for deconvolution?
31 77|beaker|ˈbiːkɚ|烧杯|Pass me the clean beaker.
47 78|sample vial|ˈsæmpəl ˈvaɪəl|样品瓶|Label each sample vial.
61 71|pipette|paɪˈpet|移液管|Has this pipette been calibrated?
19 86|hot plate|hɑt pleɪt|加热板|Is the hot plate still on?`],
 ['airport','机场与差旅',`16 16|terminal|ˈtɝmənəl|航站楼|Which terminal do we fly out of?
43 23|boarding gate|ˈbɔrdɪŋ ɡeɪt|登机口|Has the boarding gate changed?
83 17|overhead bin|ˌoʊvɚˈhed bɪn|头顶行李舱|Will this fit in the overhead bin?
30 56|customs|ˈkʌstəmz|海关|Do I need to go through customs here?
12 51|departures board|dɪˈpɑrtʃɚz bɔrd|出发航班屏|Check the departures board.
27 89|boarding pass|ˈbɔrdɪŋ pæs|登机牌|Can I use a mobile boarding pass?
55 77|baggage carousel|ˈbæɡɪdʒ ˌkærəˈsel|行李转盘|Which carousel is for our flight?
13 78|carry-on|ˈkæri ɑn|随身行李|Is this small enough for a carry-on?
78 62|aisle seat|aɪl siːt|靠过道座位|Could I get an aisle seat?
83 82|seat belt|siːt belt|安全带|Please fasten your seat belt.`],
 ['cafe','餐厅与咖啡馆',`19 13|menu board|ˈmenjuː bɔrd|菜单牌|Can I get a small latte?
49 14|espresso machine|eˈspresoʊ məˈʃiːn|意式咖啡机|Could I get an extra shot?
81 34|pickup counter|ˈpɪkʌp ˈkaʊntɚ|取餐台|Where do I pick up my order?
83 68|check|tʃek|账单|Could we get separate checks?
28 71|fork|fɔrk|餐叉|Could I have a clean fork?
57 85|knife|naɪf|餐刀|Could I get a steak knife?
63 57|to-go box|tə ɡoʊ bɑks|打包盒|Can I get a to-go box?
26 58|napkin|ˈnæpkɪn|餐巾|Could we get more napkins?
74 79|coffee mug|ˈkɔfi mʌɡ|咖啡杯|Can I get that in a mug?
46 75|plate|pleɪt|餐盘|Could we get an extra plate?`]
].map(([id,name,rows])=>({id,name,items:rows.split('\n').map((s,j)=>{
 const [xy,word,ipa,zh,line,extra]=s.split('|')
 return {id:'atlas-'+id+'-'+j,xy:xy.split(' ').map(Number),word,ipa,zh,line,extra,source:1,label:name,tip:zh+(extra?' · '+extra:'')}
})}))
