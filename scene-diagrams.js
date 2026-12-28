// Architectural plates. The numbered controls live in HTML for keyboard and touch access.
function diagram(id){
 const rect=(x,y,w,h,c='paper',r=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`
 const circle=(x,y,r,c='paper')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`
 const path=(d,c='')=>`<path d="${d}" class="${c}"/>`
 const label=(x,y,t,size=7)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle">${t}</text>`
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const plates={
 tesla_in:()=>path('M0 0H360V120H0Z','mist')+
 path('M0 68L55 41L88 54L145 43L215 61L240 48L322 75L360 48V112H0Z','sage')+
 path('M0 70Q180 54 360 70V100H0Z','mist')+path('M129 95L171 63H181L225 95M177 65V69M177 75V83')+
 path('M0 0H360V13Q190 1 0 13Z M0 0L38 93H13L0 64ZM360 0L322 93H348L360 64Z','stone')+
 path('M179 6V23M168 6H192L188 25H174Z','carbon')+rect(141,19,78,20,'carbon',6)+rect(144,21,72,15,'mist',4)+path('M151 33L169 25H189L210 33M153 33H209')+
 path('M0 94Q180 80 360 94V230H0Z','stone')+path('M10 92L103 82L152 85M62 90L163 83L217 86','bold')+
 path('M0 99Q180 85 360 99V165L249 173L221 153H125L0 169Z','porcelain')+
 path('M0 116Q180 102 360 116V122Q180 108 0 122Z','carbon')+
 path('M0 126Q180 112 360 126M231 141L343 134L333 163L243 169Z M241 145L334 139')+
 path('M0 193Q72 153 140 184L130 230H0Z','carbon')+rect(58,195,26,14,'stone',3)+rect(99,185,14,35,'stone',3)+repeat(4,i=>path('M'+(101+i*3)+' 188v27'))+
 path('M151 147H222L249 230H121Z','porcelain')+path('M154 160H218L233 210H138Z','carbon')+
 path('M157 164H184L181 205H144ZM188 164H215L226 205H190Z','stone')+path('M133 217H240M134 221H242')+
 rect(147,91,91,58,'carbon',4)+rect(150,94,85,51,'paper',2)+rect(174,96,59,42,'mist')+
 path('M176 129L212 101L233 110M189 96L221 138M177 116L230 128M203 96L194 138')+path('M181 135L194 124L205 125L211 105','route')+
 rect(157,106,10,20,'stone',4)+repeat(7,i=>circle(158+i*11,141,1.4,'carbon'))+
 path('M71 126L24 108L21 115L67 134Z','carbon')+path('M30 113l30 11','whiteLine')+
 circle(79,139,40,'rim')+
 path('M44 127L61 131Q79 120 97 131L115 127L113 143L97 149L87 175H72L61 150L45 143Z','carbon')+
 rect(63,126,32,25,'stone',9)+circle(54,138,3,'stone')+circle(105,138,3,'stone')+path('M73 135Q79 132 85 135M79 135V143'),
 road_out:()=>rect(-1,-1,362,231,'mist')+circle(84,35,19,'sand')+
 repeat(11,i=>{const x=i*35,h=[65,78,49,66,53,81,58,25,36,96,68][i];return rect(x,106-h,33,h,'paper')+repeat(3,j=>path('M'+(x+6+j*10)+' '+(111-h)+'v'+(h-6)))+repeat(Math.floor(h/12),j=>path('M'+x+' '+(114-h+j*12)+'h33'))})+
 path('M0 97L76 71L105 78L145 64L190 93L360 108V230H0Z','sage')+
 path('M94 124V105A42 42 0 0 1 178 105V124Z','stone')+path('M104 124V105A32 32 0 0 1 168 105V124Z','carbon')+
 path('M118 115Q136 68 154 115','whiteLine')+path('M113 111H159L234 230H0Z','stone')+
 path('M111 111L-14 219M158 111L221 230M106 111L-19 219','bold')+path('M128 112L66 230M144 112L170 230','dash')+
 path('M-5 61Q76 66 110 93L110 101Q44 74 -5 77Z','paper')+path('M0 54Q70 59 110 88M0 58Q70 63 110 91M21 79V118H32V81M87 94V118H93V96','bold')+
 path('M168 87H287L348 127V135L285 96H168Z','paper')+path('M170 87V76H287L350 118M171 80H286L350 122M196 96V121H202V96M275 96V120H282V96')+
 repeat(11,i=>path('M'+(175+i*10)+' 76v11'))+repeat(9,i=>path('M'+(291+i*6)+' '+(100+i*4)+'h8'))+
 path('M175 144Q215 106 360 139V158Q250 123 193 170Z','stone')+path('M182 156Q222 112 360 148','dash')+
 path('M192 170L269 177L292 162L305 164L330 180L360 176V205L322 202L317 230H275L278 205L207 198Z','stone')+
 '<ellipse cx="290" cy="186" rx="62" ry="26" class="stone"/><ellipse cx="290" cy="186" rx="38" ry="15" class="sage"/>'+
 path('M249 182Q268 166 310 171L305 166M333 189Q314 206 272 201L278 207')+
 repeat(7,i=>path(`M${43+i*19} 184h11l${-20+i*4} 23h-14Z`,'porcelain'))+
 path('M48 163V95H77','bold')+rect(41,97,15,40,'carbon',4)+['clay','sand','sage'].map((c,i)=>circle(48.5,104+i*13,4,c)).join(''),
 apparel:()=>rect(0,0,360,230,'sand')+rect(6,7,233,195)+rect(10,11,225,30,'mist')+label(154,30,'A T E L I E R',11)+
 path('M7 44H238M8 192H239M0 219H238M75 44V201M183 44V201M245 0V230')+
 rect(14,50,55,137,'mist')+path('M29 181H53M41 180V130','bold')+
 path('M32 75Q23 56 41 55Q56 57 48 75L45 80L61 88L67 127L60 128L52 101L51 117L62 154H20L31 117L30 100L22 128L15 127L21 88L36 80Z','clay')+
 path('M30 84L41 102L52 84M32 115H50M34 154V173M48 154V173')+
 path('M85 180V83H175V180M80 180H91M170 180H180','bold')+
 repeat(6,i=>{const x=94+i*12;return path(`M${x} 85q0 -6 4 -2t-2 7l-9 8h20l-11 -8`)+path(`M${x-5} 95l-6 6v47h22v-47l-6 -6q-5 7 -10 0Z`,['sage','paper','stone'][i%3])})+
 rect(189,55,42,123,'stone')+repeat(6,i=>path('M'+(193+i*6)+' 56q-4 54 0 118'))+
 rect(137,158,72,40,'sand')+rect(134,154,78,6)+rect(158,133,29,16,'carbon')+path('M172 149V154')+
 path('M299 21q0 -11 8 -6t-5 13v6l-45 24h90l-45 -24')+
 path('M289 46H315L339 59L357 155L333 162L323 105L327 202Q303 211 272 202L276 105L266 162L248 155L264 59Z','sage')+
 path('M289 46L302 75L315 46L321 66L311 83L302 75L292 83L282 66Z','paper')+
 path('M302 75V205M307 82V204M248 145L268 152M331 152L355 145M313 94h12v18h-12Z')+
 repeat(6,i=>circle(304,93+i*18,1.3))+rect(294,49,16,10)+label(302,56,'M')+rect(260,163,22,31)+repeat(5,i=>path('M264 '+(168+i*4)+'h14')),
 grocery:()=>rect(0,0,360,230,'mist')+rect(6,19,100,47,'sage')+label(57,38,'P R O D U C E')+
 rect(112,48,62,119,'stone')+rect(174,48,59,119)+rect(183,14,48,30,'clay')+label(207,26,'BOGO',10)+
 repeat(4,r=>repeat(8,i=>rect(116+i*14,55+r*28,11,21,['sand','sage','paper'][r%3],2))+rect(112,76+r*28,121,6,'paper'))+
 path('M0 75H98L110 153H0Z','sand')+repeat(3,r=>repeat(5,i=>circle(10+i*19,84+r*24,9,['sage','sand','clay'][r])))+repeat(4,i=>path('M21 '+(95+i*4)+'q25 22 57 0q-27 30 -57 0','sand'))+
 rect(238,131,122,80,'sage')+rect(243,119,90,13)+rect(260,79,19,38,'stone')+rect(245,68,49,20)+label(269,78,'0.00 lb')+rect(298,73,43,53)+repeat(5,i=>path('M302 '+(80+i*7)+'h31'))+
 rect(315,150,28,44,'carbon',5)+rect(319,155,20,16,'mist')+path('M41 133H60L80 205H149M66 149H162L151 190H76Z','bold')+repeat(7,i=>path('M'+(79+i*11)+' 149v41'))+circle(85,213,7)+circle(143,213,7),
 office:()=>rect(9,24,110,82,'mist')+path('M22 85L43 70L58 75L90 44L105 50M15 105H118M19 101H48','bold')+
 rect(147,21,48,22,'stone',5)+circle(181,32,8)+path('M171 0V21')+rect(213,15,132,85)+rect(208,10,142,6,'carbon')+
 repeat(5,i=>rect(240+i*17,82-i*9,11,10+i*9,'sage'))+rect(314,107,28,18)+circle(321,116,4)+circle(335,116,4)+
 repeat(4,i=>rect(50+i*68,109,46,50,'stone',14))+path('M79 122H272L360 201H0Z','sand')+rect(87,111,63,38,'carbon',3)+rect(91,115,55,30,'mist')+path('M87 149H150L163 160H75Z','paper')+rect(203,119,43,23)+repeat(4,i=>path('M208 '+(123+i*5)+'h28'))+rect(159,155,51,19,'stone',9)+repeat(3,i=>rect(15+i*117,184,68,55,'sage',18)),
 lab:()=>rect(6,15,99,128,'stone')+rect(12,42,87,90,'mist')+rect(9,23,93,45,'none')+path('M11 68H101M47 75V94L29 123H75L56 94V75Z','paper')+path('M39 109H65L74 122H30Z','sage')+
 rect(119,49,104,85,'sage',6)+rect(125,56,92,68,'mist')+circle(149,92,19,'carbon')+circle(193,92,19,'carbon')+path('M125 49V22H177V49M140 13V30M135 14H145','bold')+
 rect(251,16,98,52)+path('M254 60Q271 60 278 37T300 44T346 59','route')+path('M254 60Q280 60 287 41T311 60M277 60Q300 60 310 41T337 60','dash')+rect(240,86,113,55,'stone',4)+path('M260 128V76H285V102H273V84H268V128M250 128H291','bold')+
 rect(0,143,360,87,'sand')+rect(8,185,60,26,'stone',5)+rect(12,178,52,8)+circle(57,198,6)+rect(84,155,40,55,'mist')+repeat(4,i=>path('M85 '+(162+i*10)+'h10'))+repeat(4,i=>rect(143+i*17,175,14,31)+rect(144+i*17,168,12,8,'carbon'))+path('M215 212L278 167L283 173L235 203Z','paper'),
 airport:()=>rect(0,0,248,230,'mist')+repeat(6,i=>path('M'+i*42+' 0v154'))+rect(5,12,83,27,'paper')+label(45,24,'TERMINAL  2')+rect(104,28,61,37,'sage')+label(130,44,'A 14',12)+rect(183,49,62,42,'sand')+label(214,64,'CUSTOMS')+rect(5,55,86,73,'carbon')+repeat(6,i=>path('M12 '+(65+i*11)+'h27m6 0h16m8 0h14','whiteLine'))+
 rect(0,154,248,57,'stone',25)+rect(9,163,229,35,'carbon',16)+rect(32,174,177,13,'paper',6)+rect(35,151,48,65,'sage',7)+path('M46 151V134H69V151','bold')+circle(44,220,4)+circle(74,220,4)+rect(106,134,65,32)+repeat(8,i=>path('M'+(149+i*2)+' 139v20'))+
 path('M252 0H360V230H252Z','paper')+path('M254 7H355V57H274Q254 55 254 7Z','stone')+path('M262 31H355M301 43H319')+rect(274,91,66,105,'sage',16)+rect(268,179,78,34,'stone',9)+path('M269 204L315 182L346 208','bold')+rect(307,184,14,10),
 cafe:()=>rect(0,0,360,230,'sand')+rect(12,12,95,74,'sage')+label(60,26,'C O F F E E')+repeat(5,i=>path('M24 '+(36+i*9)+'h43m10 0h14'))+rect(120,39,101,59,'stone',6)+rect(126,59,89,33,'carbon')+repeat(3,i=>rect(132+i*29,73,20,18))+rect(256,21,88,38)+label(300,40,'PICK UP',10)+rect(0,98,360,13)+repeat(3,i=>rect(265+i*26,70,17,27,'paper',4))+
 rect(3,117,353,108,'mist',16)+rect(16,124,42,81)+path('M16 124L58 205')+circle(128,176,42)+circle(128,176,31)+path('M73 143v20h9v-20m-4 0v66M187 208v-65q-11 5 -8 34h8','bold')+rect(205,119,67,40,'sand',8)+path('M205 133h67M229 133v6h20v-6')+rect(292,124,49,88)+repeat(9,i=>path('M298 '+(133+i*8)+'h37'))+circle(267,192,11)+circle(239,192,24)+circle(239,192,18,'clay')
 }
 return `<svg viewBox="0 0 360 230" aria-hidden="true">${plates[id]()}</svg>`
}
