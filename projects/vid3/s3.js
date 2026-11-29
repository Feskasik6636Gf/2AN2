const {seats,S,A,I,cl,co,md,fl}=require('./lib');
const C=require('./cast');
const meet=seats('meetingRoom',[[-1,4.6],[1,4.6]]);const lr=seats('livingRoom',[[-.6,4.3]]);const cafe=seats('cafeInside',[[-.6,4.5],[.7,4.7]]);const off=seats('office',[[-.6,4.5]]);const hosp=seats('hospitalHall',[[-.6,4.5],[.7,4.7]]);
const y=(slot,o={})=>A('y',C.Y,slot,o);
const am=(slot,o={})=>A('a',C.AM,slot,o);
const od=(slot,o={})=>A('o',C.ORD,slot,o);
const mom=(slot,o={})=>A('m',C.MOM,slot,o);
const cap=(slot,o={})=>A('k',C.CAPT,slot,o);
const rep=(slot,o={})=>A('r',C.REP,slot,o);
const anc=(slot,o={})=>A('n',C.ANCH,slot,o);
const Q={neon:'???',neonActor:'y',neonColor:'#ff4fa8'};
module.exports=[
I(126,{type:'note',lines:['WANTS TO','BE SEEN']},{cam:'push'}),
S(127,'policeStation','push',[cap(0,{moods:[[0,'worry']],gestures:[[0,'think']],talk:[[1,2.2]]}),am(1,{moods:[[0,'calm']]})],{says:[['what','mean','What does that mean?','k']]}),
S(128,'policeStation',cl('a',1.8,2.1),[am(0,{moods:[[0,'angry']],gestures:[[0,'talk']],talk:[[.1,2.4]]})]),
S(129,'policeStation','pull',[am(0,{moods:[[0,'smug']],gestures:[[0,'crossed']]}),cap(1,{moods:[[0,'worry']]})]),
S(130,'livingRoom',cl('y',1.8,2.1),[y(0,{moods:[[0,'shock']],reacts:[[.4,'flinch']]})],{...Q,tags:[[.3,2.4,'NEEDS SOMEBODY TO KNOW',{actor:'y',dx:140,dy:-220}]]}),
S(131,'livingRoom','push',[y(0,{moods:[[0,'worry']],gestures:[[0,'handsFace']]})],Q),
S(132,'livingRoom','panR',[y(0,{pose:'back',moods:[[0,'tired']]})],{...Q,tags:[[.3,2.6,'THREE TOWNS AWAY',{xy:[960,300]}]]}),
I(133,{type:'tv',title:'THE MISSING',ticker:'POLICE HAVE NO SUSPECTS',channel:'NEWS 6',live:true},{cam:'push'}),
S(134,'parkSunset','pull',[rep(0,{moods:[[0,'worry']],gestures:[[0,'talk']],talk:[[.2,2.2]]})],{crowd:{x:[-5,5],z:[7,11],n:12,blurFar:6},tags:[[.3,1.8,'A REPORTER',{actor:'r',dx:130,dy:-230}],[1.9,2.6,'CANDLELIGHT VIGIL',{xy:[960,320]}]]}),
S(135,'livingRoom',cl('m',1.8,2.1),[mom(0,{moods:[[0,'cry']],gestures:[[0,'handsFace']]})],{tags:[[.3,3.0,'A MOTHER WITH A PHOTOGRAPH',{actor:'m',dx:130,dy:-220}]]}),
S(136,'studio',cl('n',1.7,2.0),[anc(0,{moods:[[0,'worry']],gestures:[[0,'talk']],talk:[[.1,1.3]]})],{tags:[[.2,1.3,'THE ANCHOR',{actor:'n',dx:130,dy:-230}]]}),
I(137,{type:'tv',title:'NO SUSPECTS',ticker:'POLICE: "NO SUSPECTS"',channel:'NEWS 6',live:true},{cam:'punch'}),
S(138,'livingRoom',cl('y',1.9,2.3),[y(0,{moods:[[0,'evil']],gestures:[[0,'fists']]})],{...Q,fx:[[.8,'gloom',{target:'y'}]],tags:[[.4,4,'SOMETHING UGLY · HUNGRY',{actor:'y',dx:140,dy:-210}]]}),
I(139,{type:'note',lines:['NOT REMORSE','NOT FEAR'],cross:true},{cam:'push'}),
S(140,'livingRoom',{move:'punch',zoom:[1.8,2.2],follow:'y',bgBlur:3},[y(0,{moods:[[0,'angry']],reacts:[[.3,'jump']]})],{...Q,fx:[[.5,'anger',{target:'y'}]],tags:[[.2,1.4,'IT\'S OFFENSE',{actor:'y',dx:140,dy:-200}]]}),
S(141,'livingRoom','push',[y(0,{moods:[[0,'angry']],gestures:[[0,'fists']]})],{...Q,tags:[[.3,1.7,'THEY DON\'T KNOW YOUR NAME',{actor:'y',dx:140,dy:-220}]]}),
S(142,'livingRoom',cl('y',1.9,2.3),[y(0,{moods:[[0,'sad'],[1.2,'worry']],reacts:[[.5,'slump']]})],{...Q,titles:[[3.2,3.95,'DAY 30',{y:190,color:'#ffd24a'}]]}),
// ---------- день 30: пресс-конференция ----------
S(143,'policeStation','push',[am([-2.2,4.6],{moods:[[0,'calm']],moves:[{t0:.4,t1:3.4,to:[0,4.6]}]})],{fgHeads:[[-3.4,2.3],[-1.2,2.5,true],[2.8,2.4]],fgBlur:12,tags:[[.3,2.2,'PRESS CONFERENCE',{xy:[960,260]}]]}),
S(144,'policeStation',cl('a',1.7,2.0),[am(0,{moods:[[0,'angry']]})],{tags:[[.2,1.3,'A PLAIN GRAY COAT',{actor:'a',dx:130,dy:-230}]]}),
S(145,'policeStation',cl('a',1.9,2.3),[am(0,{moods:[[0,'angry']],gestures:[[0,'point']]})],{fgHeads:[[-3,2.4],[2.4,2.7,true]],fgBlur:12}),
S(146,'policeStation','push',[am(0,{moods:[[0,'angry']],gestures:[[0,'talk']],talk:[[1.2,3.2]]})],{fgHeads:[[-3.2,2.4],[2.6,2.6,true]],fgBlur:12,says:[['i','watching','I know you\'re watching.','a']]}),
I(147,{type:'tv',title:'PRESS CONFERENCE',ticker:'"NO ONE SEES YOU"',channel:'NEWS 6',live:true},{cam:'push'}),
S(148,'policeStation',cl('a',1.8,2.1),[am(0,{moods:[[0,'angry']],gestures:[[0,'talk']],talk:[[.1,2.6]]})],{says:[['we\'re','you','We\'re going to find you.','a']]}),
S(149,'policeStation',{move:'push',zoom:[2.0,2.5],follow:'a',bgBlur:4},[am(0,{moods:[[0,'angry']],talk:[[.1,1.8]]})],{says:[['when','name','We won\'t say your name.','a']]}),
S(150,'policeStation','track',[am(0,{moods:[[0,'calm']],moves:[{t0:.1,t1:1.5,to:[3,4.7]}]})],{fgHeads:[[-3,2.3],[1.4,2.6,true]],fgBlur:12}),
S(151,lr,cl('y',1.8,2.1),[y([-.6,4.3],{pose:'sit',moods:[[0,'fear']],reacts:[[.3,'tremble']]})],Q),
S(152,lr,'push',[y([-.6,4.3],{pose:'sit',moods:[[0,'worry']],gestures:[[0,'handsFace']]})],{...Q,thinks:[['last','over','We won\'t say your name.','y']]}),
I(153,{type:'note',lines:['WE WON\'T','SAY YOUR NAME']},{cam:'punch'}),
S(154,'bedroom','pull',[y(0,{pose:'lie',moods:[[0,'worry']]})],{...Q,tags:[[.3,1.8,'3 DAYS',{actor:'y',dx:140,dy:-180}]]}),
S(155,'bedroom',cl('y',1.9,2.3),[y(0,{pose:'floor',moods:[[0,'sad']],gestures:[[0,'handsFace']]})],{...Q,tags:[[.2,1.4,'LIKE A STONE',{actor:'y',dx:140,dy:-120}]]}),
S(156,'policeStation',cl('a',1.8,2.1),[am(0,{moods:[[0,'smug']],gestures:[[0,'crossed']]})],{tags:[[.3,3.2,'SHE UNDERSTOOD',{actor:'a',dx:130,dy:-230}]]}),
I(157,{type:'note',lines:['A REAL','CAMPAIGN']},{cam:'push'}),
I(158,{type:'note',lines:['NO','NOTORIETY']},{cam:'punch'}),
I(159,{type:'timeline',from:'2015',marks:[[.5,'2015','#3a8af0']],span:[.2,.5],spanLabel:'IT STARTED'},{cam:'push'}),
I(160,{type:'tv',title:'BREAKING NEWS',ticker:'FOR ALL THE WRONG REASONS',channel:'NEWS 6',live:true},{cam:'push'}),
I(161,{type:'note',lines:['THE IDEA','IS SIMPLE']},{cam:'push'}),
S(162,'alley','push',[y(0,{moods:[[0,'evil']],gestures:[[0,'crossed']]})],{...Q,tags:[[.3,2.8,'THEY WANT TO BE FAMOUS',{actor:'y',dx:140,dy:-230}]]}),
I(163,{type:'note',lines:['DON\'T GIVE THEM','WHAT THEY WANT'],cross:true},{cam:'push'}),
I(164,{type:'note',lines:['SAY THE NAMES','OF THE VICTIMS']},{cam:'push'}),
S(165,'alley','pull',[y(0,{moods:[[0,'sad']],gestures:[[0,'idle']]})],{...Q,fx:[[.8,'gloom',{target:'y'}]],tags:[[.5,3.4,'FADE INTO SILENCE',{actor:'y',dx:140,dy:-210}]]}),
S(166,'alley',cl('y',1.9,2.3),[y(0,{moods:[[0,'fear']],gestures:[[0,'handsFace']]})],{...Q,titles:[[2.9,3.6,'DAY 38',{y:190,color:'#ffd24a'}]],tags:[[.3,2.6,'THE WORST PUNISHMENT',{actor:'y',dx:140,dy:-210}]]}),
// ---------- день 38: сообщение ----------
S(167,off,'pull',[y([-.6,4.5],{pose:'sit',moods:[[0,'tired']],gestures:[[0,'idle']]})],{...Q,tags:[[.4,3.4,'TUESDAY · 2 PM',{xy:[960,260]}]]}),
S(168,off,cl('y',1.8,2.1),[y([-.6,4.5],{pose:'sit',moods:[[0,'worry']],gestures:[[0,'think']]})],{...Q,thinks:[['words','name','We won\'t say your name.','y']]}),
I(169,{type:'phone',mode:'chat',title:'New message',msgs:[[.4,'I\'m here.','me']]},{cam:'push'}),
I(170,{type:'phone',mode:'chat',title:'New message',msgs:[[.2,'I\'m here.','me'],[1,'I\'m real.','me'],[2,'I\'m smarter than you.','me']]},{cam:'push'}),
S(171,off,cl('y',1.8,2.1),[y([-.6,4.5],{pose:'sit',moods:[[0,'evil']],gestures:[[0,'think']]})],{...Q,tags:[[.3,1.7,'"IT\'S A GAME"',{actor:'y',dx:140,dy:-210}]]}),
S(172,off,cl('y',1.9,2.3),[y([-.6,4.5],{pose:'sit',moods:[[0,'worry'],[2.4,'sad']]})],{...Q,tags:[[.3,2.2,'A SMALL RISK',{actor:'y',dx:140,dy:-210}]]}),
S(173,off,{move:'push',zoom:[2.0,2.5],follow:'y',bgBlur:4},[y([-.6,4.5],{pose:'sit',moods:[[0,'sad'],[1.8,'fear']],gestures:[[0,'idle'],[2,'point']]})],{...Q,tags:[[.2,1.5,'NOBODY',{actor:'y',dx:140,dy:-200}]],fx:[[2.3,'check',{target:'y'}]],sfx:[[2.4,'swipe',.8]]}),
S(174,'policeStation','push',[am(0,{moods:[[0,'tired']],gestures:[[0,'phone']]})],{titles:[[.1,1.8,'6:12 AM',{y:190,color:'#ffd24a'}]]}),
S(175,'policeStation',cl('a',1.8,2.1),[am(0,{moods:[[0,'calm']],gestures:[[0,'phone']]})]),
S(176,'policeStation',{move:'push',zoom:[2.2,2.6],follow:'a',bgBlur:4},[am(0,{moods:[[0,'sleepy'],[2.2,'smug']],gestures:[[0,'idle']]})],{says:[['there','are','There you are.','a']]}),
I(177,{type:'note',lines:['THE BIGGEST MISTAKE','IS NEVER A CLUE']},{cam:'push'}),
I(178,{type:'note',lines:['NO FOOTPRINT','NO FINGERPRINT','NO LIE'],cross:true},{cam:'push'}),
S(179,off,'push',[y([-.6,4.5],{pose:'sit',moods:[[0,'evil']],gestures:[[0,'fists']]})],{...Q,tags:[[.3,2.8,'THE HUNGER',{actor:'y',dx:140,dy:-220}]]}),
I(180,{type:'note',lines:['THE NEED','TO BE KNOWN']},{cam:'punch'}),
I(181,{type:'tv',title:'DENNIS RADER · "BTK"',ticker:'30 YEARS OF SILENCE',channel:'ARCHIVE',live:false},{cam:'push'}),
I(182,{type:'counter',from:0,to:30,label:'YEARS OF SILENCE',dur:2.4},{cam:'push'}),
I(183,{type:'note',lines:['A MESSAGE','TO THE POLICE']},{cam:'push'}),
I(184,{type:'note',lines:['TO BE SEEN']},{cam:'pull'}),
I(185,{type:'note',lines:['WHAT PUT HIM','IN HANDCUFFS']},{cam:'push'}),
I(186,{type:'counter',from:0,to:2,label:'DAYS · NOT WEEKS',dur:1.6},{cam:'push',titles:[[2.5,3.8,'DAY 40',{y:190,color:'#e5262d'}]]}),
// ---------- день 40: стук в дверь ----------
S(187,'kitchen','pull',[y(0,{moods:[[0,'tired']],gestures:[[0,'coffee']]})],{...Q,tags:[[.3,2.4,'THURSDAY EVENING',{xy:[960,260]}]]}),
S(188,'kitchen',cl('y',1.8,2.1),[y(0,{moods:[[0,'shock']],reacts:[[.4,'flinch']]})],{...Q,fx:[[.4,'exclaim',{target:'y'}]],sfx:[[.3,'thud',.8]]}),
S(189,'hallway','push',[y(0,{moods:[[0,'fear']],moves:[{t0:.2,t1:1.6,to:[0,5.4]}]})],Q),
S(190,'hallway',cl('y',1.9,2.2),[y(0,{moods:[[0,'fear']],gestures:[[0,'idle']]})],Q),
];
