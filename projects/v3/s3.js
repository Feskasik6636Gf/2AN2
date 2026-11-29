const {S,A,I,cl,co,md,fl}=require('./lib');
const C=require('./cast');
const h=(slot,o={})=>A('h',C.Y,slot,o);
const mk=(id,ch)=>(slot,o={})=>A(id,ch,slot,o);
const a=mk('a',C.AM),cap=mk('p',C.CAP),mum=mk('u',C.MUM),anch=mk('n',C.ANCH),det=mk('d',C.DET2),suit=mk('s',C.SUIT);
const N=n=>({neon:'DAY '+n});
const PR={x:[-5,5],z:[6.5,9],n:16,blurFar:6};
module.exports=[
// ===== День 30: пресс-конференция =====
S(117,'studio','pull',[a([0,4.2],{moods:[[0,'worry']]})],{crowd:PR,neon:'DAY 30',neonActor:'a',neonColor:'#ffd24a'}),
S(118,'studio','track',[a([-3,4.6],{moods:[[0,'worry']],moves:[{t0:.2,t1:3.4,to:[0,4.2]}]})],{crowd:PR,fx:[[1,'flash',{}]]}),
S(119,'studio',cl('a',1.8,2.1),[a([0,4.2],{moods:[[0,'angry']]})],{fgHeads:[[-3,2.4],[2.4,2.7,true]],fgBlur:12}),
S(120,'studio',cl('a',1.9,2.2),[a([0,4.2],{moods:[[0,'angry']],gestures:[[0,'point']]})],{says:[[5,-1,'I know you\'re watching.','a']]}),
I(121,{type:'tv',title:'PRESS CONFERENCE',ticker:'I KNOW YOU THINK NO ONE SEES YOU',channel:'NEWS 6',live:true}),
S(122,'studio','pull',[a([0,4.2],{moods:[[0,'angry'],[3.3,'sad']],moves:[{t0:3.6,t1:5,to:[3.4,4.6]}],talk:[[0,3.2]]})],{says:[[0,11,'We won\'t say your name.','a']],crowd:PR}),
S(123,'livingRoom',cl('h',1.7,2.0),[h(0,{pose:'sit',moods:[[0,'fear']],reacts:[[.3,'tremble']]})],{fx:[[2.2,'vhsRewind',{}]],...N(30)}),
S(124,'livingRoom',cl('h',1.9,2.3),[h(0,{pose:'sit',moods:[[0,'worry']]})],{thinks:[[0,-1,'We won\'t say your name.','h']],...N(30)}),
S(125,'bedroom','pull',[h(0,{pose:'lie',moods:[[0,'tired']]})],{fx:[[.4,'zzz',{target:'h'}]],...N(31)}),
S(126,'bedroom',cl('h',1.8,2.1),[h(0,{pose:'sit',moods:[[0,'disgust']],gestures:[[0,'hips']]})],{tags:[[.3,2.8,'A STONE',{actor:'h',dx:150,dy:-60}]],fx:[[.8,'gloom',{target:'h'}]],...N(31)}),
S(127,'bedroom',{move:'punch',zoom:[1.3,1.9],follow:'h'},[h(0,{pose:'sit',moods:[[0,'shock']],reacts:[[.2,'flinch']]})],{...N(31)}),
I(128,{type:'note',lines:['A REAL','CAMPAIGN']}),
I(129,{type:'tv',title:'NO NOTORIETY',ticker:'CAMPAIGN LAUNCHED IN 2015',channel:'NEWS 6',live:false}),
S(130,'studio',cl('n',1.6,1.9),[anch(0,{moods:[[0,'sad']],gestures:[[0,'talk']]})],{tags:[[.3,3.2,'THE WRONG REASONS',{actor:'n',dx:150,dy:-200}]],fx:[[3.8,'bulb',{target:'n'}]]}),
S(131,'studio','push',[anch(0,{moods:[[0,'angry']],gestures:[[0,'point']]})],{says:[[6,-1,'Don\'t give them what they want.','n']]}),
I(132,{type:'note',lines:['SAY THEIR NAMES','TELL THEIR STORIES','LET HIM FADE']}),
S(133,'cityNight','pull',[h(0,{moods:[[0,'fear']],reacts:[[.4,'tremble']]})],{neon:'NOBODY',neonColor:'#8a8f9a',fx:[[.6,'gloom',{target:'h'}]]}),
// ===== День 38: сообщение =====
S(134,'office','pull',[h(0,{pose:'sit',moods:[[0,'tired']]})],{...N(38)}),
S(135,'office',cl('h',1.8,2.1),[h(0,{pose:'sit',moods:[[0,'tired'],[2,'worry']]})],{thinks:[[6,-1,'We won\'t say your name.','h']],...N(38)}),
S(136,'office','push',[h(0,{pose:'sit',moods:[[0,'worry']],gestures:[[0,'phone']],prop:'phone'})],{fx:[[1.4,'notification',{target:'h'}]],...N(38)}),
I(137,{type:'phone',mode:'chat',title:'New message',msgs:[[.4,'I\'m here.','me']]}),
S(138,'office',cl('h',1.8,2.1),[h(0,{pose:'sit',moods:[[0,'evil']]})],{says:[[3,-1,'I\'m smarter than you.','h']],...N(38)}),
S(139,'office',cl('h',1.9,2.2),[h(0,{pose:'sit',moods:[[0,'wink']]})],{says:[[0,2,'It\'s a game.','h']],...N(38)}),
S(140,'office','pull',[h(0,{pose:'sit',moods:[[0,'sad']]})],{thinks:[[5,-1,'It\'s not a game.','h']],...N(38)}),
S(141,'office',{move:'punch',zoom:[1.4,2.0],follow:'h'},[h(0,{pose:'sit',moods:[[0,'fear']],gestures:[[0,'point']]})],{sfx:[[2.6,'swipe',.8]],fx:[[2.7,'check',{target:'h'}]],...N(38)}),
S(142,'policeStation',cl('a',1.7,2.0),[a(0,{pose:'sit',moods:[[0,'worry']],gestures:[[0,'phone']]})],{titles:[[.1,2.6,'6:12 AM',{y:190,color:'#ffd24a'}]]}),
S(143,'policeStation',cl('a',1.9,2.2),[a(0,{moods:[[0,'sleepy']]})],{}),
S(144,'policeStation',cl('a',2.0,2.3),[a(0,{moods:[[0,'smug']]})],{says:[[0,2,'There you are.','a']]}),
I(145,{type:'note',lines:['A FOOTPRINT','A FINGERPRINT','A LIE'],cross:true}),
S(146,'bedroom',cl('h',1.8,2.1),[h(0,{moods:[[0,'evil']]})],{neon:'HUNGER',neonColor:'#e5262d',fx:[[.8,'steam',{target:'h'}]]}),
I(147,{type:'tv',title:'BTK',ticker:'HE NEEDED TO BE KNOWN',channel:'NEWS 6',live:false}),
I(148,{type:'counter',from:0,to:30,label:'YEARS OF SILENCE'}),
S(149,'basement','push',[suit(0,{pose:'sit',moods:[[0,'tired']]})],{}),
S(150,'basement',cl('s',1.7,2.0),[suit(0,{pose:'sit',moods:[[0,'evil']],gestures:[[0,'phone']],prop:'phone'})],{fx:[[1.6,'notification',{target:'s'}]]}),
S(151,'policeStation',md('p',1.2,1.45),[cap([-.6,4.5],{moods:[[0,'wow']]}),det([.9,4.6],{moods:[[0,'shock']]})],{fx:[[1.4,'exclaim',{target:'p'}]]}),
S(152,'policeStation','pull',[suit([0,4.6],{moods:[[0,'sad']],gestures:[[0,'crossed']]}),cap([-1.6,4.8],{moods:[[0,'angry']]}),det([1.7,4.8],{moods:[[0,'angry']]})],{tags:[[.4,2.6,'HANDCUFFS',{actor:'s',dx:150,dy:-150}]]}),
// ===== День 40: стук в дверь =====
S(153,'kitchen','push',[h(0,{moods:[[0,'calm']],prop:'coffee'})],{...N(40)}),
S(154,'kitchen','pull',[h(0,{moods:[[0,'calm'],[3.2,'worry']],prop:'coffee',facing:[[3.4,-1]]})],{titles:[[.1,2.6,'THURSDAY EVENING',{y:190,color:'#ffd24a'}]],sfx:[[3.1,'thud',.8]],fx:[[3.2,'exclaim',{target:'h'}]],...N(40)}),
S(155,'hallway','track',[h([-.6,4.4],{moods:[[0,'worry']],moves:[{t0:.4,t1:4.2,to:[.2,8.8]}]})],{...N(40)}),
S(156,'hallway',{move:'push',zoom:[1.6,2.2],focus:[960,400]},[a([.2,9],{moods:[[0,'sad']]})],{}),
S(157,'hallway',cl('h',1.8,2.1),[h(0,{moods:[[0,'fear']]})],{fx:[[.3,'timer',{target:'h'}]],thinks:[[3,-1,'Run?','h']],...N(40)}),
S(158,'hallway','pull',[h([-.6,4.4],{moods:[[0,'sad']],reacts:[[1.2,'slump']]})],{...N(40)}),
S(159,'hallway',cl('h',1.9,2.2),[h(0,{moods:[[0,'tired']]})],{fx:[[.8,'sweat',{target:'h'}]],...N(40)}),
S(160,'hallway','push',[h([-.6,4.4],{moods:[[0,'fear']],gestures:[[0,'idle']]}),a([.8,4.6],{moods:[[0,'worry']],gestures:[[0,'salute']]})],{says:[[8,-1,'My name is Amara Okafor.','a']]}),
S(161,'hallway',cl('a',1.7,2.0),[a([.8,4.6],{moods:[[0,'sad']],gestures:[[0,'talk']]}),h([-.6,4.4],{moods:[[0,'fear']]})],{says:[[0,6,'I think you know why I\'m here.','a']]}),
S(162,'meetingRoom','pull',[h([1.6,3.6],{pose:'sit',moods:[[0,'fear']]}),a([-1.6,3.4],{pose:'sit',moods:[[0,'worry']]})],{...N(40)}),
S(163,'meetingRoom',{move:'push',zoom:[1.8,2.4],focus:[960,640],bgBlur:3},[h([1.6,3.6],{pose:'sit',moods:[[0,'fear']]}),a([-1.6,3.4],{pose:'sit',moods:[[0,'worry']]})],{tags:[[.2,2.2,'A CUP OF WATER',{xy:[960,640],dx:100,dy:-140}]]}),
S(164,'meetingRoom',cl('h',1.8,2.1),[h([1.6,3.6],{pose:'sit',moods:[[0,'smug']]})],{thinks:[[0,-1,'I\'ll be so calm.','h']]}),
S(165,'studio',cl('s',1.7,2.0),[suit(0,{moods:[[0,'smug']],gestures:[[0,'crossed']]})],{fx:[[.4,'sparkles',{target:'s'}]]}),
S(166,'meetingRoom',cl('h',2.0,2.4),[h([1.6,3.6],{pose:'sit',moods:[[0,'sad']],reacts:[[.4,'tremble']]}),a([-1.6,3.4],{pose:'sit',moods:[[0,'worry']]})],{}),
S(167,'meetingRoom',md('a',1.2,1.4),[a([-1.6,3.4],{pose:'sit',moods:[[0,'sad']]}),h([1.6,3.6],{pose:'sit',moods:[[0,'fear']]})],{}),
S(168,'meetingRoom','panR',[a([-1.6,3.4],{pose:'sit',moods:[[0,'worry']],prop:'book',gestures:[[0,'book']]}),h([1.6,3.6],{pose:'sit',moods:[[0,'fear']]})],{}),
];
