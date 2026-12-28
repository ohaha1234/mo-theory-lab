const domains=[
 {title:'分子轨道与现代光谱表征',en:'Molecular Science',desc:'深度案例精读 · 交互谱图与参数推演 · 5 期中文播客',sections:{深度专栏:()=>columns(),交互推演台:()=>lab(),深度播客:()=>podcast(false)}},
 {title:'PhD 实景英语与播客精听',en:'English in Context',desc:'双人播客点词精听 · 6 大场景熟词僻义与文化双关',sections:{播客精听:()=>podcast(true),'6 大实景语境':()=>scenes()}},
 {title:'材料晶体结构与能带理论',desc:'布拉维格子、倒易空间、XRD 精修、固体 DOS'},
 {title:'现代材料表征体系进阶',desc:'TEM / XPS / XAS / 同步辐射与原位表征'},
 {title:'电化学材料理论与新材料探索',desc:'双电层、CV/EIS、固态电解质与 d 带中心'},
 {title:'自定义新方向',desc:'提出下一个想学的领域',action:()=>navigate(3,'自定义新方向')}
]
