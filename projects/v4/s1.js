const {S,A,I,cl,co,md,fl}=require('./lib');
const C=require('./cast');
const mk=(id,ch)=>(slot,o={})=>A(id,ch,slot,o);
const h=mk('h',C.Y),dana=mk('d',C.DANA),walt=mk('w',C.WALT),bern=mk('b',C.BERN),gab=mk('g',C.GAB),surg=mk('s',C.SURG),pilot=mk('p',C.PILOT),man=mk('m',C.MAN),man2=mk('n',C.MAN2),boy=mk('x',C.BOY),boy2=mk('y',C.BOY2),boy3=mk('z',C.BOY3),clerk=mk('c',C.CLERK),doc=mk('o',C.DOC);
const N=t=>({neon:t,neonColor:'#ffd24a'});
module.exports=[
// ===== День 0: посудомойка =====
S(0,'kitchen',cl('h',1.7,2.0),[h(0,{moods:[[0,'angry']],gestures:[[0,'talk']]}),dana(1,{moods:[[0,'angry']]})],{}),
S(1,'kitchen',md('d',1.25,1.45),[dana(0,{moods:[[0,'smug']],gestures:[[0,'point']]}),h(1,{moods:[[0,'tired']]})],{}),
S(2,'kitchen','push',[dana(0,{moods:[[0,'angry']],gestures:[[0,'talk']],prop:'book'}),h(1,{moods:[[0,'tired']],gestures:[[0,'crossed']]})],{says:[[0,-1,'There is a right way to load it.','d']]}),
S(3,'kitchen',cl('d',1.8,2.1),[dana(0,{moods:[[0,'angry'],[2.4,'calm']],talk:[[0,2.2]]}),h(1,{moods:[[0,'tired']]})],{fx:[[2.5,'freeze',{target:'d'}]]}),
S(4,'kitchen','pull',[h(1,{moods:[[0,'shock']],reacts:[[1.4,'jump']]})],{sfx:[[1.2,'thud',.7]],tags:[[1.4,3.6,'IT DOESN\'T BREAK',{xy:[900,720],dx:120,dy:-120}]]}),
S(5,'kitchen',cl('h',1.7,2.0),[h(0,{moods:[[0,'smug'],[2.8,'worry']],prop:'coffee'})],{fx:[[1.2,'steam',{target:'h'}]],thinks:[[-3,-1,'I won the argument.','h']]}),
S(6,'kitchen','push',[h(0,{moods:[[0,'sad']],reacts:[[.6,'slump']]})],{fx:[[.8,'gloom',{target:'h'}]]}),
S(7,'hallway','track',[h([-.6,4.4],{moods:[[0,'worry']],moves:[{t0:.2,t1:3.2,to:[.4,8.8]}]})],{says:[[0,-1,'Dana?','h']]}),
S(8,'streetDay','pull',[h(0,{moods:[[0,'shock']]})],{crowd:{x:[-5,5],z:[8,12],n:10,blurFar:8},fx:[[.4,'question',{target:'h'}]]}),
S(9,'suburbs','panR',[man([-3,6],{moods:[[0,'fear']],gestures:[[0,'point']]}),man2([1,6.4],{moods:[[0,'worry']],gestures:[[0,'handsFace']]}),clerk([4,6.1],{moods:[[0,'cry']]})],{says:[[0,2,'Anna!','m']]}),
S(10,'road','pull',[],{tags:[[.4,3,'NO ONE AT THE WHEEL',{xy:[960,640],dx:120,dy:-150}]],fx:[[1,'smokePuff',{}]]}),
S(11,'road',cl('h',1.6,1.9),[h(0,{moods:[[0,'shock']]})],{fx:[[.5,'exclaim',{target:'h'}]]}),
I(12,{type:'phone',mode:'chat',title:'NEWS',msgs:[[.3,'BREAKING: EVERY WOMAN AND GIRL HAS VANISHED','them']]}),
I(13,{type:'counter',from:0,to:4000000000,label:'PEOPLE GONE IN ONE SECOND',icon:'money'}),
S(14,'cityNight',cl('h',1.7,2.0),[h(0,{moods:[[0,'fear']]})],{...N('100 YEARS LEFT')}),
S(15,'rainyNight','pull',[h(0,{moods:[[0,'worry']]})],{fx:[[.2,'rain',{}]],tags:[[.4,3.8,'LIQUID NITROGEN',{xy:[1100,640],dx:100,dy:-160}]]}),
S(16,'road','panL',[h(0,{moods:[[0,'worry']]})],{...N('THE FUTURE IS IN THE BACK')}),
// ===== День 1 =====
I(17,{type:'timeline',from:'DAY 0',marks:[[.2,'DAY 1','#ffd24a']],span:[.2,.2],spanLabel:''}),
S(18,'road','pull',[],{crowd:{x:[-5,5],z:[8,13],n:24,blurFar:9},tags:[[.3,2,'HALF OF ALL DRIVERS',{xy:[960,640],dx:100,dy:-180}]]}),
S(19,'road','panR',[],{crowd:{x:[-6,6],z:[7,12],n:14,blurFar:9},fx:[[.6,'smokePuff',{}]],tags:[[.3,2.7,'A PARKING LOT OF CARS',{xy:[960,700],dx:120,dy:-120}]]}),
S(20,'airport','push',[pilot(0,{moods:[[0,'joy']],gestures:[[0,'thumbsUp']]})],{tags:[[.4,2.6,'PILOTS WERE THE LUCKY ONES',{actor:'p',dx:150,dy:-230}]]}),
S(21,'airport',cl('p',1.7,2.0),[pilot(0,{moods:[[0,'wow']],gestures:[[0,'salute']]})],{fx:[[.5,'check',{target:'p'}]],tags:[[.4,2.6,'FEW PERCENT WERE WOMEN',{actor:'p',dx:150,dy:-170}]]}),
S(22,'airport','pull',[pilot([-1.5,5],{moods:[[0,'smug']]}),mk('q',C.PILOT)([1.6,5.2],{moods:[[0,'joy']]})],{tags:[[.4,2.4,'EVERY PLANE LANDS',{actor:'p',dx:150,dy:-230}]]}),
S(23,'livingRoom',cl('h',1.8,2.1),[h(0,{pose:'sit',moods:[[0,'wow'],[2,'cry']]})],{fx:[[2.2,'tears',{target:'h'}]],tags:[[.2,1.8,'ON THE NEWS',{actor:'h',dx:150,dy:-200}]]}),
S(24,'hospitalHall','push',[],{crowd:{x:[-3,3],z:[6,9],n:3,blurFar:8},tags:[[.5,2.3,'THEN THE HOSPITALS',{xy:[960,520],dx:100,dy:-100}]]}),
I(25,{type:'counter',from:0,to:66,prefix:'',label:'% OF HEALTH WORKERS ARE WOMEN',icon:'money'}),
S(26,'pharmacy','panL',[man([-.6,4.5],{moods:[[0,'worry']]})],{tags:[[.2,.9,'NURSES',{xy:[420,520]}],[.95,1.5,'MIDWIVES',{xy:[700,520]}],[1.55,2.0,'TECHNICIANS',{xy:[980,520]}]]}),
S(27,'hospitalHall',md('m',1.2,1.4),[man([0,4.5],{moods:[[0,'fear']],gestures:[[0,'handsFace']]})],{tags:[[1.2,2.6,'THE NIGHT SHIFT IS GONE',{actor:'m',dx:150,dy:-230}]]}),
S(28,'hospitalRoom','push',[surg(0,{moods:[[0,'worry']],gestures:[[0,'idle']]})],{tags:[[.3,1.9,'A SURGEON',{actor:'s',dx:140,dy:-230}]]}),
S(29,'hospitalRoom','pull',[surg(0,{moods:[[0,'worry']],pose:'back'})],{}),
S(30,'hospitalRoom',cl('s',1.9,2.3),[surg(0,{moods:[[0,'fear']],gestures:[[0,'idle']]})],{fx:[[.6,'sweat',{target:'s'}]],thinks:[[3,-1,'Nobody to hand me the tool.','s']]}),
S(31,'hospitalRoom','push',[surg(0,{moods:[[0,'tired']],gestures:[[0,'point']]})],{}),
I(32,{type:'counter',from:0,to:60,label:'HOURS ALONE',icon:'play'}),
S(33,'classroom','pull',[boy([-1.5,5],{moods:[[0,'sad']],pose:'sit'}),boy2([0,5.2],{moods:[[0,'worry']],pose:'sit'}),boy3([1.6,5],{moods:[[0,'shy']],pose:'sit'})],{tags:[[.4,3.2,'2/3 OF TEACHERS WERE WOMEN',{xy:[960,360],dx:100,dy:-90}]]}),
S(34,'classroom','push',[boy([-1.5,5],{moods:[[0,'worry']],pose:'sit'}),boy2([0,5.2],{moods:[[0,'sad']],pose:'sit'}),boy3([1.6,5],{moods:[[0,'fear']],pose:'sit'})],{tags:[[.4,3.4,'MILLIONS OF EMPTY CLASSROOMS',{xy:[960,360],dx:100,dy:-90}]]}),
S(35,'classroom',cl('x',1.8,2.1),[boy([0,5],{moods:[[0,'worry'],[2,'sad']],pose:'sit'})],{thinks:[[0,-1,'What do we do now?','x']]}),
S(36,'livingRoom',cl('h',1.7,2.0),[h(0,{moods:[[0,'fear']],gestures:[[0,'hips']]})],{fx:[[1.2,'dizzy',{target:'h'}]],...N('END OF DAY 1')}),
S(37,'cityNight','pull',[h(0,{moods:[[0,'sad']]})],{tags:[[.4,2.2,'HALF THE PEOPLE',{actor:'h',dx:150,dy:-230}]]}),
I(38,{type:'note',lines:['IT LOST THE HALF','THAT HELD EVERYTHING UP']}),
];
