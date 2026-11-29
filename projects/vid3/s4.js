const {seats,S,A,I,cl,co,md,fl,catSvg,withBg}=require('./lib');
const C=require('./cast');
const meet=seats('meetingRoom',[[-1,4.6],[1,4.6]]);const lr=seats('livingRoom',[[-.6,4.3]]);const cafe=seats('cafeInside',[[-.6,4.5],[.7,4.7]]);const off=seats('office',[[-.6,4.5]]);const hosp=seats('hospitalHall',[[-.6,4.5],[.7,4.7]]);
const D4=require('../../engine/detail4.js');
const y=(slot,o={})=>A('y',C.Y,slot,o);
const am=(slot,o={})=>A('a',C.AM,slot,o);
const dan=(slot,o={})=>A('d',C.DAN,slot,o);
const pri=(slot,o={})=>A('p',C.PRI,slot,o);
const wal=(slot,o={})=>A('w',C.WAL,slot,o);
const boy=(slot,o={})=>A('b',C.BOY,slot,o);
const jdg=(slot,o={})=>A('j',C.JUDGE,slot,o);
const Q={neon:'???',neonColor:'#ff4fa8',neonActor:'y'};
// крыльцо Уолтера: коты на ступенях
const porch=withBg('suburbs',Cm=>catSvg(Cm,-4.8,5.6,{col:'#d98a3a'})+catSvg(Cm,-2.4,5.5,{col:'#6a6a74',dk:'#3a3a44',lt:'#c8c8d0',flip:true})+catSvg(Cm,-1.8,6.0,{col:'#2a2a30',dk:'#111',lt:'#6a6a72'}),[[-4.6,6],[-3.4,6.2]]);
// мемориал: скамья и три кота у ног старика
const memorial=withBg('parkSunset',Cm=>D4.bench2(Cm,.2,4.85,{w:2.0,col:'#8a5a3a'})+catSvg(Cm,-.6,4.7,{curled:true,col:'#d98a3a'})+catSvg(Cm,.9,4.6,{curled:true,col:'#6a6a74',dk:'#3a3a44',lt:'#c8c8d0',flip:true})+catSvg(Cm,.2,4.5,{curled:true,col:'#2a2a30',dk:'#111',lt:'#6a6a72'}),[[.2,5.2],[1.2,5.3]]);
module.exports=[
S(191,'hallway','push',[am(2,{moods:[[0,'calm']],gestures:[[0,'idle']]})],{tags:[[.3,2,'A PLAIN GRAY COAT',{actor:'a',dx:120,dy:-230}]]}),
S(192,'hallway',cl('y',1.9,2.2),[y(0,{moods:[[0,'worry']],gestures:[[0,'idle']]})],Q),
S(193,'hallway','track',[y([-.5,5],{moods:[[0,'fear']],moves:[{t0:.2,t1:1.4,to:[-2.2,5.4],run:true},{t0:1.6,t1:2.6,to:[-2.2,5.4]}]})],{...Q,tags:[[.5,2.4,'3 SECONDS',{actor:'y',dx:140,dy:-210}]]}),
S(194,'hallway',cl('y',1.9,2.3),[y(0,{moods:[[0,'tired']],gestures:[[0,'idle']]})],{...Q,tags:[[.3,2.6,'RUNNING FOR 40 DAYS',{actor:'y',dx:140,dy:-210}]]}),
S(195,'hallway','pull',[y(0,{moods:[[0,'sad']],gestures:[[0,'idle']]}),am(2,{moods:[[0,'calm']]})],Q),
S(196,'hallway',cl('a',1.8,2.1),[am(1,{moods:[[0,'calm']],gestures:[[0,'salute']],talk:[[1.1,2.0]]})],{tags:[[.2,1.4,'A BADGE',{actor:'a',dx:130,dy:-220}]]}),
S(197,'hallway','push',[am(1,{moods:[[0,'calm']],talk:[[.1,1.7]]})],{says:[['my','okafor','My name is Amara Okafor.','a']]}),
S(198,'hallway',cl('a',1.8,2.1),[am(1,{moods:[[0,'smug']],talk:[[.1,1.6]]})],{says:[['think','and','I think you know why I\'m here.','a']]}),
S(199,'hallway',cl('y',1.9,2.3),[y(0,{moods:[[0,'shock'],[1.6,'sad']],reacts:[[.4,'flinch']]})],{...Q,tags:[[.3,2.4,'"NOT WHAT I EXPECTED"',{actor:'y',dx:140,dy:-210}]]}),
S(200,meet,'pull',[y([-1,4.6],{pose:'sit',moods:[[0,'fear']]}),am([1,4.6],{pose:'sit',moods:[[0,'calm']]})],{...Q,tags:[[.3,1.6,'A GRAY TABLE',{xy:[960,700]}],[1.7,2.8,'A RECORDER',{xy:[780,650]}],[2.9,4,'A CUP OF WATER',{xy:[1180,650]}]]}),
S(201,meet,cl('y',1.8,2.1),[y([-1,4.6],{pose:'sit',moods:[[0,'worry']]})],Q),
S(202,meet,cl('y',1.9,2.2),[y([-1,4.6],{pose:'sit',moods:[[0,'smug']],gestures:[[0,'crossed']]})],{...Q,thinks:[['calm','clever','Calm. Clever.','y']]}),
S(203,meet,'push',[y([-1,4.6],{pose:'sit',moods:[[0,'smug']]}),am([1,4.6],{pose:'sit',moods:[[0,'calm']]})],{...Q,tags:[[.2,1.5,'THE SMARTEST MAN IN THE ROOM',{actor:'y',dx:140,dy:-230}]]}),
S(204,meet,{move:'push',zoom:[2.3,2.7],follow:'y',bgBlur:4},[y([-1,4.6],{pose:'sit',moods:[[0,'sad']],reacts:[[.5,'tremble']],gestures:[[0,'fists']]})],{...Q,tags:[[.3,1.9,'YOUR HANDS',{actor:'y',dx:140,dy:60}]]}),
S(205,meet,cl('a',1.8,2.1),[am([1,4.6],{pose:'sit',moods:[[0,'sad']],gestures:[[0,'idle']]})],{tags:[[.2,2,'SHE DOESN\'T YELL',{actor:'a',dx:130,dy:-220}]]}),
S(206,meet,'panR',[am([1,4.6],{pose:'sit',moods:[[0,'worry']],gestures:[[0,'book']]}),y([-1,4.6],{pose:'sit',moods:[[0,'fear']]})],{tags:[[.3,2,'A FOLDER',{xy:[960,690]}]]}),
S(207,meet,cl('a',1.9,2.3),[am([1,4.6],{pose:'sit',moods:[[0,'sad']],gestures:[[0,'book']],talk:[[.8,2.3]]})],{tags:[[.3,2.2,'READING NAMES',{actor:'a',dx:130,dy:-220}]]}),
// ---------- имена жертв ----------
S(208,'schoolYard','push',[dan(0,{moods:[[0,'joy']],gestures:[[0,'cheer']]})],{crowd:{x:[-4,4],z:[8,11],n:6,blurFar:6},tags:[[.3,3.2,'DANIEL REYES · 31',{actor:'d',dx:130,dy:-230}],[1.6,3.6,'LITTLE LEAGUE COACH',{actor:'d',dx:130,dy:-190}]]}),
I(209,{type:'phone',mode:'call',caller:'DAD',title:'VOICEMAIL'},{cam:'push'}),
S(210,meet,cl('y',1.8,2.1),[y([-1,4.6],{pose:'sit',moods:[[0,'sad']],facing:[[0,-1]],reacts:[[.5,'slump']]})],{...Q,titles:[[2.6,4,'PRIYA NAIR',{y:190,color:'#4ab0b0'}]]}),
S(211,'classroom','push',[pri(0,{moods:[[0,'joy']],gestures:[[0,'book']]})],{tags:[[.2,2.6,'PRIYA NAIR · 26',{actor:'p',dx:130,dy:-230}],[1.5,2.6,'NURSING DEGREE',{actor:'p',dx:130,dy:-190}]]}),
S(212,'classroom',cl('p',1.8,2.1),[pri(0,{moods:[[0,'love']],gestures:[[0,'cheer']]})],{tags:[[.2,2.4,'3 HOSPITALS SAID YES',{actor:'p',dx:130,dy:-220}]]}),
S(213,'suburbs','push',[wal([-3.7,6],{moods:[[0,'joy']],gestures:[[0,'wave']]})],{tags:[[.3,2.0,'WALTER BECK · 68',{actor:'w',dx:130,dy:-240}]]}),
S(214,porch,'pull',[wal([-3.7,6],{moods:[[0,'love']],gestures:[[0,'idle']]})],{tags:[[.3,2.2,'HE FED THE NEIGHBORHOOD CATS',{actor:'w',dx:130,dy:-240}]]}),
S(215,meet,'push',[am([1,4.6],{pose:'sit',moods:[[0,'sad']],gestures:[[0,'book']],talk:[[.1,1.8]]}),y([-1,4.6],{pose:'sit',moods:[[0,'fear']]})],{tags:[[.2,1.8,'SHE READS EVERY NAME',{actor:'a',dx:130,dy:-220}]]}),
S(216,meet,cl('a',1.8,2.1),[am([1,4.6],{pose:'sit',moods:[[0,'sad']],talk:[[.1,2.2]]})],{tags:[[.2,2.2,'ONE BY ONE',{actor:'a',dx:130,dy:-220}]]}),
S(217,meet,'pull',[am([1,4.6],{pose:'sit',moods:[[0,'love']],talk:[[.1,1.8]]}),y([-1,4.6],{pose:'sit',moods:[[0,'worry']]})]),
I(218,{type:'phone',mode:'chat',title:'Last message',msgs:[[.3,'See you Sunday!','them'],[1.4,'Love you','them'],[2.4,'Happy birthday!','them']]},{cam:'push'}),
S(219,meet,cl('y',1.9,2.3),[y([-1,4.6],{pose:'sit',moods:[[0,'sad']],gestures:[[0,'handsFace']]})],{...Q,tags:[[.3,2.2,'YOU NEVER KNEW THEM',{actor:'y',dx:140,dy:-210}]]}),
S(220,meet,cl('a',1.9,2.3),[am([1,4.6],{pose:'sit',moods:[[0,'love']],talk:[[.1,1.7]]})],{tags:[[.3,2,'SHE KNOWS EVERY ONE',{actor:'a',dx:130,dy:-220}]]}),
S(221,meet,'push',[am([1,4.6],{pose:'sit',moods:[[0,'sad']],gestures:[[0,'book']]}),y([-1,4.6],{pose:'sit',moods:[[0,'worry']]})],{tags:[[.2,2.4,'SHE CLOSES THE FOLDER',{xy:[960,690]}]]}),
S(222,meet,cl('a',1.9,2.3),[am([1,4.6],{pose:'sit',moods:[[0,'angry']],gestures:[[0,'crossed']],talk:[[1.4,2.7]]})],{tags:[[.3,2.2,'THE THING SHE PROMISED',{actor:'a',dx:130,dy:-220}]]}),
S(223,meet,cl('y',1.8,2.1),[y([-1,4.6],{pose:'sit',moods:[[0,'fear']]})],{...Q,tags:[[.2,1.5,'WANTED THE WORLD TO KNOW',{actor:'y',dx:140,dy:-210}]]}),
I(224,{type:'note',lines:['THEIR NAMES','THE PEOPLE WHO','LOVE THEM']},{cam:'push'}),
I(225,{type:'note',lines:['CASE','NUMBER 0417'],cross:true},{cam:'push'}),
S(226,meet,'track',[am([1,4.6],{moods:[[0,'tired']],moves:[{t0:.4,t1:3.6,to:[2.6,4.6]}]}),y([-1,4.6],{pose:'sit',moods:[[0,'sad']]})]),
S(227,meet,cl('a',1.8,2.1),[am([1,4.6],{moods:[[0,'sad']],gestures:[[0,'idle']],talk:[[.1,1.9]]})],{says:[['looked','years','I looked for my brother for 14 years.','a']]}),
S(228,meet,'push',[am([1,4.6],{pose:'back',moods:[[0,'sad']]})],{tags:[[.3,2.2,'WITHOUT TURNING AROUND',{actor:'a',dx:130,dy:-220}]]}),
S(229,meet,cl('a',1.9,2.3),[am([1,4.6],{moods:[[0,'cry']],talk:[[.1,2.5]]})],{says:[['never','had','I never found who took him.','a']]}),
S(230,meet,cl('a',2.0,2.4),[am([1,4.6],{moods:[[0,'angry'],[1.5,'sad']],talk:[[.1,1.9]]})],{says:[['because','too','I\'d have said all this to his face.','a']]}),
S(231,meet,'pull',[y([-1,4.6],{pose:'sit',moods:[[0,'sad']],gestures:[[0,'handsFace']]})],{...Q,titles:[[1.4,2.0,'MONTHS LATER',{y:190,color:'#ffd24a'}]]}),
// ---------- приговор и память ----------
S(232,'courtroom','push',[y(0,{moods:[[0,'tired']],gestures:[[0,'idle']]}),jdg(1,{moods:[[0,'calm']],talk:[[.3,1.8]]})],{...Q,tags:[[.3,2.6,'A VERDICT · A SENTENCE',{xy:[960,260]}]]}),
S(233,'jailCell','push',[y(0,{pose:'floor',moods:[[0,'sad']]})],{...Q,tags:[[.3,2.2,'A VERY SMALL CELL',{xy:[960,260]}]]}),
S(234,'parkSunset','pull',[],{crowd:{x:[-6,6],z:[4,11],n:34,blurFar:5},tags:[[.3,3.2,'A MEMORIAL IN THE PARK',{xy:[960,260]}]]}),
S(235,'parkSunset',cl('b',1.8,2.1),[boy(0,{moods:[[0,'sad']],gestures:[[0,'idle']]})],{crowd:{x:[-6,6],z:[7,11],n:10,blurFar:6},tags:[[.3,3,'A LITTLE LEAGUE CAP',{actor:'b',dx:130,dy:-200}]]}),
S(236,'parkSunset','push',[pri(0,{moods:[[0,'sad']],gestures:[[0,'idle']]})],{crowd:{x:[-6,6],z:[7,11],n:10,blurFar:6},fx:[[.6,'sparkles',{target:'p'}]],tags:[[.3,2.4,'A NURSING UNIFORM',{actor:'p',dx:130,dy:-230}]]}),
S(237,memorial,'pull',[wal([.2,5.2],{pose:'sit',moods:[[0,'sad']],gestures:[[0,'idle']]})],{tags:[[.3,3.2,'THREE CATS AT HIS FEET',{xy:[960,420]}]]}),
S(238,memorial,cl('w',1.8,2.1),[wal([.2,5.2],{pose:'sit',moods:[[0,'love']]})],{tags:[[.2,2.4,'FROM WALTER\'S PORCH',{actor:'w',dx:130,dy:-210}]]}),
S(239,'jailCell','pull',[y(0,{pose:'floor',moods:[[0,'sad']]})],{...Q,tags:[[.3,1.8,'NOBODY SAYS YOUR NAME',{actor:'y',dx:140,dy:-210}]]}),
S(240,'jailCell',md('y',1.12,1.3),[y(0,{pose:'floor',moods:[[0,'sad']],gestures:[[0,'handsFace']]})],Q),
S(241,'jailCell','push',[y(0,{pose:'floor',moods:[[0,'tired']]})],{...Q,tags:[[.3,1.6,'THE WHOLE WORLD',{actor:'y',dx:140,dy:-210}]]}),
I(242,{type:'note',lines:['THE EXACT','OPPOSITE'],cross:true},{cam:'punch'}),
S(243,'parkSunset','pull',[],{crowd:{x:[-6,6],z:[4,11],n:34,blurFar:5},tags:[[.3,3.6,'THE WORLD REMEMBERS EVERYONE',{xy:[960,260]}]]}),
S(244,'jailCell','hold',[y(0,{pose:'floor',moods:[[0,'sad']]})],{...Q,tags:[[.4,2.0,'ALL OVER',{actor:'y',dx:140,dy:-210}]]}),
I(245,{type:'note',lines:['WHAT WOULD YOU','WANT YOUR NAME','TO STAND FOR?']},{cam:'push'}),
S(246,'hallway','push',[y(0,{moods:[[0,'worry']],gestures:[[0,'idle']]})],{...Q,tags:[[.3,2.0,'WOULD YOU OPEN THE DOOR?',{actor:'y',dx:140,dy:-210}]]}),
S(247,memorial,'pull',[wal([.2,5.2],{pose:'sit',moods:[[0,'love']]})],{tags:[[.3,2.0,'LIKE · SUBSCRIBE',{xy:[960,260]}]]}),
];
module.exports.__sets={porch,memorial};
