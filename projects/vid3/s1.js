const {seats,S,A,I,cl,co,md,fl}=require('./lib');
const C=require('./cast');
const meet=seats('meetingRoom',[[-1,4.6],[1,4.6]]);const lr=seats('livingRoom',[[-.6,4.3]]);const cafe=seats('cafeInside',[[-.6,4.5],[.7,4.7]]);const off=seats('office',[[-.6,4.5]]);const hosp=seats('hospitalHall',[[-.6,4.5],[.7,4.7]]);
const y=(slot,o={})=>A('y',C.Y,slot,o);
const am=(slot,o={})=>A('a',C.AM,slot,o);
const ca=(slot,o={})=>A('c',C.CASH,slot,o);
const su=(slot,o={})=>A('s',C.SUIT,slot,o);
const dc=(slot,o={})=>A('d',C.DOC,slot,o);
const od=(slot,o={})=>A('o',C.ORD,slot,o);
const mom=(slot,o={})=>A('m',C.MOM,slot,o);
const Q={neon:'???',neonActor:'y',neonColor:'#ff4fa8'};   // сквозной объект: безымянный «ты»
module.exports=[
// ---------- холодное открытие: 11-й день ----------
S(0,'supermarket','pull',[y(0,{moods:[[0,'tired']],gestures:[[0,'idle']]}),ca(1,{moods:[[0,'calm']]})],{...Q,titles:[[.3,2.8,'DAY 11',{y:190,color:'#e5262d'}]]}),
S(1,'supermarket',cl('y',1.8,2.2),[y(0,{moods:[[0,'sad']],reacts:[[.4,'slump']]})],Q),
I(2,{type:'tv',title:'TRUE CRIME · EPISODE 214',ticker:'THE KILLER NEXT DOOR',channel:'PODCAST',live:false},{cam:'push'}),
S(3,lr,'pull',[y([-.6,4.3],{pose:'sit',moods:[[0,'wow']],gestures:[[0,'idle']]})],{tags:[[.4,2.6,'MIDNIGHT · LIGHTS OFF',{actor:'y',dx:150,dy:-220}]]}),
I(4,{type:'tv',title:'THE GENIUS',ticker:'CALM · UNTOUCHABLE',channel:'CINEMA 1',live:false},{cam:'punch'}),
I(5,{type:'note',lines:['CALM','UNTOUCHABLE','A GENIUS']},{cam:'push'}),
S(6,'studio','push',[su(0,{moods:[[0,'smug']],gestures:[[0,'crossed']]})],{tags:[[.4,2.8,'THE MOVIE KILLER',{actor:'s',dx:150,dy:-230}]]}),
S(7,'supermarket',fl('y','track'),[y([-2,5.2],{moods:[[0,'tired']],moves:[{t0:.2,t1:2.0,to:[-.3,5]}]})],{...Q,tags:[[.5,2.4,'GROCERY LINE',{xy:[1250,380],dx:0,dy:-60}]]}),
S(8,'supermarket',md('y',1.25,1.45),[y(0,{moods:[[0,'tired']],gestures:[[0,'coffee']]}),ca(1,{moods:[[0,'worry']],talk:[[1,2]]})]),
S(9,'supermarket',cl('c',1.7,2.0),[ca(1,{moods:[[0,'worry']],gestures:[[0,'talk']],talk:[[0,1.6]]})],{says:[['you','you','You look exhausted.','c']]}),
I(10,{type:'counter',from:8,to:3,label:'HOURS OF SLEEP · SINCE NIGHT ONE',dur:2.2},{cam:'push'}),
S(11,'supermarket',{move:'push',zoom:[2.2,2.6],follow:'y',bgBlur:4},[y(0,{moods:[[0,'fear']],reacts:[[.3,'tremble']],gestures:[[0,'fists']]})],Q),
S(12,'supermarket','punch',[y(0,{moods:[[0,'shock']],reacts:[[1.2,'flinch']]}),ca(1,{moods:[[0,'calm']]})],{fx:[[1.1,'exclaim',{target:'y'}]],sfx:[[1.1,'ding',.7]]}),
S(13,'supermarket',cl('y',1.7,2.0),[y(0,{moods:[[0,'shock'],[1.4,'worry']],reacts:[[.3,'jump']]})],{tags:[[.3,1.8,'EGGS',{actor:'y',dx:140,dy:120}]]}),
I(14,{type:'note',lines:['THE HARD PART','IS OVER?'],cross:true},{cam:'push'}),
I(15,{type:'timeline',from:'DAY 11',marks:[[.08,'DAY 11','#e8862b'],[.9,'DAY 40','#e5262d']],span:[.08,.9],spanLabel:'29 DAYS'},{cam:'push'}),
S(16,meet,'pull',[y([-1,4.6],{pose:'sit',moods:[[0,'fear']]}),am([1,4.6],{pose:'sit',moods:[[0,'calm']],talk:[[.3,3.6]]})],{...Q,tags:[[.3,2.6,'AMARA OKAFOR',{actor:'a',dx:130,dy:-240}]]}),
S(17,meet,cl('a',1.7,2.0),[y([-1,4.6],{pose:'sit',moods:[[0,'worry']]}),am([1,4.6],{pose:'sit',moods:[[0,'smug']],talk:[[0,3.5]]})],{tags:[[2.6,4,'REMEMBER HER NAME',{actor:'a',dx:130,dy:-240}]]}),
S(18,'policeStation','push',[am(0,{moods:[[0,'worry']],gestures:[[0,'think']]})],{tags:[[.5,3.2,'THE ONLY REASON',{actor:'a',dx:130,dy:-240}]]}),
I(19,{type:'note',lines:['WE WON\'T SHOW','WHAT YOU DID']},{cam:'push'}),
S(20,'bedroom',cl('y',1.8,2.1),[y(0,{pose:'floor',moods:[[0,'sad']],gestures:[[0,'handsFace']]})],Q),
S(21,'bedroom','pull',[y(0,{pose:'floor',moods:[[0,'tired']],gestures:[[0,'idle']]})],Q),
I(22,{type:'timeline',from:'THE CRIME',marks:[[.12,'THE CRIME','#888888'],[.9,'AFTER','#e5262d']],span:[.12,.9],spanLabel:'THE PART MOVIES SKIP'},{cam:'push'}),
S(23,'cinema','pull',[],{crowd:{x:[-5,5],z:[5,10],n:18,blurFar:6},titles:[[.2,2.2,'MYTH #1',{y:200,color:'#ffd24a'}]]}),
S(24,'cinema','push',[su(0,{moods:[[0,'evil']],gestures:[[0,'crossed']]})],{crowd:{x:[-5,5],z:[7,11],n:12}}),
S(25,'policeStation','panL',[su(1,{moods:[[0,'smug']],gestures:[[0,'pocket']]}),A('p1',C.DET1,0,{moods:[[0,'shock']],reacts:[[.5,'flinch']]})],{tags:[[.4,2.8,'SMARTER THAN EVERYBODY',{actor:'s',dx:140,dy:-240}]]}),
S(26,'scienceLab','push',[dc(0,{gestures:[[0,'book']],moods:[[0,'smug']]})],{tags:[[.4,2.2,'RESEARCHERS',{actor:'d',dx:140,dy:-220}]]}),
I(27,{type:'note',lines:['THE PICTURE','IS MUCH MORE','BORING']},{cam:'push'}),
S(28,'streetDay',fl('o','track'),[od([-2.5,5.2],{moods:[[0,'calm']],moves:[{t0:0,t1:2.2,to:[1.6,5.2]}]})],{tags:[[.4,2.2,'AVERAGE INTELLIGENCE',{actor:'o',dx:130,dy:-230}]]}),
S(29,'parkingLot','pull',[od(0,{moods:[[0,'calm']],gestures:[[0,'pocket']]})],{tags:[[.3,1.4,'REGULAR JOB',{actor:'o',dx:150,dy:-230}],[1.5,2.8,'REGULAR CAR',{xy:[560,720],dx:0,dy:-60}],[2.9,3.3,'FORGETTABLE FACE',{actor:'o',dx:150,dy:-200}]]}),
S(30,'office',cl('o',1.8,2.1),[od(0,{moods:[[0,'worry']],gestures:[[0,'shrug']]})]),
I(31,{type:'note',lines:['A HOLE','WHERE SOMETHING','SHOULD BE']},{cam:'punch'}),
S(32,'office','push',[od(0,{moods:[[0,'sad']],gestures:[[0,'idle']]})]),
I(33,{type:'counter',from:0,to:1,prefix:'< ',label:'% OF ALL MURDERS',dur:2.2},{cam:'push'}),
S(34,'streetDay','pull',[od(0,{moods:[[0,'sad']],gestures:[[0,'shrug']]})],{crowd:{x:[-6,6],z:[7,12],n:20,blurFar:8}}),
S(35,'streetDay','panR',[],{crowd:{x:[-6,6],z:[4,11],n:26,blurFar:7},tags:[[.3,2.4,'THE TRAITS YOU HEAR ABOUT',{xy:[960,300]}]]}),
S(36,'parkSunset','push',[od(0,{moods:[[0,'joy']],gestures:[[0,'wave']]}),mom(1,{moods:[[0,'joy']]})],{crowd:{x:[-6,6],z:[8,12],n:8}}),
S(37,'ceoOffice','push',[od(0,{moods:[[0,'smug']],gestures:[[0,'crossed']]})],{tags:[[.2,1.8,'THEY RUN COMPANIES',{actor:'o',dx:150,dy:-230}]]}),
S(38,'classroom','push',[dc(0,{moods:[[0,'joy']],gestures:[[0,'point']],talk:[[.2,2]]})],{tags:[[.2,1.8,'THEY TEACH CLASSES',{actor:'d',dx:150,dy:-230}]]}),
S(39,'alley',cl('y',1.7,2.0),[y(0,{moods:[[0,'worry']],gestures:[[0,'idle']]})],{...Q,tags:[[.2,1.4,'NOT A SYMBOL',{actor:'y',dx:140,dy:-220}]]}),
S(40,'alley','pull',[y(0,{moods:[[0,'sad']],gestures:[[0,'idle']]})],{...Q,tags:[[.3,2.6,'ONE MAN · ONE CHOICE',{actor:'y',dx:140,dy:-220}]]}),
S(41,'alley',{move:'push',zoom:[2.0,2.4],follow:'y',bgBlur:4},[y(0,{moods:[[0,'sad']],reacts:[[1,'slump']]})],Q),
S(42,'bedroom','push',[y(0,{pose:'lie',moods:[[0,'sleepy'],[1.4,'worry']]})],{...Q,titles:[[.2,2.2,'DAY TWO',{y:190,color:'#ffd24a'}]]}),
I(43,{type:'tv',title:'A MOVIE',ticker:'FEEL POWERFUL',channel:'CINEMA 1',live:false},{cam:'pull'}),
S(44,'bedroom',cl('y',1.8,2.1),[y(0,{pose:'floor',moods:[[0,'shock'],[1.6,'sad']],reacts:[[.3,'slump']]})],{...Q,tags:[[.3,2.8,'THE GROUND IS GONE',{actor:'y',dx:140,dy:-210}]]}),
S(45,'kitchen',{move:'push',zoom:[2.2,2.6],focus:[1180,520],bgBlur:4},[y(0,{moods:[[0,'tired']],gestures:[[0,'coffee']]})],{tags:[[.3,2.6,'THE MUG',{xy:[1180,540],dx:100,dy:-110}]]}),
S(46,'kitchen',{move:'panL',zoom:[1.9,2.1],focus:[740,300],bgBlur:3},[y(0,{moods:[[0,'tired']],gestures:[[0,'idle']]})],{tags:[[.2,1.4,'THE CALENDAR',{xy:[740,300],dx:90,dy:-90}]]}),
S(47,'kitchen',cl('y',1.9,2.3),[y(0,{moods:[[0,'fear'],[1.2,'sad']]})],{...Q,tags:[[.3,2.2,'LIKE GLASS',{actor:'y',dx:140,dy:-200}]]}),
S(48,'kitchen','pull',[y(0,{moods:[[0,'worry']],gestures:[[0,'think']]})],Q),
S(49,'kitchen',{move:'push',zoom:[2.0,2.4],follow:'y',bgBlur:4},[y(0,{moods:[[0,'sad']],reacts:[[1,'slump']]})],{...Q,tags:[[.2,1.8,'NOBODY THERE',{actor:'y',dx:140,dy:-200}]]}),
I(50,{type:'phone',mode:'call',caller:'MOM',title:'MOM'},{cam:'push'}),
S(51,'livingRoom',cl('m',1.7,2.0),[mom(0,{moods:[[0,'worry']],gestures:[[0,'phone']],talk:[[.2,1.2]]})],{tags:[[.2,1.3,'MOM',{actor:'m',dx:130,dy:-220}]]}),
S(52,'kitchen',cl('y',1.7,2.0),[y(0,{moods:[[0,'worry']],gestures:[[0,'phone']],talk:[[.2,1.4]]})],{...Q,says:[['you','tired','You say you\'re tired.','y']]}),
S(53,'kitchen','push',[y(0,{moods:[[0,'tired']],gestures:[[0,'phone'],[1.8,'idle']]})],Q),
S(54,'kitchen','pull',[y(0,{pose:'floor',moods:[[0,'sad']]})],{...Q,tags:[[.5,2.8,'20 MINUTES',{actor:'y',dx:140,dy:-180}]]}),
S(55,'kitchen',cl('y',1.9,2.2),[y(0,{pose:'floor',moods:[[0,'sad']],gestures:[[0,'handsFace']]})],Q),
I(56,{type:'note',lines:['ONE LIE','IS EASY']},{cam:'push'}),
];
