const {S,A,I,cl,co,md,fl}=require('./lib');
const C=require('./cast');
const h=(slot,o={})=>A('h',C.H,slot,o);
const sq={x:[-6,6],z:[8,13],blurFar:8};
module.exports=[
// ---------- сжигание палочек (повтор холодного открытия) ----------
S(132,'carnival',fl('h','panR'),[h([-3,5.4],{gestures:[[0,'box']],moods:[[0,'calm']],moves:[{t0:.2,t1:3.7,to:[.4,5.4]}]})],{neon:true,crowd:{...sq,n:26}}),
S(133,'carnival',{move:'push',zoom:[1.3,1.55],follow:'h'},[h([0,5.4],{Y:.7,gestures:[[0,'box']],moods:[[0,'smug']],reacts:[[.2,'jump']]})],{neon:true,crowd:{...sq,n:26}}),
S(134,'carnival','pull',[h([0,5.4],{Y:.7,gestures:[[0,'box']],moods:[[0,'calm']]})],{neon:true,crowd:{x:[-6,6],z:[7,12],n:44,blurFar:8}}),
S(135,'carnival',md('h',1.3,1.55),[h([0,5.4],{Y:.7,gestures:[[0,'box']],moods:[[0,'smug']]})],{neon:true,fx:[[1.4,'confetti',{target:'h'}]],crowd:{...sq,n:30}}),
S(136,'carnival',cl('h',1.8,2.1),[h([0,5.4],{Y:.7,gestures:[[0,'point']],moods:[[0,'angry']],talk:[[0,1.6]]})],{says:[['these','me','These are every favor you owe me.','h']],crowd:{...sq,n:30}}),
S(137,'carnival',cl('h',1.7,2.0),[h([0,5.4],{Y:.7,gestures:[[0,'hugOpen']],moods:[[0,'love']],talk:[[0,1.8]]})],{says:[['i','them','I forgive them. All of them.','h']],fgHeads:[[-2.4,2.3],[2.4,2.5,true]],fgBlur:12,crowd:{...sq,n:30}}),
// ---------- Вавилон ----------
I(138,{type:'timeline',from:'BABYLON',marks:[[.5,'ANCIENT BABYLON','#e5262d']],span:null},{cam:'push'}),
S(139,'desert','push',[A('k',C.KING,[-.1,5],{gestures:[[0,'cheer']],moods:[[0,'smug']]})],{crowd:{x:[-5,5],z:[8,12],n:14},tags:[[.3,2,'CLEAN SLATE',{actor:'k',dx:130,dy:-230}]],fx:[[1.1,'stamp',{target:'k'}]]}),
I(140,{type:'note',lines:['DEBTS: WIPED OUT','SLAVES: FREED','FIELDS: RETURNED']},{cam:'push'}),
S(141,'desert','pull',[A('k',C.KING,[0,5],{gestures:[[0,'hugOpen']],moods:[[0,'joy']]}),A('f',C.FARM,[-1.9,5.2],{gestures:[[0,'cheer']],moods:[[0,'joy']]}),A('f2',C.ISL2,[2,5.3],{gestures:[[0,'cheer']],moods:[[0,'laugh']]})],{crowd:{x:[-5,5],z:[8,12],n:20}}),
S(142,'kitchen',{move:'hold',zoom:[1.8,1.85],follow:'h',bgBlur:3},[h(0,{moods:[[0,'worry']]})],{thinks:[[null,null,'Start again.','h']]}),
S(143,'carnival','punch',[h([-.5,5.4],{gestures:[[0,'match']],moods:[[0,'evil']]})],{neon:true,fx:[[1.2,'fire',{target:'h'}]],crowd:{...sq,n:30}}),
S(144,'carnival',cl('r',1.8,2.1),[A('r',C.RUV,[3.2,6.2],{moods:[[0,'shock']],reacts:[[.2,'flinch']]})],{crowd:{...sq,n:20}}),
S(145,'carnival',cl('h',1.7,1.95),[h([0,5.4],{moods:[[0,'calm'],[1.4,'love']],gestures:[[0,'idle']]})],{fx:[[.3,'sparkles',{target:'h'}]]}),
S(146,'carnival','pull',[h([0,5.4],{moods:[[0,'smug']]})],{fx:[[.1,'smokePuff',{target:'h'}]],crowd:{...sq,n:30}}),
// ---------- зима ----------
S(147,'cafeInside','push',[h(0,{moods:[[0,'sad']],gestures:[[0,'shrug']]})],{tags:[[.4,2.4,'POOREST BAKER IN TOWN',{actor:'h',dx:-250,dy:-210}]]}),
S(148,'snowStreet','pull',[h([0,5.6],{moods:[[0,'sad']],gestures:[[0,'crossed']]})],{fx:[[.1,'snowfall',{target:'h'}]]}),
S(149,'cafeInside',cl('h',1.7,2.0),[h(0,{moods:[[0,'worry']],gestures:[[0,'handsFace']]})],{thinks:[[null,null,'Was it a mistake?','h']]}),
S(150,'livingRoom','push',[A('a',C.ADA,[.2,3.8],{pose:'floor',moods:[[0,'sad']],gestures:[[0,'idle']]})],{fx:[[.2,'snowfall',{target:'a'}]]}),
S(151,'kitchen','push',[h(0,{moods:[[0,'sad']],gestures:[[0,'crossed']],reacts:[[.4,'tremble']]})],{tags:[[.4,3,'COLD OVEN',{actor:'h',dx:150,dy:-150}]]}),
S(152,'cafeInside',cl('h',1.7,2.0),[h(0,{moods:[[0,'wow']],reacts:[[.2,'flinch']]})],{fx:[[.2,'exclaim',{target:'h'}]]}),
S(153,'snowStreet','push',[A('t',C.TOM,[0,5.6],{gestures:[[0,'shoe']],moods:[[0,'joy']]})],{tags:[[.5,2.8,'TOMAS',{actor:'t',dx:140,dy:-180}]]}),
S(154,'cafeInside',{move:'push',zoom:[2.0,2.4],focus:[1000,860],bgBlur:3},[h([-.9,4.6],{moods:[[0,'wow']]}),A('t',C.TOM,[.9,4.6],{gestures:[[0,'shoe']],moods:[[0,'joy']]})],{tags:[[.3,1.4,'NEW SHOES',{xy:[1000,800],dx:140,dy:-120}]]}),
S(155,'cafeInside','push',[h([-.8,4.6],{moods:[[0,'worry']],gestures:[[0,'talk']]}),A('t',C.TOM,[.9,4.6],{moods:[[0,'smug']],gestures:[[1.6,'shrug']]})],{says:[['what','owe','What do I owe you?','h']],neon:true}),
S(156,'cafeInside',cl('t',1.8,2.1),[A('t',C.TOM,0,{moods:[[0,'joy']],gestures:[[0,'talk']],reacts:[[.2,'nod']]})],{says:[['you','roof','You forgave my roof.','t']]}),
S(157,'cafeInside','push',[A('f',C.FARM,[-.8,4.6],{gestures:[[0,'box']],moods:[[0,'joy']]}),h([.9,4.6],{moods:[[0,'wow']]})],{tags:[[.4,2.8,'A BAG OF FLOUR',{actor:'f',dx:-230,dy:-150}]],neon:true}),
S(158,'cafeInside','panR',[A('r',C.ROOF,[-2.2,4.6],{gestures:[[0,'box']],moves:[{t0:0,t1:1.2,to:[-1.2,4.6]}]}),A('d',C.DOC,[-.2,4.7],{gestures:[[0,'wave']],moods:[[0,'joy']]}),A('b',C.BARB,[1.4,4.6],{gestures:[[0,'wave2']],moods:[[0,'joy']]})],{neon:false}),
S(159,'cafeInside','pull',[h([0,4.6],{moods:[[0,'wow']],gestures:[[0,'cheer']]})],{neon:true,crowd:{x:[-3,3],z:[6,9],n:22}}),
S(160,'cafeInside',{move:'pull',zoom:[1.4,1.0]},[h([0,4.6],{moods:[[0,'love']],gestures:[[0,'hugOpen']]})],{neon:true,fx:[[.4,'sparkles',{target:'h'}]],crowd:{x:[-3,3],z:[6,9],n:26}}),
S(161,'cafeInside',cl('h',1.7,2.0),[h(0,{moods:[[0,'love']],gestures:[[0,'pray']]})],{fx:[[.3,'hearts',{target:'h'}]]}),
// ---------- кольцо Кула ----------
S(162,'library','push',[A('p',C.SCRIBE,0,{gestures:[[0,'book']],moods:[[0,'smug']]})]),
I(163,{type:'map',dots:12,label:'TROBRIAND ISLANDS'},{cam:'push'}),
S(164,'harbor','panR',[A('i1',C.ISL,[-1,6],{gestures:[[0,'wave']],moods:[[0,'joy']]}),A('i2',C.ISL2,[1.2,6.1],{gestures:[[0,'wave2']],moods:[[0,'joy']]})],{tags:[[.4,5.6,'THE KULA RING',{xy:[960,620],dx:-120,dy:-300}]]}),
I(165,{type:'note',lines:['SHELLS','WORTH NOTHING'],cross:true},{cam:'push'}),
S(166,'beach','push',[A('i1',C.ISL,[-.8,5],{gestures:[[0,'money']],moods:[[0,'joy']]}),A('i2',C.ISL2,[.8,5.2],{gestures:[[0,'idle']],moods:[[0,'wow']]})]),
S(167,'beach',cl('i1',1.7,2.0),[A('i1',C.ISL,[-.4,5],{gestures:[[0,'hugOpen']],moods:[[0,'love']],talk:[[0,3]]})],{titles:[[1.4,3.7,'PASS IT ON',{y:200,color:'#7bd88f'}]]}),
S(168,'streetDay','push',[h([-.7,5.6],{gestures:[[0,'loaf']],moods:[[0,'joy']]}),A('n1',C.N1,[.8,5.7],{gestures:[[0,'cheer']],moods:[[0,'love']]})],{neon:true,crowd:{x:[-5,5],z:[8,12],n:14}}),
S(169,'streetDay',cl('h',1.7,2.0),[h([0,5.6],{moods:[[0,'wow']],gestures:[[0,'idle']]})],{fx:[[.3,'bulb',{target:'h'}]]}),
S(170,'bridge',{move:'track',follow:'h',zoom:[1.15,1.3]},[h([-2.4,5.9],{moods:[[0,'joy']],moves:[{t0:0,t1:2.8,to:[1.6,5.9]}]}),A('t',C.TOM,[-3.4,6],{moods:[[0,'joy']],moves:[{t0:.2,t1:3,to:[.5,6]}]})],{neon:true}),
S(171,'parkSunset',cl('h',1.7,1.95),[h([-.2,5],{moods:[[0,'shy']],gestures:[[0,'pocket']]})]),
S(172,'parkSunset','push',[h([-.6,5],{moods:[[0,'love']],gestures:[[0,'hug']]}),A('n1',C.N1,[.7,5.1],{moods:[[0,'love']],gestures:[[0,'hug']]})],{neon:true,fx:[[.4,'hearts',{target:'h'}]],crowd:{x:[-4,4],z:[7,10],n:10}}),
S(173,'cafeInside','panR',[A('n1',C.N1,[-2,4.6],{gestures:[[0,'box']],moods:[[0,'joy']]}),A('n2',C.N2,[-.5,4.7],{gestures:[[0,'loaf']],moods:[[0,'joy']]}),A('a',C.ADA,[1.2,4.7],{gestures:[[0,'hug']],moods:[[0,'love']]}),h([2.6,4.6],{moods:[[0,'wow']]})],{tags:[[2.4,4,'A KITTEN FOR ADA',{actor:'a',dx:-250,dy:-130}]]}),
S(174,'cafeInside','push',[h(0,{moods:[[0,'joy']],gestures:[[0,'cheer']]})],{neon:true,fx:[[.2,'statBar',{target:'h'}]]}),
I(175,{type:'note',lines:['CHARGED:','NOBODY']},{cam:'pull'}),
];
