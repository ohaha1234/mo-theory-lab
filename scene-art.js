// A shared 360 × 236 drawing grid keeps the hit targets aligned at any width.
const sceneArt=(()=>{
 const ink='#263f61',w='#fff',steel='#819dbb',sky='#b7e2fa',gold='#ffbd54',red='#f86552',mint='#38bfa0',blue='#4284ee'
 const box=(x,y,a,b,c,r=4)=>`<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${r}" fill="${c}"/>`
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const p=(d,c='none',s='none',a=2)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${a}"/>`
 const l=(d,c=ink,a=2)=>p(d,'none',c,a)
 const label=(x,y,t,c=w,z=8)=>`<text x="${x}" y="${y}" style="fill:${c};font-size:${z}px" font-weight="800" letter-spacing=".7">${t}</text>`
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const mall=()=>box(0,0,360,145,'#d6eee7',0)+box(0,14,360,7,w,0)+
 repeat(5,i=>box(i*76+8,2,45,4,w))+
 p('M0 145H360V236H0Z','#f6e9d8')+repeat(9,i=>l('M'+(i*45)+' 145L'+(i*72-108)+' 236',w,1.5))+l('M0 175H360M0 219H360',w)+
 box(126,26,120,93,'#b2d9d8')+p('M114 114H142L215 43H251V74H230L161 139H114Z',w,ink,3)+
 p('M115 129H152L222 60H251V74H230L161 139H115Z',steel)+repeat(9,i=>l('M'+(144+i*8)+' '+(113-i*8)+'h8v-8',ink,2.5))+
 box(261,26,91,117,ink,7)+box(267,48,79,93,'#faad96')+repeat(6,i=>box(268+13*i,48,6,90,'#ea807d'))+p('M304 48L295 138H315L309 48Z',ink)+label(274,40,'FITTING ROOM')+
 box(9,23,110,36,red,7)+label(16,45,'CLEARANCE',w,10)+
 box(7,67,119,88,'#a86b48')+box(6,62,121,17,'#007864')+repeat(8,i=>box(7+15*i,62,7,17,w))+repeat(3,j=>repeat(9,i=>{
 const x=15+i*13,y=91+j*21+(i%2)*3
 return dot(x,y,7,[red,gold,'#7dbb47'][(j+Math.floor(i/4))%3])+l('M'+x+' '+(y-5)+'l4 -4','#287255',3)+dot(x-2,y-2,1.6,w)
 })+box(6,99+j*21,121,6,'#edb269'))+box(91,130,34,17,w)+label(93,142,'$2.99',ink,9)+
 repeat(2,i=>box(188,91+27*i,45,26,'#ffb94b')+box(193,94+27*i,35,20,w)+repeat(3,j=>dot(201+j*10,104+27*i,5,sky))+label(198,108+27*i,'× 12',ink))+
 p('M144 172L162 150H175L189 172H177L180 190H151L157 172Z',w)+
 box(230,166,130,55,'#188679')+box(225,158,135,12,ink)+box(239,176,108,38,'#31aa8e')+label(246,198,'CHECKOUT')+
 box(290,130,9,31,ink)+box(268,114,52,33,ink)+box(273,119,42,22,sky)+label(279,133,'$ 18.50',ink)+
 box(237,148,32,12,steel)+p('M244 152V121L249 124L254 121L259 124L264 121V152Z',w)+repeat(4,i=>l('M248 '+(129+4*i)+'h12',steel,1))+
 dot(47,217,7,ink)+dot(105,217,7,ink)+l('M19 163H32L44 208H111',ink,4)+p('M36 173H123L113 200H43Z','#fff9',ink,3)+repeat(7,i=>l('M'+(46+11*i)+' 174v24',steel,1.6))+l('M41 186H116',steel)+l('M15 163H29',red,6)
 const office=()=>box(0,0,360,236,'#dfeaff',0)+box(0,134,360,102,'#b7c9e5',0)+
 box(231,0,129,118,w)+box(237,0,123,111,sky)+dot(314,29,17,'#ffedaf')+
 repeat(8,i=>box(236+i*17,46+(i*23)%47,16,70,'#97bbdf',0))+l('M287 0V113M233 66H360M231 115H360',w,6)+
 box(11,20,130,78,steel)+box(14,23,124,71,w)+l('M25 78L45 54L66 67L83 35L94 42',blue,3)+repeat(4,i=>box(99+8*i,57-i*6,5,12+i*6,[mint,gold,blue,red][i]))+box(105,73,23,19,'#ffdc68',1)+box(34,94,19,3,red)+
 l('M194 0V24',ink,6)+box(157,20,72,27,w,7)+box(158,40,70,7,steel)+dot(214,32,11,ink)+dot(215,31,6,blue)+repeat(5,i=>box(163+i*4,28,2,8,steel))+
 box(111,155,12,64,ink)+box(327,155,12,64,ink)+box(100,151,249,25,'#ca875b')+p('M118 114H331L349 163H100Z','#ffd29b')+
 box(177,93,12,31,steel)+box(159,119,50,7,ink)+box(141,54,88,59,ink)+box(145,58,80,50,'#699cfa')+p('M145 99Q183 62 225 85V108H145Z','#4754ba')+dot(209,73,8,'#fff2bd')+
 p('M207 116H231L237 121H270L276 145H213Z','#ed9839')+box(212,123,58,19,w)+p('M210 127H279L275 146H214Z',gold)+
 box(122,119,39,31,w)+l('M135 129v-7a5 5 0 0 1 10 0v12a7 7 0 0 1-14 0v-11',steel)+
 box(288,151,43,7,ink)+p('M288 151V142L327 135L330 144Z',red)+
 l('M309 49Q286 69 320 92Q348 58 309 49',blue,4)+box(309,89,24,30,w)+box(310,90,22,6,blue)+dot(321,105,5,steel)+
 l('M329 201Q320 228 285 207',ink,3)+box(222,197,72,21,w,8)+repeat(4,i=>dot(234+16*i,207,7,'#d7e1ec')+l('M'+(232+16*i)+' 205v4m4 0v-4',ink,1.5))+
 l('M57 163V206L21 219M57 206L95 219M57 206V224',ink,6)+[21,57,95].map(x=>dot(x,x===57?226:220,5,ink)).join('')+
 box(17,92,78,76,ink,22)+box(23,96,66,60,'#50648e',17)+repeat(7,i=>l('M32 '+(105+i*6)+'h48','#7185b2',1))+box(19,163,85,19,ink,9)+box(20,158,83,15,blue,7)+l('M13 144H31V165M102 144H88V165',ink,6)
 const lab=()=>box(0,0,360,236,'#dfdefa',0)+repeat(10,i=>l('M'+(i*40)+' 0v145',w,1))+repeat(4,i=>l('M0 '+(i*40)+'H360',w,1))+
 box(0,110,360,126,'#96a7cb',0)+box(0,119,360,117,'#d2e0ef',0)+
 box(37,0,40,23,steel)+box(9,16,100,98,w)+box(16,35,86,71,ink)+box(20,38,78,62,'#96c7de')+box(16,58,86,5,w)+label(29,29,'FUME HOOD',ink)+repeat(4,i=>box(26+i*17,80,12,20,[gold,mint,w,red][i])+box(29+i*17,75,6,6,ink))+
 box(122,28,113,85,steel,10)+box(126,31,105,76,w,8)+box(131,42,95,56,'#80a8c9')+repeat(2,i=>dot(154+i*47,70,19,ink)+dot(154+i*47,70,14,'#45658d')+l('M'+(154+i*47)+' 70q-14 10 3 20',ink,10))+
 box(248,43,103,69,w,9)+box(255,50,64,42,ink)+l('M259 84l8 -2 5 -15 4 14 8 -5 6 -20 6 24 5 -5 5 8h8','#4ef9da')+box(326,52,17,36,steel)+dot(336,101,4,mint)+
 box(0,218,360,18,steel,0)+box(0,215,360,6,w,0)+
 p('M15 153H60L55 159V208H19V159Z','#ffffffad',ink)+box(21,175,32,31,'#2acaba',1)+repeat(5,i=>l('M20 '+(163+i*9)+'h8',ink,1))+
 box(67,191,71,24,ink)+box(71,186,63,8,w)+dot(122,203,6,sky)+label(75,206,'450',w,10)+
 p('M94 128H112V149L128 181Q128 186 122 186H84Q78 186 78 181L94 149Z','#fffd',ink)+p('M91 160H115L125 183H81Z','#a288f7')+l('M92 129H114',ink,4)+l('M97 180H107',w,3)+
 l('M165 114V175',ink,4)+box(157,121,16,39,w)+box(159,128,12,21,blue)+box(159,111,12,6,gold)+
 p('M151 186Q182 181 209 186L206 208H187L180 198L173 208H154Z','#8de6fc',ink,3)+l('M155 191H205',w)+
 box(215,120,66,59,w,12)+box(218,123,60,27,ink,12)+repeat(6,i=>dot(231+17*(i%3),131+11*Math.floor(i/3),4,sky))+box(225,156,28,14,ink)+dot(268,163,5,mint)+
 p('M291 172Q295 148 319 148Q343 148 347 172L340 208H298Z','#effaff',ink)+box(290,170,59,7,steel)+box(300,191,38,13,sky)+dot(319,143,6,ink)+repeat(5,i=>dot(305+i*7,197,2,blue))
 return s=>`<svg role="img" aria-label="${s.zh}全景" viewBox="0 0 360 236" stroke-linejoin="round" stroke-linecap="round">${({mall,office,lab})[s.id]()}</svg>`
})()
