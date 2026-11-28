const {S,A,I,cl,co,md,fl}=require('./lib');
const C=require('./cast');
const h=(slot,o={})=>A('h',C.H,slot,o);
const sq={x:[-6,6],z:[8,13],blurFar:8};
module.exports=[
// ---------- незнакомец с монетой ----------
S(176,'cafeInside','push',[A('s',C.STR,[-2.6,4.6],{moods:[[0,'tired']],moves:[{t0:.2,t1:3.2,to:[.9,4.6]}]}),h([-.7,4.6],{moods:[[0,'wow']],gestures:[[0,'loaf']]})],{fx:[[.3,'dustRun',{target:'s'}]],tags:[[2.2,4.3,'THE STRANGER',{actor:'s',dx:140,dy:-220}]]}),
S(177,'road',{move:'track',follow:'s',zoom:[1.1,1.25]},[A('s',C.STR,[-3,5.8],{moods:[[0,'tired']],moves:[{t0:.1,t1:2.8,to:[1.4,5.8]}]})],{tags:[[.4,2.8,'FAR FROM HOME',{actor:'s',dx:130,dy:-220}]]}),
S(178,'cafeInside',{move:'push',zoom:[2.0,2.4],follow:'s',bgBlur:3},[A('s',C.STR,[.6,4.6],{gestures:[[0,'coin']],moods:[[0,'calm']]}),h([-.9,4.6],{moods:[[0,'wow']]})],{tags:[[.4,2.2,'A SMALL ROUND PIECE OF METAL',{actor:'s',dx:-420,dy:-120}]]}),
S(179,'cafeInside',cl('h',1.7,2.0),[h(0,{gestures:[[0,'coin']],moods:[[0,'wow']]})],{fx:[[.4,'sparkles',{target:'h'}]]}),
I(180,{type:'counter',from:0,to:1,label:'COIN — A FACE STAMPED ON ONE SIDE',icon:'money',dur:1.0},{cam:'punch'}),
S(181,'cafeInside','push',[A('s',C.STR,[.9,4.6],{gestures:[[0,'coin']],moods:[[0,'smug']]}),h([-.8,4.6],{moods:[[0,'worry']]})],{says:[['im','baker',"I'm told you're the baker.",'s']],neon:true}),
S(182,'cafeInside',cl('s',1.7,2.0),[A('s',C.STR,[.8,4.6],{gestures:[[0,'shrug']],moods:[[0,'tired']]})],{says:[['i','want',"I don't have anything you want.",'s']]}),
S(183,'cafeInside','push',[A('s',C.STR,[.9,4.6],{gestures:[[0,'coin']],moods:[[0,'smug']]}),h([-.8,4.6],{gestures:[[0,'loaf']],moods:[[0,'worry']]})],{neon:true}),
I(184,{type:'map',dots:90,label:'ANYONE · ANYWHERE'},{cam:'pull'}),
S(185,'cafeInside',cl('h',1.7,2.0),[h(0,{gestures:[[0,'coin']],moods:[[0,'worry']]})],{tags:[[.3,2.4,'1 COIN = 1 LOAF',{actor:'h',dx:-240,dy:-180}]]}),
S(186,'cafeInside','push',[h([-.8,4.6],{gestures:[[0,'coin']],moods:[[0,'worry']],talk:[[.9,2]]}),A('s',C.STR,[.9,4.6],{moods:[[0,'smug']]})],{says:[['where','it','Where did you get it?','h']],neon:true}),
S(187,'cafeInside',cl('s',1.7,2.0),[A('s',C.STR,[.8,4.6],{moods:[[0,'smug'],[1.3,'evil']],gestures:[[0,'talk']]})],{says:[['i','it','I made it.','s']]}),
S(188,'cafeInside',{move:'push',zoom:[2.2,2.6],follow:'h',bgBlur:4},[h(0,{gestures:[[0,'coin']],moods:[[0,'shock']]})],{titles:[[1.2,2.1,'A COIN',{y:200,color:'#ffd24a'}]]}),
S(189,'cafeInside',cl('h',1.7,2.0),[h(0,{gestures:[[0,'coin']],moods:[[0,'worry']]})],{thinks:[['its','time',"It's only a matter of time.",'h']]}),
S(190,'cafeInside',{move:'pull',zoom:[1.4,1.0]},[h([-.8,4.6],{gestures:[[0,'coin']],moods:[[0,'worry']]}),A('s',C.STR,[.9,4.6],{moods:[[0,'smug']]})],{neon:true}),
S(191,'cafeInside',cl('h',1.8,2.1),[h(0,{gestures:[[0,'coin']],moods:[[0,'smug']]})],{thinks:[[null,null,'Someone always invents it.','h']]}),
// ---------- сигареты, камни Яп ----------
S(192,'jailCell','push',[A('p1',C.POW,[-.6,4],{gestures:[[0,'crossed']],moods:[[0,'tired']]}),A('p2',C.POW2,[.7,4.2],{gestures:[[0,'coffee']],moods:[[0,'joy']]})],{tags:[[.4,4.3,'CIGARETTES = CURRENCY',{actor:'p2',dx:130,dy:-210}]]}),
I(193,{type:'note',lines:['SMALL','SHINY','PORTABLE','TRUSTED']},{cam:'push'}),
S(194,'harbor','pull',[A('i1',C.ISL,[-.8,6],{gestures:[[0,'point']],moods:[[0,'smug']]}),A('i2',C.ISL2,[.9,6.1],{gestures:[[0,'think']],moods:[[0,'wow']]})],{tags:[[.4,3.9,'YAP: GIANT STONE DISCS',{xy:[960,640],dx:-130,dy:-300}]]}),
S(195,'beach',md('i1',1.3,1.5),[A('i1',C.ISL,[-.4,5],{gestures:[[0,'fists']],moods:[[0,'angry']],reacts:[[.2,'tremble']]})]),
S(196,'harbor','push',[A('i1',C.ISL,[-.8,6],{gestures:[[0,'point']],moods:[[0,'sad']]}),A('i2',C.ISL2,[.9,6.1],{gestures:[[0,'shrug']],moods:[[0,'joy']]})],{fx:[[.4,'bubbles',{target:'i1'}]],tags:[[2,4.8,'STILL HIS',{actor:'i1',dx:130,dy:-200}]]}),
S(197,'assembly','pull',[h([0,13.5],{moods:[[0,'wow']],gestures:[[0,'shrug']]})],{crowd:{x:[-6,6],z:[9,13],n:46},fgHeads:[[-2.6,2.4],[2.4,2.6,true]],fgBlur:12}),
// ---------- развязка ----------
S(198,'cafeInside','push',[h([-.8,4.6],{gestures:[[0,'coin']],moods:[[0,'worry']]}),A('s',C.STR,[.9,4.6],{moods:[[0,'smug']]})],{neon:true,tags:[[1.7,3.8,'A WORLD OF FACES',{actor:'h',dx:-250,dy:-170}]]}),
S(199,'cafeInside',cl('h',1.7,2.0),[h(0,{gestures:[[0,'stick']],moods:[[0,'worry']]})],{tags:[[.3,2.6,'A WORLD OF PROMISES',{actor:'h',dx:-300,dy:-180}]]}),
S(200,'cafeInside','push',[A('s',C.STR,[.9,4.6],{gestures:[[0,'coin']],moods:[[0,'smug']],talk:[[1.4,3.2]]}),h([-.8,4.6],{moods:[[0,'worry']]})],{says:[['so','deal','So… do we have a deal?','s']],neon:true}),
S(201,'cafeInside','panL',[A('a',C.ADA,[-1.2,4.6],{pose:'floor',gestures:[[0,'hug']],moods:[[0,'love']]})],{tags:[[.4,2,'ADA + KITTEN',{actor:'a',dx:130,dy:-100}]]}),
S(202,'garage','panR',[A('t',C.TOM,[.6,4.7],{gestures:[[0,'punch']],moods:[[0,'joy']]})],{tags:[[.4,2.2,'FIXING A HINGE',{actor:'t',dx:130,dy:-190}]]}),
S(203,'streetDay',{move:'pull',zoom:[1.4,1.0],follow:'h'},[h([0,5.5],{gestures:[[0,'loaf']],moods:[[0,'love']]}),A('s',C.STR,[1.2,5.6],{moods:[[0,'wow']]})],{neon:true,crowd:{x:[-5,5],z:[7,12],n:30}}),
S(204,'streetDay',cl('h',1.8,2.1),[h([0,5.5],{gestures:[[0,'loaf']],moods:[[0,'love']],talk:[[0,1.5]]})],{says:[['not','free','For free.','h']]}),
S(205,'streetDay','push',[A('s',C.STR,[.8,5.5],{moods:[[0,'laugh']],reacts:[[.3,'laughShake']]}),h([-.8,5.5],{moods:[[0,'joy']]})]),
S(206,'streetDay',fl('s','panL'),[A('s',C.STR,[0,5.7],{moods:[[0,'smug']],gestures:[[0,'coin']],moves:[{t0:.2,t1:1.6,to:[-3.4,5.7]}],facing:[[0,-1]]})]),
S(207,'streetDay',{move:'push',zoom:[2.3,2.7],focus:[960,940],bgBlur:3},[h([0,5.5],{moods:[[0,'smug']],gestures:[[0,'hips']]})],{tags:[[.3,2.8,'NEW SHOES',{xy:[960,900],dx:160,dy:-130}]]}),
S(208,'kitchen','push',[h(0,{moods:[[0,'calm']],gestures:[[0,'shrug']]})],{tags:[[.2,1.0,'NO BOX',{xy:[1100,700],dx:0,dy:-110}]]}),
S(209,'kitchen',cl('h',1.7,2.0),[h(0,{moods:[[0,'smug']],gestures:[[0,'shrug']]})]),
S(210,'carnival','pull',[h([0,5.4],{gestures:[[0,'match']],moods:[[0,'evil']]})],{neon:true,fx:[[1.6,'fire',{target:'h'}]],crowd:{x:[-6,6],z:[7,12],n:44,blurFar:8}}),
I(211,{type:'note',lines:['MONEY','= A STORY WE TELL','TO MAKE TRUST EASIER']},{cam:'push'}),
S(212,'cafeInside','push',[h(0,{gestures:[[0,'think']],moods:[[0,'wow']]})],{neon:true}),
S(213,'cafeInside',{move:'pull',zoom:[1.3,1.0]},[h([0,4.6],{gestures:[[0,'hugOpen']],moods:[[0,'love']]})],{neon:true,crowd:{x:[-3,3],z:[6,9],n:30}}),
S(214,'cafeInside',{move:'hold',zoom:[1.8,1.85],follow:'h',bgBlur:3},[h(0,{moods:[[0,'worry']],gestures:[[0,'idle']]})]),
S(215,'kitchen',{move:'push',zoom:[1.2,1.55],follow:'h'},[h(0,{gestures:[[0,'box']],moods:[[0,'wink']],talk:[[0,3]]})],{neon:true,titles:[[.2,2.9,'FORGIVE… OR KEEP THE BOX?',{y:170,color:'#ffd24a'}]]}),
];
