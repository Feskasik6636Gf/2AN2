const {S,A,I,cl,co,md,fl}=require('./lib');
const C=require('./cast');
const h=(slot,o={})=>A('h',C.Y,slot,o);
const mk=(id,ch)=>(slot,o={})=>A(id,ch,slot,o);
const a=mk('a',C.AM),dan=mk('x',C.DAN),dau=mk('y',C.DAU),pri=mk('q',C.PRI),wal=mk('w',C.WAL),boy=mk('v',C.BOY),old=mk('o',C.OLD),nur=mk('n',C.NUR),mum=mk('u',C.MUM),bro=mk('z',C.BRO),judge=mk('j',C.JUDGE);
const M=[a([-1.6,3.4],{pose:'sit'}),h([1.6,3.6],{pose:'sit'})];
module.exports=[
S(169,'stadium','push',[dan([-.6,5],{moods:[[0,'joy']],gestures:[[0,'wave']]}),boy([.8,5.2],{moods:[[0,'laugh']],gestures:[[0,'cheer']]})],{tags:[[.4,3.6,'DANIEL REYES, 31',{actor:'x',dx:150,dy:-230}]]}),
S(170,'bedroom',cl('y',1.7,2.0),[dau(0,{pose:'sit',moods:[[0,'love'],[2.8,'cry']],gestures:[[0,'phone']],prop:'phone'})],{says:[[5,-1,'Hi, this is Dan...','y']],fx:[[3,'tears',{target:'y'}]]}),
S(171,'hospitalHall','push',[pri(0,{moods:[[0,'joy']],prop:'book'})],{tags:[[.4,3.4,'PRIYA NAIR, 26',{actor:'q',dx:150,dy:-220}]]}),
S(172,'hospitalHall',cl('q',1.7,2.0),[pri(0,{moods:[[0,'joy'],[1,'wow']],gestures:[[0,'cheer']]})],{fx:[[.8,'confetti',{target:'q'}]],tags:[[1.8,4,'ACCEPTED TO 3 HOSPITALS',{actor:'q',dx:150,dy:-200}]]}),
S(173,'suburbs','pull',[wal([-1.4,6],{moods:[[0,'joy']],gestures:[[0,'pocket']]})],{tags:[[.4,2.8,'WALTER BECK, 68',{actor:'w',dx:150,dy:-230}],[2.9,5,'HIS CATS STILL WAIT',{actor:'w',dx:-150,dy:-120}]],fx:[[1.2,'hearts',{target:'w'}]]}),
S(174,'meetingRoom',cl('a',1.7,2.0),[a([-1.6,3.4],{pose:'sit',moods:[[0,'sad']],prop:'book',gestures:[[0,'book']]}),h([1.6,3.6],{pose:'sit',moods:[[0,'fear']]})],{}),
S(175,'meetingRoom','pull',[a([-1.6,3.4],{pose:'sit',moods:[[0,'sad']],gestures:[[0,'talk']]}),h([1.6,3.6],{pose:'sit',moods:[[0,'sad']],reacts:[[1.4,'slump']]})],{}),
I(176,{type:'phone',mode:'chat',title:'Last message',msgs:[[.3,'Running late. Love you','them']]}),
S(177,'diningEvening','pull',[dau(0,{pose:'sit',moods:[[0,'sad']]})],{tags:[[.3,3,'A BIRTHDAY THAT CAME AND WENT',{actor:'y',dx:150,dy:-200}]]}),
S(178,'meetingRoom',cl('h',1.9,2.3),[h([1.6,3.6],{pose:'sit',moods:[[0,'cry']]}),a([-1.6,3.4],{pose:'sit',moods:[[0,'sad']]})],{fx:[[.5,'tears',{target:'h'}]]}),
S(179,'meetingRoom','push',[a([-1.6,3.4],{pose:'sit',moods:[[0,'sad']],prop:'book'}),h([1.6,3.6],{pose:'sit',moods:[[0,'sad']]})],{sfx:[[1.6,'thud',.7]]}),
S(180,'meetingRoom',md('a',1.2,1.45),[a([-1.6,3.4],{pose:'sit',moods:[[0,'worry']],reacts:[[.6,'lean']]}),h([1.6,3.6],{pose:'sit',moods:[[0,'fear']]})],{}),
S(181,'meetingRoom',cl('a',1.9,2.3),[a([-1.6,3.4],{pose:'sit',moods:[[0,'angry']],gestures:[[0,'talk']]})],{says:[[0,-1,'You wanted the world to know you.','a']]}),
I(182,{type:'tv',title:'WHAT THE WORLD WILL KNOW',ticker:'THEIR NAMES · DANIEL · PRIYA · WALTER',channel:'NEWS 6',live:false}),
S(183,'parkSunset','pull',[mum(0,{moods:[[0,'sad']]})],{crowd:{x:[-5,5],z:[6,10],n:20,blurFar:6}}),
I(184,{type:'note',lines:['CASE #4471'],cross:true}),
S(185,'meetingRoom','track',[a([-1.6,3.4],{moods:[[0,'sad']],moves:[{t0:.2,t1:2,to:[2.4,6]}]}),h([1.6,3.6],{pose:'sit',moods:[[0,'sad']]})],{}),
S(186,'meetingRoom',cl('a',1.8,2.1),[a([0,4.2],{moods:[[0,'sad']],gestures:[[0,'talk']]})],{says:[[0,-1,'I looked for my brother for 14 years.','a']]}),
S(187,'meetingRoom',md('a',1.2,1.4),[a([0,4.2],{moods:[[0,'sad']],facing:[[0,-1]]})],{says:[[0,-1,'I never found the person who took him.','a']]}),
S(188,'meetingRoom','pull',[a([0,4.2],{moods:[[0,'angry'],[3,'sad']],moves:[{t0:3.4,t1:4.4,to:[3,6]}],facing:[[0,-1]]})],{says:[[3,10,'I\'d have said it to his face too.','a']]}),
// ===== Эпилог =====
S(189,'courtroom','pull',[h(0,{pose:'sit',moods:[[0,'sad']]}),judge([0,8],{moods:[[0,'calm']]})].map(x=>x),{titles:[[.1,2.6,'MONTHS LATER',{y:190,color:'#ffd24a'}]]}),
S(190,'jailCell','pull',[h(0,{pose:'sit',moods:[[0,'sad']]})],{}),
S(191,'jailCell',cl('h',1.8,2.1),[h(0,{pose:'sit',moods:[[0,'sad']]})],{}),
S(192,'parkSunset','pull',[],{crowd:{x:[-6,6],z:[5,11],n:44,blurFar:8},fx:[[.3,'gloom',{}]]}),
S(193,'parkSunset',cl('v',1.8,2.1),[boy(0,{moods:[[0,'sad']],gestures:[[0,'book']]})],{}),
S(194,'parkSunset',cl('n',1.7,2.0),[nur(0,{moods:[[0,'sad']],gestures:[[0,'pray']]})],{fx:[[.4,'sparkles',{}]]}),
S(195,'parkSunset','push',[old(0,{pose:'sit',moods:[[0,'sad']]})],{}),
S(196,'parkSunset',cl('o',1.9,2.2),[old(0,{pose:'sit',moods:[[0,'love']]})],{fx:[[.6,'hearts',{target:'o'}]],tags:[[.3,2.8,'WALTER\'S CATS',{actor:'o',dx:150,dy:-150}]]}),
S(197,'jailCell','pull',[h(0,{pose:'sit',moods:[[0,'sad']]})],{neon:'NOBODY',neonColor:'#8a8f9a'}),
S(198,'concertStage','pull',[h(0,{moods:[[0,'sad']]})],{crowd:{x:[-6,6],z:[7,11],n:30,blurFar:6,back:true},fx:[[.4,'spotlight',{target:'h'}]],neon:'NOBODY',neonColor:'#8a8f9a'}),
S(199,'concertStage',cl('h',1.9,2.2),[h(0,{moods:[[0,'cry']]})],{fx:[[.4,'gloom',{target:'h'}]]}),
I(200,{type:'tv',title:'THE WORLD REMEMBERS',ticker:'DANIEL · PRIYA · WALTER · ... BUT NOT YOU',channel:'NEWS 6',live:false}),
S(201,'cityNight','pull',[h(0,{moods:[[0,'sad']]})],{neon:'NOBODY',neonColor:'#8a8f9a'}),
I(202,{type:'note',lines:['WHAT WOULD YOU','WANT YOUR NAME','TO STAND FOR?']}),
S(203,'hallway','push',[h(0,{moods:[[0,'wink']],gestures:[[0,'thumbsUp']]})],{fx:[[1.4,'likes',{target:'h'}]]}),
];
