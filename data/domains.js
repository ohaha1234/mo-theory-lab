const domains=[
 {title:'分子轨道理论与光谱表征',en:'Molecular Science',desc:'拉曼与多维表征',meta:'5 课递进　·　6 组推演　·　5 期播客',sections:{系统课程:()=>course(),交互推演台:()=>lab(),深度播客:()=>podcast(false)}},
 {title:'半导体氧化物能带理论',en:'Semiconductor Bands',desc:'能带弯曲、平带电位与双电层',meta:'5 课递进　·　4 组交互演示',sections:{'5 课递进':()=>course(),能带交互实验室:()=>bandLab()}},
 {title:'实景图解查词与播客精听',en:'Visual Scene English',desc:'Model Y 车内、道路、服装店等',meta:'8 大场景　·　80 个物件　·　4 期播客点词',sections:{实景图解查词:()=>scenes(),播客精听:()=>podcast(true)}},
 {title:'材料晶体结构与 XRD',desc:'布拉维格子、倒易空间与精修'},
 {title:'电化学新材料探索',desc:'固态电解质与界面动力学'},
 {title:'自定义新方向',desc:'提出下一个想学的领域',action:()=>navigate(3,'自定义新方向')}
]
