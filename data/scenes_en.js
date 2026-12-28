const englishScenes = [
  {
    "id": "mall",
    "zh": "商场超市",
    "en": "Mall & Costco",
    "icon": "🛍️",
    "color": "#007763",
    "tint": "#d7f6ee",
    "objects": [
      {
        "id": "produce-section",
        "en": "produce section",
        "ipa": "/ˈproʊduːs ˌsekʃən/",
        "zh": "生鲜蔬果区",
        "pos": "n.",
        "exampleEn": "You'll find fresh basil in the produce section.",
        "exampleZh": "生鲜蔬果区有新鲜罗勒。",
        "tip": "名词 produce /ˈproʊduːs/ 指新鲜蔬果，动词 pro-DUCE（生产）重读第二音节。",
        "x": 15.556,
        "y": 41.949
      },
      {
        "id": "escalator",
        "en": "escalator",
        "ipa": "/ˈeskəleɪtɚ/",
        "zh": "自动扶梯",
        "pos": "n.",
        "exampleEn": "Take the escalator up to the food court.",
        "exampleZh": "坐扶梯上楼去美食广场。",
        "tip": "一阶阶移动的是 escalator，直上直下的电梯叫 elevator。",
        "x": 49.722,
        "y": 27.542
      },
      {
        "id": "fitting-room",
        "en": "fitting room",
        "ipa": "/ˈfɪtɪŋ ruːm/",
        "zh": "试衣间",
        "pos": "n.",
        "exampleEn": "Is there a fitting room nearby?",
        "exampleZh": "附近有试衣间吗？",
        "tip": "衣服合身说 it fits，试穿说 try it on。",
        "x": 86.111,
        "y": 27.966
      },
      {
        "id": "checkout-counter",
        "en": "checkout counter",
        "ipa": "/ˈtʃekaʊt ˌkaʊntɚ/",
        "zh": "收银台",
        "pos": "n.",
        "exampleEn": "I left my keys at the checkout counter.",
        "exampleZh": "我把钥匙落在收银台了。",
        "tip": "checkout 作名词连写，动词 check out 分开写。",
        "x": 86.944,
        "y": 81.356
      },
      {
        "id": "receipt",
        "en": "receipt",
        "ipa": "/rɪˈsiːt/",
        "zh": "小票",
        "pos": "n.",
        "exampleEn": "Could I get a gift receipt?",
        "exampleZh": "能给我开张不显示价格的礼品小票吗？",
        "tip": "receipt 的 p 不发音，别和食谱 recipe 混淆。",
        "x": 70.833,
        "y": 63.136
      },
      {
        "id": "price-tag",
        "en": "price tag",
        "ipa": "/ˈpraɪs tæɡ/",
        "zh": "价签",
        "pos": "n.",
        "exampleEn": "There's no price tag on this jacket.",
        "exampleZh": "这件夹克上没有价签。",
        "tip": "tag 是挂签，货架上的标价也可说 shelf label。",
        "x": 30.278,
        "y": 58.898
      },
      {
        "id": "shopping-cart",
        "en": "shopping cart",
        "ipa": "/ˈʃɑːpɪŋ kɑːrt/",
        "zh": "购物车",
        "pos": "n.",
        "exampleEn": "Can I leave my shopping cart here?",
        "exampleZh": "我能把购物车放这儿吗？",
        "tip": "美国常说 cart，英国常说 trolley。",
        "x": 18.611,
        "y": 83.051
      },
      {
        "id": "aisle",
        "en": "aisle",
        "ipa": "/aɪl/",
        "zh": "货架过道",
        "pos": "n.",
        "exampleEn": "Which aisle is the coffee in?",
        "exampleZh": "咖啡在第几条过道？",
        "tip": "s 不发音，与 I'll 同音。",
        "x": 45.833,
        "y": 67.373
      },
      {
        "id": "bulk-pack",
        "en": "bulk pack",
        "ipa": "/ˈbʌlk pæk/",
        "zh": "大包装",
        "pos": "n.",
        "exampleEn": "Let's split a bulk pack of paper towels.",
        "exampleZh": "咱们合买一大包厨房纸吧。",
        "tip": "buy in bulk 就是大批量购买。",
        "x": 58.056,
        "y": 47.034
      },
      {
        "id": "clearance",
        "en": "clearance",
        "ipa": "/ˈklɪrəns/",
        "zh": "清仓区",
        "pos": "n.",
        "exampleEn": "Check the clearance rack for deals.",
        "exampleZh": "去清仓货架看看有没有便宜货。",
        "tip": "标牌上指清仓区，on clearance 表示正在清仓特卖。",
        "x": 29.167,
        "y": 16.525
      }
    ],
    "phrases": [
      {
        "id": "p1",
        "tag": "🔥 熟词僻义",
        "zhPrompt": "请问生鲜蔬果区在哪儿？",
        "en": "Where is the produce section?",
        "keyChunk": "produce section",
        "note": "在 Costco 问路时，produce /ˈproʊduːs/ 重音靠前，和表示生产的 pro-DUCE 区分开。"
      },
      {
        "id": "p2",
        "tag": "🎯 地道双关",
        "zhPrompt": "这价钱买香蕉也太离谱了！",
        "en": "Buying bananas at this price is bananas!",
        "keyChunk": "is bananas",
        "note": "前一个 bananas 是香蕉，后一个在美式口语里表示疯了、离谱。"
      },
      {
        "id": "p3",
        "tag": "试穿",
        "zhPrompt": "我能试穿这件吗？",
        "en": "Can I try this on?",
        "keyChunk": "try this on",
        "note": "用代词 it 时也要放中间，读作 try it on。"
      },
      {
        "id": "p4",
        "tag": "结账",
        "zhPrompt": "能分两笔结账吗？",
        "en": "Could you ring these up separately?",
        "keyChunk": "ring these up separately",
        "note": "收银员扫码计价常用 ring up。"
      },
      {
        "id": "p5",
        "tag": "问价",
        "zhPrompt": "第二件半价吗？",
        "en": "Is the second one half off?",
        "keyChunk": "half off",
        "note": "half off 表示减掉一半价格。"
      },
      {
        "id": "p6",
        "tag": "退换",
        "zhPrompt": "我能换大一号吗？",
        "en": "Can I exchange this for a size up?",
        "keyChunk": "a size up",
        "note": "小一号就说 a size down。"
      }
    ]
  },
  {
    "id": "office",
    "zh": "办公室",
    "en": "Office",
    "icon": "💼",
    "color": "#305bc3",
    "tint": "#e2ecff",
    "objects": [
      {
        "id": "desk",
        "en": "desk",
        "ipa": "/desk/",
        "zh": "办公桌",
        "pos": "n.",
        "exampleEn": "I left the draft on your desk.",
        "exampleZh": "我把草稿放你桌上了。",
        "tip": "坐在桌前工作用 at my desk。",
        "x": 50.556,
        "y": 73.729
      },
      {
        "id": "ergonomic-chair",
        "en": "ergonomic chair",
        "ipa": "/ˌɝːɡəˈnɑːmɪk tʃer/",
        "zh": "人体工学椅",
        "pos": "n.",
        "exampleEn": "Can I adjust the lumbar support on this ergonomic chair?",
        "exampleZh": "这把人体工学椅能调腰撑吗？",
        "tip": "ergonomic 强调设计适合人的身体和使用习惯。",
        "x": 18.333,
        "y": 66.525
      },
      {
        "id": "document-folder",
        "en": "document folder",
        "ipa": "/ˈdɑːkjəmənt ˌfoʊldɚ/",
        "zh": "文件袋",
        "pos": "n.",
        "exampleEn": "Slip the contract into the document folder.",
        "exampleZh": "把合同放进文件袋里。",
        "tip": "folder 也可指电脑上的文件夹。",
        "x": 66.111,
        "y": 54.237
      },
      {
        "id": "stapler",
        "en": "stapler",
        "ipa": "/ˈsteɪplɚ/",
        "zh": "订书机",
        "pos": "n.",
        "exampleEn": "Could I borrow your stapler?",
        "exampleZh": "我能借一下你的订书机吗？",
        "tip": "订书钉叫 staples。",
        "x": 85.833,
        "y": 63.983
      },
      {
        "id": "sticky-note",
        "en": "sticky note",
        "ipa": "/ˈstɪki noʊt/",
        "zh": "便利贴",
        "pos": "n.",
        "exampleEn": "I put a sticky note on your monitor.",
        "exampleZh": "我在你显示器上贴了张便利贴。",
        "tip": "sticky 在这里表示背面有黏性。",
        "x": 33.056,
        "y": 34.746
      },
      {
        "id": "whiteboard",
        "en": "whiteboard",
        "ipa": "/ˈwaɪtbɔːrd/",
        "zh": "白板",
        "pos": "n.",
        "exampleEn": "Let's sketch the timeline on the whiteboard.",
        "exampleZh": "我们把时间安排画在白板上吧。",
        "tip": "白板笔常叫 dry-erase marker。",
        "x": 14.722,
        "y": 20.763
      },
      {
        "id": "projector",
        "en": "projector",
        "ipa": "/prəˈdʒektɚ/",
        "zh": "投影仪",
        "pos": "n.",
        "exampleEn": "Can you connect your laptop to the projector?",
        "exampleZh": "能把电脑连到投影仪上吗？",
        "tip": "project 作动词表示投射，重读第二音节。",
        "x": 55.833,
        "y": 13.983
      },
      {
        "id": "lanyard",
        "en": "lanyard",
        "ipa": "/ˈlænjɚd/",
        "zh": "工牌挂绳",
        "pos": "n.",
        "exampleEn": "My badge came off my lanyard.",
        "exampleZh": "我的工牌从挂绳上掉了。",
        "tip": "badge 是工牌，lanyard 是挂它的带子。",
        "x": 89.722,
        "y": 36.441
      },
      {
        "id": "power-strip",
        "en": "power strip",
        "ipa": "/ˈpaʊɚ strɪp/",
        "zh": "插线板",
        "pos": "n.",
        "exampleEn": "Is there a free outlet on the power strip?",
        "exampleZh": "插线板上还有空插孔吗？",
        "tip": "strip 让人联想到一长条插孔。",
        "x": 73.056,
        "y": 87.712
      },
      {
        "id": "paper-clip",
        "en": "paper clip",
        "ipa": "/ˈpeɪpɚ klɪp/",
        "zh": "回形针",
        "pos": "n.",
        "exampleEn": "Use a paper clip to hold the pages together.",
        "exampleZh": "用回形针把这几页夹好。",
        "tip": "clip 是夹住，和需要打孔的装订方式不同。",
        "x": 38.056,
        "y": 53.39
      }
    ],
    "phrases": [
      {
        "id": "p1",
        "tag": "🔥 熟词僻义",
        "zhPrompt": "这个想法先搁到下周再谈吧。",
        "en": "Let's table this idea until next week.",
        "keyChunk": "table this idea",
        "note": "美式会议里 table 表示暂缓讨论，英式用法也可能指提交讨论。"
      },
      {
        "id": "p2",
        "tag": "💡 办公口语",
        "zhPrompt": "你这周有精力接这个活吗？",
        "en": "Do you have the bandwidth to take this on this week?",
        "keyChunk": "have the bandwidth",
        "note": "用带宽比喻能分给任务的时间和精力。"
      },
      {
        "id": "p3",
        "tag": "开会",
        "zhPrompt": "这事我们会后单聊吧。",
        "en": "Let's take this offline.",
        "keyChunk": "take this offline",
        "note": "会上常用来把支线问题留到会后。"
      },
      {
        "id": "p4",
        "tag": "跟进",
        "zhPrompt": "明天再回头聊这个好吗？",
        "en": "Can we circle back to this tomorrow?",
        "keyChunk": "circle back",
        "note": "加上时间能让跟进安排更明确。"
      },
      {
        "id": "p5",
        "tag": "协作",
        "zhPrompt": "有进展请随时告诉我。",
        "en": "Please keep me in the loop.",
        "keyChunk": "keep me in the loop",
        "note": "表示希望持续知情，不一定参与决策。"
      },
      {
        "id": "p6",
        "tag": "核对",
        "zhPrompt": "能帮我再过一遍吗？",
        "en": "Could you give this a second look?",
        "keyChunk": "give this a second look",
        "note": "适合请同事复核即将发出的材料。"
      }
    ]
  },
  {
    "id": "lab",
    "zh": "实验室",
    "en": "Chemistry Lab",
    "icon": "🧪",
    "color": "#6841bd",
    "tint": "#eee7ff",
    "objects": [
      {
        "id": "fume-hood",
        "en": "fume hood",
        "ipa": "/ˈfjuːm hʊd/",
        "zh": "通风橱",
        "pos": "n.",
        "exampleEn": "Is the fume hood in use?",
        "exampleZh": "通风橱有人在用吗？",
        "tip": "hood 指罩体，fume 指烟气。",
        "x": 15.556,
        "y": 27.119
      },
      {
        "id": "beaker",
        "en": "beaker",
        "ipa": "/ˈbiːkɚ/",
        "zh": "烧杯",
        "pos": "n.",
        "exampleEn": "Which beaker is mine?",
        "exampleZh": "哪个烧杯是我的？",
        "tip": "认准直筒杯身和倒液口。",
        "x": 10.556,
        "y": 77.119
      },
      {
        "id": "erlenmeyer-flask",
        "en": "Erlenmeyer flask",
        "ipa": "/ˈɝːlənˌmaɪɚ flæsk/",
        "zh": "锥形瓶",
        "pos": "n.",
        "exampleEn": "The label came off the Erlenmeyer flask.",
        "exampleZh": "锥形瓶上的标签掉了。",
        "tip": "也叫 conical flask，得名于锥形瓶身。",
        "x": 28.611,
        "y": 66.949
      },
      {
        "id": "pipette",
        "en": "pipette",
        "ipa": "/paɪˈpet/",
        "zh": "移液枪",
        "pos": "n.",
        "exampleEn": "Where's the adjustable pipette?",
        "exampleZh": "可调量程的移液枪在哪？",
        "tip": "pipette 泛指移液器具，图中微量移液枪也叫 micropipette。",
        "x": 45.833,
        "y": 60.593
      },
      {
        "id": "magnetic-stirrer",
        "en": "magnetic stirrer",
        "ipa": "/mæɡˈnetɪk ˈstɝːɚ/",
        "zh": "磁力搅拌器",
        "pos": "n.",
        "exampleEn": "Is the magnetic stirrer on?",
        "exampleZh": "磁力搅拌器开着吗？",
        "tip": "仪器叫 stirrer，搅拌子叫 stir bar。",
        "x": 28.056,
        "y": 87.712
      },
      {
        "id": "glovebox",
        "en": "glovebox",
        "ipa": "/ˈɡlʌvˌbɑːks/",
        "zh": "手套箱",
        "pos": "n.",
        "exampleEn": "Who booked the glovebox for Friday?",
        "exampleZh": "谁预约了周五的手套箱？",
        "tip": "这里指带固定手套的密闭箱体。",
        "x": 49.722,
        "y": 27.966
      },
      {
        "id": "spectrometer",
        "en": "spectrometer",
        "ipa": "/spekˈtrɑːmətɚ/",
        "zh": "光谱仪",
        "pos": "n.",
        "exampleEn": "The spectrometer is booked all morning.",
        "exampleZh": "光谱仪整个上午都被预约了。",
        "tip": "这里测光谱，光谱图叫 spectrum。",
        "x": 82.222,
        "y": 27.966
      },
      {
        "id": "safety-goggles",
        "en": "safety goggles",
        "ipa": "/ˈseɪfti ˌɡɑːɡəlz/",
        "zh": "护目镜",
        "pos": "n. pl.",
        "exampleEn": "I need a pair of safety goggles.",
        "exampleZh": "我需要一副护目镜。",
        "tip": "和 glasses 一样，一副用 a pair of。",
        "x": 53.333,
        "y": 85.169
      },
      {
        "id": "centrifuge",
        "en": "centrifuge",
        "ipa": "/ˈsentrɪfjuːdʒ/",
        "zh": "离心机",
        "pos": "n.",
        "exampleEn": "Is the centrifuge available now?",
        "exampleZh": "现在能用离心机吗？",
        "tip": "口语里说 spin 常指离心。",
        "x": 69.167,
        "y": 66.102
      },
      {
        "id": "desiccator",
        "en": "desiccator",
        "ipa": "/ˈdesɪkeɪtɚ/",
        "zh": "干燥器",
        "pos": "n.",
        "exampleEn": "The sample is in the desiccator.",
        "exampleZh": "样品在干燥器里。",
        "tip": "干燥剂叫 desiccant，容器叫 desiccator。",
        "x": 88.889,
        "y": 75.0
      }
    ],
    "phrases": [
      {
        "id": "p1",
        "tag": "🔥 熟词僻义",
        "zhPrompt": "反应已经淬灭了吗？",
        "en": "Has the reaction been quenched?",
        "keyChunk": "been quenched",
        "note": "quench a reaction 指淬灭反应，日常还能说 quench your thirst 解渴。"
      },
      {
        "id": "p2",
        "tag": "🧪 实验室口语",
        "zhPrompt": "这台泵能抽真空吗？",
        "en": "Can this pump pull a vacuum?",
        "keyChunk": "pull a vacuum",
        "note": "实验室里 pull a vacuum 就是抽真空。"
      },
      {
        "id": "p3",
        "tag": "仪器",
        "zhPrompt": "我们需要跑个空白吗？",
        "en": "Do we need to run a blank?",
        "keyChunk": "run a blank",
        "note": "blank 在这里指空白样。"
      },
      {
        "id": "p4",
        "tag": "记录",
        "zhPrompt": "结果记下来了吗？",
        "en": "Did you write down the results?",
        "keyChunk": "write down",
        "note": "也可以说 log the results，强调正式记录。"
      },
      {
        "id": "p5",
        "tag": "分析",
        "zhPrompt": "这个峰对应什么？",
        "en": "What does this peak correspond to?",
        "keyChunk": "correspond to",
        "note": "讨论谱图时用来询问峰的归属。"
      },
      {
        "id": "p6",
        "tag": "复测",
        "zhPrompt": "能再测一遍这个样品吗？",
        "en": "Could you rerun this sample?",
        "keyChunk": "rerun this sample",
        "note": "rerun 指把同一样品再测一次。"
      }
    ]
  }
];
