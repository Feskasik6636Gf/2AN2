const {seats,S,A,I,cl,co,md,fl}=require('./lib');
const C=require('./cast');
const meet=seats('meetingRoom',[[-1,4.6],[1,4.6]]);const lr=seats('livingRoom',[[-.6,4.3]]);const cafe=seats('cafeInside',[[-.6,4.5],[.7,4.7]]);const off=seats('office',[[-.6,4.5]]);const hosp=seats('hospitalHall',[[-.6,4.5],[.7,4.7]]);
const y=(slot,o={})=>A('y',C.Y,slot,o);
const am=(slot,o={})=>A('a',C.AM,slot,o);
const ben=(slot,o={})=>A('b',C.BEN,slot,o);
const od=(slot,o={})=>A('o',C.ORD,slot,o);
const mom=(slot,o={})=>A('m',C.MOM,slot,o);
const cw=(slot,o={})=>A('w',C.CROW1,slot,o);
const cap=(slot,o={})=>A('k',C.CAPT,slot,o);
const d1=(slot,o={})=>A('p',C.DET1,slot,o);
const d2=(slot,o={})=>A('q',C.DET2,slot,o);
const sis=(slot,o={})=>A('z',C.SIS,slot,o);
const Q={neon:'???',neonActor:'y',neonColor:'#ff4fa8'};
module.exports=[

I(57,{type:'note',lines:['WHERE WERE YOU','TUESDAY?']},{cam:'punch'}),
S(58,'kitchen',cl('y',1.8,2.1),[y(0,{moods:[[0,'worry']],gestures:[[0,'think']]})],{...Q,thinks:[['why','phone','Why didn\'t you answer?','y']]}),
I(59,{type:'counter',from:1,to:3,label:'NEW QUESTIONS PER ANSWER',dur:2},{cam:'push'}),
S(60,'bedroom','push',[y(0,{pose:'floor',moods:[[0,'tired']],gestures:[[0,'think']]})],{...Q,tags:[[.4,2.4,'WEEK ONE',{actor:'y',dx:140,dy:-210}]]}),
I(61,{type:'note',lines:['MENTAL','SPREADSHEET']},{cam:'push'}),
S(62,'streetDay','panR',[A('c1',C.CROW1,[-1.8,5.2],{moods:[[0,'joy']],gestures:[[0,'wave']]}),A('c2',C.ORD,[0,5.4],{moods:[[0,'calm']]}),A('c3',C.MOM,[1.8,5.2],{moods:[[0,'joy']],gestures:[[0,'wave']]})],{tags:[[.2,1.2,'A COUSIN',{actor:'c1',dx:110,dy:-230}],[1,2.0,'A BOSS',{actor:'c2',dx:110,dy:-230}],[1.8,2.4,'A NEIGHBOR',{actor:'c3',dx:110,dy:-230}]]}),
S(63,'streetDay',cl('y',1.8,2.1),[y(0,{moods:[[0,'fear']],gestures:[[0,'handsFace']]})],{...Q,fx:[[.6,'question',{target:'y'}]]}),
S(64,cafe,'pull',[y([-.6,4.5],{pose:'sit',moods:[[0,'sad']]}),ben([.7,4.7],{pose:'sit',moods:[[0,'joy']],talk:[[.5,2.2]]})],{...Q,tags:[[.3,2.2,'BEN · BEST FRIEND',{actor:'b',dx:130,dy:-240}]]}),
I(65,{type:'phone',mode:'chat',title:'Ben',msgs:[[.3,'Beer Thursday?','them'],[1.3,'Yes!','me'],[2.4,'Beer Thursday?','them']]},{cam:'push'}),
I(66,{type:'phone',mode:'chat',title:'Ben',msgs:[[.2,'Thursday?','them'],[1,'Can\'t this week','me'],[1.9,'Thursday?','them'],[2.7,'No, sorry','me']]},{cam:'push'}),
S(67,cafe,cl('b',1.7,2.0),[ben([.7,4.7],{pose:'sit',moods:[[0,'sad']],gestures:[[0,'phone']]})],{tags:[[.3,2.4,'NO NEW TEXT',{actor:'b',dx:130,dy:-210}]]}),
S(68,cafe,'push',[ben([.7,4.7],{pose:'sit',moods:[[0,'worry'],[1.6,'sad']],gestures:[[0,'think']]})]),
S(69,'streetDay',cl('y',1.8,2.1),[y(0,{moods:[[0,'sad']],reacts:[[.6,'slump']]})],Q),
S(70,'streetDay','pull',[y(0,{moods:[[0,'tired']]})],{...Q,crowd:{x:[-6,6],z:[7,12],n:14,blurFar:8},titles:[[.1,1.5,'THE TRAP',{y:190,color:'#e5262d'}]]}),
S(71,'streetDay',md('y',1.25,1.45),[y(0,{moods:[[0,'love']],gestures:[[0,'idle']]})],{...Q,crowd:{x:[-6,6],z:[7,12],n:14,blurFar:8},tags:[[.4,2.6,'WANTING TO BE NOTICED',{actor:'y',dx:140,dy:-230}]]}),
S(72,'schoolYard','pull',[],{crowd:{x:[-5,5],z:[5,11],n:20,blurFar:6}}),
S(73,'schoolYard','push',[od(0,{moods:[[0,'joy']],gestures:[[0,'thumbsUp']]}),A('g',C.CROW1,1,{moods:[[0,'love']],gestures:[[0,'cheer']]})],{tags:[[.2,1.1,'A BEST FRIEND',{actor:'o',dx:120,dy:-230}],[1.2,2.0,'A GOOD GRADE',{actor:'g',dx:120,dy:-230}],[2.1,3.0,'A NOD',{actor:'o',dx:120,dy:-230}]]}),
S(74,'streetDay',{move:'punch',zoom:[1.2,1.6],follow:'y',bgBlur:3},[y(0,{moods:[[0,'fear']],reacts:[[.3,'flinch']]})],{...Q,crowd:{x:[-6,6],z:[7,12],n:12,blurFar:8}}),
S(75,'streetDay',cl('y',1.8,2.1),[y(0,{moods:[[0,'fear']],facing:[[0,1]]}),cw(1,{moods:[[0,'calm']],gestures:[[0,'idle']]})],{tags:[[.3,2,'TOO LONG',{actor:'w',dx:120,dy:-230}]]}),
S(76,'streetDay','push',[y(0,{moods:[[0,'worry']],reacts:[[.5,'flinch']]}),cw(1,{moods:[[0,'joy']],gestures:[[0,'wave']]})],Q),
S(77,'streetDay',cl('y',1.9,2.2),[y(0,{moods:[[0,'fear']],gestures:[[0,'handsFace']]})],{...Q,fx:[[.4,'sweat',{target:'y'}]]}),
S(78,'streetDay','pull',[y(0,{moods:[[0,'sad']]})],{...Q,crowd:{x:[-7,7],z:[4,10],n:30,blurFar:5},tags:[[.3,1.8,'SURROUNDED',{xy:[960,300]}]]}),
S(79,'policeStation','push',[am(0,{pose:'back',moods:[[0,'worry']]})],{tags:[[.3,2.4,'THREE TOWNS OVER',{xy:[960,300]}]],titles:[[.2,2.4,'THE DETECTIVE',{y:190,color:'#ffd24a'}]]}),
S(80,'policeStation',cl('a',1.8,2.1),[am(0,{moods:[[0,'worry']],gestures:[[0,'think']]})],{tags:[[.3,3.0,'AMARA OKAFOR · 44',{actor:'a',dx:130,dy:-230}]]}),
S(81,'policeStation','pull',[am(0,{moods:[[0,'sad']],gestures:[[0,'crossed']]})],{tags:[[.3,1.8,'NOT MANY FRIENDS',{actor:'a',dx:130,dy:-230}]]}),
S(82,'policeStation','panR',[am(0,{moods:[[0,'tired']],gestures:[[0,'coffee']]})],{tags:[[.2,1.2,'A CAT',{actor:'a',dx:130,dy:-230}],[1.3,2.4,'A BAD KNEE',{actor:'a',dx:130,dy:-230}],[2.5,4.0,'A BIG CORKBOARD',{xy:[1400,300],dx:0,dy:-40}]]}),
I(83,{type:'note',lines:['FACES','DATES','STRINGS']},{cam:'push'}),
I(84,{type:'map',dots:60,label:'EVERY CASE NOBODY COULD EXPLAIN'},{cam:'pull'}),
S(85,'policeStation','push',[d1(0,{moods:[[0,'smug']],gestures:[[0,'shrug']]}),am(1,{moods:[[0,'angry']]})],{tags:[[.3,2.6,'"COINCIDENCE"',{actor:'p',dx:120,dy:-230}]]}),
S(86,'basement','push',[d2(0,{moods:[[0,'tired']],gestures:[[0,'book']]})],{tags:[[.2,1.6,'FILED AWAY',{actor:'q',dx:130,dy:-220}]]}),
S(87,'parkSunset','pull',[sis(0,{moods:[[0,'joy']],moves:[{t0:.3,t1:3.8,to:[3.8,6.4]}]})],{titles:[[.1,2.0,'14 YEARS AGO',{y:190,color:'#ffd24a'}]],tags:[[2.2,4.0,'HE WAS 19',{actor:'z',dx:130,dy:-220}]]}),
S(88,'policeStation',cl('a',1.8,2.1),[am(0,{moods:[[0,'sad']],gestures:[[0,'handsFace']]})]),
S(89,'policeStation','push',[am(0,{moods:[[0,'worry']],gestures:[[0,'point']]})],{tags:[[.3,2.0,'THE CASES OTHERS SKIP',{actor:'a',dx:130,dy:-230}]]}),
S(90,'policeStation',cl('a',1.9,2.3),[am(0,{moods:[[0,'angry']],gestures:[[0,'fists']]})],{tags:[[.3,1.7,'ONE REASON',{actor:'a',dx:130,dy:-200}]]}),
S(91,hosp,'pull',[A('w1',C.MOM,[-.6,4.5],{pose:'sit',moods:[[0,'worry']]}),A('w2',C.ORD,[.7,4.7],{pose:'sit',moods:[[0,'sad']]})],{tags:[[.4,2.2,'A WAITING ROOM',{actor:'w1',dx:130,dy:-230}]]}),
S(92,hosp,cl('w1',1.8,2.1),[A('w1',C.MOM,[-.6,4.5],{pose:'sit',moods:[[0,'worry']],gestures:[[0,'phone']]})],{fx:[[1.1,'question',{target:'w1'}]]}),
S(93,'policeStation','push',[cap(0,{moods:[[0,'angry']],gestures:[[0,'crossed']],talk:[[.2,1.6]]}),am(1,{moods:[[0,'calm']],gestures:[[0,'pocket']]})],{tags:[[.2,2.2,'"OBSESSIVE"',{actor:'k',dx:120,dy:-230}]]}),
S(94,'policeStation',cl('a',1.8,2.1),[am(0,{moods:[[0,'smug']],gestures:[[0,'crossed']],talk:[[.3,2.0]]})],{says:[['somebody','be','Somebody has to be.','a']]}),
I(95,{type:'note',lines:['WHY KILLERS','USED TO GET','AWAY']},{cam:'push'}),
S(96,'road','track',[y([-3,6],{moods:[[0,'smug']],moves:[{t0:0,t1:3.2,to:[3,6],run:true}]})],{...Q,tags:[[.5,3.6,'THE COUNTY LINE',{xy:[960,420]}]],titles:[[.1,2.0,'1970s · 80s',{y:190,color:'#ffd24a'}]]}),
S(97,'road','pull',[y(0,{moods:[[0,'evil']]})],{...Q,fx:[[.6,'smokePuff',{target:'y'}]]}),
S(98,'policeStation','push',[d1(0,{moods:[[0,'worry']],gestures:[[0,'shrug']]})],{tags:[[.3,2.4,'TOWN A',{actor:'p',dx:130,dy:-230}]]}),
S(99,'policeStation','panL',[d2(0,{moods:[[0,'worry']],gestures:[[0,'phone']]})],{tags:[[.3,2.4,'TOWN B',{actor:'q',dx:130,dy:-230}]]}),
I(100,{type:'note',lines:['NO SHARED','FILES'],cross:true},{cam:'push'}),
I(101,{type:'note',lines:['LINKAGE','BLINDNESS']},{cam:'punch'}),
I(102,{type:'map',dots:30,label:'EVERYBODY SAW A PIECE'},{cam:'pull'}),
I(103,{type:'tv',title:'THE FBI BUILDS A DATABASE',ticker:'1985',channel:'ARCHIVE',live:false},{cam:'push'}),
I(104,{type:'phone',mode:'call',caller:'FLORIDA',title:'OREGON'},{cam:'push'}),
S(105,'policeStation',cl('p',1.8,2.1),[d1(0,{moods:[[0,'wow']],gestures:[[0,'phone']],talk:[[.2,3.0]]})],{says:[['hey','man','Hey, it\'s the same man.','p']]}),
S(106,'alley',cl('y',1.8,2.1),[y(0,{moods:[[0,'fear']],gestures:[[0,'idle']]})],{...Q,tags:[[.3,2.6,'MUCH WORSE',{actor:'y',dx:140,dy:-210}]]}),
I(107,{type:'tv',title:'THE GREEN RIVER KILLER',ticker:'GARY RIDGWAY',channel:'ARCHIVE',live:false},{cam:'push'}),
I(108,{type:'timeline',from:'2001',marks:[[.5,'ARRESTED · 2001','#e5262d']],span:[.1,.5],spanLabel:''},{cam:'push'}),
I(109,{type:'timeline',from:'FIRST CASE',marks:[[.1,'FIRST CASE','#888888'],[.9,'ARREST','#e5262d']],span:[.1,.9],spanLabel:'ALMOST 20 YEARS'},{cam:'push'}),
S(110,'scienceLab',{move:'push',zoom:[2.0,2.5],focus:[960,520],bgBlur:3},[A('d',C.DOC,0,{moods:[[0,'wow']],gestures:[[0,'book']]})],{tags:[[.3,3.2,'A TINY SAMPLE · IN A BOX',{xy:[960,500],dx:120,dy:-120}]]}),
I(111,{type:'timeline',from:'2018',marks:[[.15,'GOLDEN STATE KILLER','#e8862b'],[.9,'ARRESTED · 2018','#e5262d']],span:[.15,.9],spanLabel:''},{cam:'push'}),
I(112,{type:'counter',from:0,to:42,label:'YEARS LATER',dur:2.1},{cam:'push'}),
I(113,{type:'note',lines:['NOT A CONFESSION','NOT A WITNESS'],cross:true},{cam:'push'}),
S(114,lr,'push',[cw([-.6,4.3],{pose:'sit',moods:[[0,'joy']],gestures:[[0,'idle']]})],{tags:[[.3,3.4,'A DISTANT COUSIN',{actor:'w',dx:130,dy:-210}],[2.6,4.4,'A FAMILY TREE SITE',{xy:[960,280]}]]}),
S(115,lr,cl('w',1.8,2.1),[cw([-.6,4.3],{pose:'sit',moods:[[0,'wink']],gestures:[[0,'idle']]})],{fx:[[1,'question',{target:'w'}]]}),
S(116,'alley',md('y',1.25,1.45),[y(0,{moods:[[0,'smug']],gestures:[[0,'crossed']]})],{...Q,tags:[[.3,2.0,'CAREFUL · QUIET',{actor:'y',dx:140,dy:-220}]]}),
S(117,'streetDay','pull',[cw(0,{moods:[[0,'joy']],gestures:[[0,'wave']]})],{tags:[[.2,1.6,'A STRANGER',{actor:'w',dx:130,dy:-230}]]}),
I(118,{type:'note',lines:['A FEW DROPS','OF YOUR FAMILY']},{cam:'push'}),
S(119,'policeStation',cl('a',1.8,2.1),[am(0,{moods:[[0,'smug']],gestures:[[0,'coffee']]})],{tags:[[.3,3.5,'TIME IS ON HERS',{actor:'a',dx:130,dy:-230}]]}),
S(120,'policeStation','push',[am(0,{pose:'back',moods:[[0,'tired']],gestures:[[0,'coffee']]})],{titles:[[.2,2.4,'DAY 23',{y:190,color:'#ffd24a'}]]}),
I(121,{type:'note',lines:['SIX CASES','ONE LINE']},{cam:'push'}),
S(122,'policeStation','pull',[am(0,{moods:[[0,'wow']],moves:[{t0:0,t1:1.8,to:[-.1,5.6]}]})]),
S(123,'policeStation',cl('a',1.8,2.1),[am(0,{moods:[[0,'angry']],gestures:[[0,'think']]})],{tags:[[.3,2.4,'THE PERSON',{actor:'a',dx:130,dy:-230}]]}),
S(124,'policeStation','push',[am(0,{moods:[[0,'worry']],gestures:[[0,'point']]})],{thinks:[['kind','man','What kind of man would do this?','a']]}),
S(125,'policeStation',cl('a',1.9,2.3),[am(0,{moods:[[0,'worry']],gestures:[[0,'think']]})],{tags:[[.2,1.4,'WHO DOES HE EAT LUNCH WITH?',{actor:'a',dx:130,dy:-230}]]}),
];
