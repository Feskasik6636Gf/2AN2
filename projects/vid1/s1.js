const {S,A,I,cl,co,md,fl}=require('./lib');
const C=require('./cast');
const h=(slot,o={})=>A('h',C.H,slot,o);
module.exports=[
// ---------- холодное открытие (0–10 с): финал истории показан сразу ----------
S(0,'carnival',{move:'pull',zoom:[1.5,1.05],follow:'h'},[h([0,5.4],{gestures:[[0,'match']],moods:[[0,'evil']]})],{neon:true,crowd:{x:[-6,6],z:[8,13],n:28,blurFar:8}}),
S(1,'carnival',cl('h',1.7,2.0),[h([0,5.4],{gestures:[[0,'match']],moods:[[0,'smug']]})],{neon:true,fgHeads:[[-2.4,2.4],[2.6,2.6,true]],fgBlur:12,tags:[[.3,3,'THEY ALL OWE YOU',{actor:'h',dx:150,dy:-120}]]}),
I(2,{type:'counter',from:0,to:200,label:'promises owed to you',icon:'money',dur:1.2},{cam:'push'}),
S(3,'carnival','pull',[h([0,5.4],{gestures:[[0,'match']],moods:[[0,'evil']],reacts:[[.4,'lean']]})],{neon:true,fx:[[1.2,'fire',{target:'h'}]],crowd:{x:[-6,6],z:[8,13],n:28,blurFar:8}}),
// ---------- понедельник ----------
S(4,'bedroom',md('h',1.2,1.4),[h(0,{pose:'sit',gestures:[[0,'shoe']],moods:[[0,'sad']],look:-3})],{tags:[[.5,2.6,'HOLE IN THE SHOE',{actor:'h',dx:-210,dy:60}]]}),
S(5,'kitchen',cl('h',1.6,1.9),[h(0,{gestures:[[0,'thumbsUp']],moods:[[0,'smug']],talk:[[.3,1.4]]})],{neon:true}),
I(6,{type:'timeline',from:'MONDAY',marks:[[.2,'04:00  LIGHT THE OVEN','#e5262d'],[.8,'06:00  WARM BREAD','#3a8af0']],span:[.2,.8],spanLabel:'2 HOURS'},{cam:'push'}),
S(7,'streetDay','pull',[h([0,5.5],{gestures:[[0,'loaf']],moods:[[0,'joy']]}),A('n1',C.N1,[-2.6,6],{moods:[[0,'wow']],gestures:[[0,'wave']]}),A('n2',C.N2,[2.8,6.4],{moods:[[0,'joy']]})],{neon:true,fx:[[.3,'smokePuff',{target:'h'}]]}),
I(8,{type:'timeline',from:'YEAR 1',marks:[[.12,'YEAR 1','#e5262d'],[.94,'YEAR 12','#3a8af0']],span:[.12,.94],spanLabel:'12 YEARS AT 4 AM'},{cam:'pull'}),
S(9,'kitchen',{move:'push',zoom:[2.3,2.7],focus:[900,940],bgBlur:3},[h(0,{gestures:[[0,'shrug']],moods:[[0,'worry']],reacts:[[1.6,'flinch']]})],{tags:[[.4,3.2,'SHOES: ALMOST DEAD',{xy:[800,900],dx:200,dy:-120}]]}),
S(10,'streetDay',{move:'push',follow:'h',zoom:[1.1,1.25]},[h([0,5.5],{gestures:[[0,'shrug']],moods:[[0,'calm']]})],{neon:true,titles:[[.1,.95,'IN THIS WORLD',{y:210,color:'#ffd24a'}]]}),
I(11,{type:'note',lines:['NO COINS'],cross:true},{cam:'punch'}),
I(12,{type:'phone',mode:'chat',title:'BANK',msgs:[[.25,'Error: money not found','them'],[1.5,'Nobody ever invented it','them']]},{cam:'push'}),
S(13,'kitchen',cl('h',1.6,1.9),[h(0,{gestures:[[0,'loaf']],moods:[[0,'joy']],reacts:[[.3,'nod']]})],{neon:true}),
S(14,'cafeInside','push',[h(0,{gestures:[[0,'loaves']],moods:[[0,'joy']],reacts:[[.2,'jump']]})],{neon:true}),
S(15,'streetDay',fl('h','panR'),[h([-2.2,5.6],{gestures:[[0,'loaves']],moods:[[0,'joy']],moves:[{t0:0,t1:2.1,to:[1.6,5.7]}]})],{neon:true}),
// ---------- сапожник Томас ----------
S(16,'garage','push',[A('t',C.TOM,0,{gestures:[[0,'crossed']],moods:[[0,'angry']]})],{tags:[[.3,2.4,'TOMAS',{actor:'t',dx:140,dy:-170}]]}),
S(17,'garage',cl('t',1.8,2.1),[A('t',C.TOM,0,{gestures:[[0,'shoe']],moods:[[0,'smug']],reacts:[[.4,'nod']]})],{tags:[[.3,1.5,'BEST SHOEMAKER',{actor:'t',dx:-200,dy:-70}]]}),
S(18,'garage','panR',[h([-2.4,4.8],{gestures:[[0,'loaves']],moods:[[0,'joy']],moves:[{t0:.1,t1:1.8,to:[-.5,4.8]}]}),A('t',C.TOM,[1.2,4.9],{moods:[[0,'angry']],gestures:[[0,'crossed']]})],{neon:true}),
S(19,'garage',md('h',1.2,1.4),[h([-.5,4.7],{gestures:[[0,'loaves'],[.7,'wave']],moods:[[0,'joy']]}),A('t',C.TOM,[1.2,4.9],{moods:[[0,'angry']],gestures:[[0,'crossed']]})],{says:[['new','trade','New pair of shoes. Fair trade.','h']],fgHeads:[[-2.9,2.4]],fgBlur:12}),
S(20,'garage',cl('t',1.8,2.1),[A('t',C.TOM,0,{moods:[[0,'smug'],[.9,'worry']],gestures:[[0,'crossed']]})]),
S(21,'garage','push',[h([-.7,4.7],{gestures:[[0,'loaves']],moods:[[0,'worry']]}),A('t',C.TOM,[.9,4.8],{moods:[[0,'smug']],gestures:[[0,'crossed']],reacts:[[.2,'lean']]})],{says:[['i','bakes','I had bread for breakfast. My wife bakes.','t']]}),
S(22,'garage',cl('t',1.7,2.0),[A('t',C.TOM,0,{moods:[[0,'angry']],gestures:[[0,'crossed']]})],{says:[['i','need','I have bread for the whole week. What do you need?','t']]}),
I(23,{type:'note',lines:['LEATHER','THREAD','A NEW ROOF']},{cam:'push'}),
S(24,'garage','push',[h([-.8,4.7],{gestures:[[0,'loaves']],moods:[[0,'shock']],reacts:[[1.6,'slump']]}),A('t',C.TOM,[.9,4.8],{moods:[[0,'angry']],gestures:[[0,'crossed']]})],{says:[['i','loaf','I need a roof, not a loaf.','t']]}),
// ---------- проблема меновой торговли ----------
S(25,'streetDay','pull',[h([0,5.6],{gestures:[[0,'loaves']],moods:[[0,'worry']],reacts:[[.4,'slump']]})],{neon:true,titles:[[.3,2.3,'PROBLEM #1',{y:200,color:'#e5262d'}]]}),
S(26,'streetDay',cl('h',1.6,1.9),[h([0,5.6],{gestures:[[0,'think']],moods:[[0,'worry']]})],{thinks:[['you','now','What do they want?','h']]}),
S(27,'garage','panL',[h([-.7,4.7],{gestures:[[0,'point']],moods:[[0,'worry']]}),A('t',C.TOM,[.9,4.8],{gestures:[[0,'point']],moods:[[0,'smug']]})],{fx:[[.3,'question',{target:'t'}]]}),
I(28,{type:'tv',title:'DOUBLE COINCIDENCE OF WANTS',ticker:'ECONOMICS 101: BARTER NEEDS A PERFECT MATCH',live:false},{cam:'push'}),
S(29,'streetDay',md('h',1.25,1.45),[h([0,5.6],{gestures:[[0,'facepalm']],moods:[[0,'tired']],reacts:[[.5,'slump']]})],{neon:true}),
S(30,'suburbs',{move:'push',follow:'h',zoom:[1.1,1.25]},[h([-1.2,5.6],{gestures:[[0,'loaves']],moods:[[0,'worry']],moves:[{t0:.3,t1:2.2,to:[.2,5.6]}]}),A('r',C.ROOF,[1.8,5.8],{gestures:[[0,'crossed']],moods:[[0,'angry']]})],{tags:[[1.3,4,'WANTS: SHOES',{actor:'r',dx:100,dy:-210}]]}),
S(31,'garage',fl('h','panL'),[h([1.4,4.7],{gestures:[[0,'loaves']],moods:[[0,'tired']],moves:[{t0:0,t1:.8,to:[-.8,4.7]}]})],{neon:true}),
S(32,'farm','panR',[h([-1.2,6],{gestures:[[0,'loaves']],moods:[[0,'worry']]}),A('f',C.FARM,[.9,6.1],{gestures:[[0,'crossed']],moods:[[0,'smug']]})],{tags:[[1.6,3.2,'WANTS: EGGS',{actor:'f',dx:110,dy:-210}]]}),
S(33,'farm',cl('h',1.7,2.0),[h([-.2,6],{gestures:[[0,'shrug']],moods:[[0,'sad']]})],{fx:[[.6,'sweat',{target:'h'}]]}),
S(34,'farm','push',[h([-.8,6],{gestures:[[0,'loaves']],moods:[[0,'joy']]}),A('f',C.FARM,[.9,6.1],{gestures:[[0,'loaf']],moods:[[0,'joy']]})],{tags:[[.2,1.3,'BREAD → CHICKEN',{xy:[800,420],dx:30,dy:-60}]]}),
I(35,{type:'note',lines:['BREAD → CHICKEN','CHICKEN → THREAD','THREAD → A PROMISE']},{cam:'pull'}),
S(36,'parkSunset',cl('h',1.7,2.0),[h([-.2,5],{gestures:[[0,'think']],moods:[[0,'wow']]})],{thinks:[[null,null,'A promise.','h']]}),
S(37,'parkSunset',{move:'track',follow:'h',zoom:[1.15,1.28]},[h([-3,5.2],{moods:[[0,'tired']],moves:[{t0:.2,t1:3.9,to:[2.6,5.3]}]})],{tags:[[.5,3,'BAREFOOT',{actor:'h',dx:110,dy:60}]]}),
// ---------- Ада ----------
S(38,'livingRoom','push',[A('a',C.ADA,[.5,3.7],{moods:[[0,'joy']],gestures:[[0,'talk']],talk:[[0,3]]}),h([-1.2,3.7],{moods:[[0,'tired']]})],{tags:[[.6,2.6,'ADA, 9',{actor:'a',dx:130,dy:-150}]]}),
S(39,'livingRoom',cl('a',1.7,2.0),[A('a',C.ADA,[.5,3.7],{moods:[[0,'worry']],gestures:[[0,'talk']]}),h([-1.2,3.7],{moods:[[0,'shock']]})],{says:[['why','bread',"Why can't you give Tomas a paper that says you owe him bread?",'a']]}),
S(40,'livingRoom','push',[h([-.8,3.7],{moods:[[0,'shock']],reacts:[[.2,'flinch']]}),A('a',C.ADA,[.7,3.7],{moods:[[0,'calm']]})],{says:[['what','that','What would that do?','h']]}),
S(41,'livingRoom',md('a',1.3,1.5),[A('a',C.ADA,[.6,3.7],{moods:[[0,'smug'],[2.6,'joy']],gestures:[[0,'talk'],[3,'shrug']]}),h([-1,3.7],{moods:[[0,'worry']]})],{says:[['if','him','If someone else needs bread, they trade with him.','a']]}),
S(42,'livingRoom','push',[A('a',C.ADA,[.6,3.7],{moods:[[0,'joy']],gestures:[[0,'talk']]}),h([-1,3.7],{moods:[[0,'laugh']],reacts:[[1.2,'laughShake']]})],{says:[['then','one','Then you make another one.','a']]}),
S(43,'bedroom',md('h',1.15,1.3),[h(0,{pose:'sit',moods:[[0,'tired'],[2.6,'worry']],gestures:[[0,'think']]})],{thinks:[['you','sleep',"A paper that says you owe him bread…",'h']]}),
];
