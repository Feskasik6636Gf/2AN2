const {S,A,I,cl,co,md,fl}=require('./lib');
const C=require('./cast');
const mk=(id,ch)=>(slot,o={})=>A(id,ch,slot,o);
const h=mk('h',C.Y),hh=mk('h',C.YH),enes=mk('e',C.ENES),boy=mk('b',C.BOY),smom=mk('s',C.SMOM),wom=mk('w',C.WOM),rep=mk('r',C.REP),man=mk('x',C.MAN),mom=mk('m',C.MOM);
const N=t=>({neon:t,neonColor:'#ffd24a'});
const FANS=(n=24,o={})=>({crowd:{x:[-6,6],z:[6.5,12],n,blurFar:9},...o});
module.exports=[
// ===== Сэндвич =====
S(200,'stadium','push',[boy([-.4,5.4],{moods:[[0,'smug']],gestures:[[0,'idle']]}),hh([1,5],{moods:[[0,'fear']],gestures:[[0,'flex']]})],{tags:[[.2,1.5,'HE DOESN\'T TURN AROUND',{actor:'b',dx:150,dy:-230}],[1.6,2.4,'HE REACHES THE FOOT OF THE BEAM',{actor:'b',dx:-150,dy:-170}]]}),
S(201,'stadium',cl('b',1.8,2.1),[boy(0,{moods:[[0,'wow']],gestures:[[0,'idle']]})],{tags:[[.2,2,'HE LOOKS UP AT YOU · HUGE EYES',{actor:'b',dx:150,dy:-200}]]}),
S(202,'stadium',cl('b',1.9,2.3),[boy(0,{moods:[[0,'joy']],gestures:[[0,'money']],prop:'book'})],{fx:[[.8,'sparkles',{target:'b'}]],tags:[[.2,1.5,'HE UNZIPS HIS BACKPACK',{actor:'b',dx:150,dy:-200}],[1.6,3.5,'A CHEESE SANDWICH',{actor:'b',dx:-150,dy:-170}]]}),
S(203,'stadium',cl('b',1.9,2.2),[boy(0,{moods:[[0,'smug']],gestures:[[0,'talk']]})],{says:[[3,-1,'My mom says you can\'t think when you\'re hungry.','b']]}),
S(204,'stadium','push',[boy([.4,5.4],{moods:[[0,'wow']],gestures:[[0,'point']],reacts:[[1.6,'jump']]}),hh([1.4,5],{moods:[[0,'fear']],gestures:[[0,'flex']]})],{tags:[[.2,1.6,'YOU DON\'T HAVE A HAND FREE',{actor:'h',dx:150,dy:-230}],[1.7,3.2,'HE CLIMBS UP ON A SEAT',{actor:'b',dx:-150,dy:-170}]]}),
S(205,'stadium','pull',[boy([.2,5.4],{moods:[[0,'angry']],gestures:[[0,'punch']]}),hh([.9,5],{moods:[[0,'wow']],gestures:[[0,'flex']]})],{tags:[[.2,3.2,'HE STRETCHES AS HIGH AS HE CAN… AND PUSHES IT IN YOUR MOUTH',{actor:'b',dx:150,dy:-230}]]}),
S(206,'stadium',cl('h',2.0,2.4),[hh(0,{moods:[[0,'wow'],[1,'joy']],gestures:[[0,'coffee']]})],{fx:[[.6,'check',{target:'h'}]],tags:[[.2,2.5,'ONE BITE · WARM AND SQUISHED',{actor:'h',dx:150,dy:-200}]]}),
S(207,'stadium',cl('h',2.0,2.4),[hh(0,{moods:[[0,'love']],gestures:[[0,'idle']]})],{fx:[[.5,'hearts',{target:'h'}],[1,'sparkles',{target:'h'}]],tags:[[.2,2.5,'THE BEST THING YOU\'VE EVER TASTED',{actor:'h',dx:150,dy:-200}]]}),
S(208,'stadium','pull',[hh(0,{moods:[[0,'wow'],[1,'smug']],gestures:[[0,'flex']]})],{fx:[[.4,'godRays',{}]],tags:[[.2,1.4,'YOUR VISION CLEARS',{actor:'h',dx:150,dy:-230}],[1.5,2.5,'YOUR HANDS STOP SHAKING',{actor:'h',dx:-150,dy:-170}]]}),
S(209,'stadium','push',[],{fx:[[.4,'sparkles',{}]],tags:[[.2,2.5,'THE BEAM SLOWLY CLIMBS BACK UP',{xy:[960,320],dx:100,dy:-60}]]}),
S(210,'stadium',cl('h',1.9,2.2),[hh(0,{moods:[[0,'joy']],gestures:[[0,'talk']]})],{says:[[0,-1,'Thank you.','h']],tags:[[.2,2.6,'(MOUTH FULL)',{actor:'h',dx:150,dy:-120}]]}),
S(211,'stadium',cl('b',1.8,2.1),[boy(0,{moods:[[0,'joy']],gestures:[[0,'wave']]})],{says:[[0,-1,'You\'re welcome.','b']]}),
S(212,'stadium','track',[boy([-1,6],{moods:[[0,'joy']],moves:[{t0:.4,t1:2.4,to:[3,6.2]}]}),smom([3.6,6.2],{moods:[[0,'love']],gestures:[[0,'wave']]})],{tags:[[.2,2.6,'HE WALKS BACK TO HIS MOM',{actor:'b',dx:150,dy:-230}]]}),
// ===== Крыша падает =====
S(213,'stadium','pull',[],{titles:[[.1,1.5,'MINUTE 11',{y:190,color:'#ffd24a'}]],tags:[[.4,2.7,'THE LAST PERSON WALKS THROUGH THE GATE',{xy:[960,500],dx:100,dy:-100}]]}),
S(214,'stadium','push',[hh([-.4,5],{moods:[[0,'worry'],[1.6,'wow']],moves:[{t0:.6,t1:1.8,to:[2,6]}],reacts:[[.6,'jump']]})],{fx:[[2.4,'shockwave',{}]],tags:[[.2,2.2,'YOU STEP OFF THE BEAM',{actor:'h',dx:150,dy:-230}],[2.4,3.8,'THE WHOLE ROOF COLLAPSES',{xy:[960,320],dx:100,dy:-60}]]}),
S(215,'stadium','pull',[],{fx:[[.3,'explosion',{}],[.6,'smokePuff',{}]].slice(0,2),tags:[[.2,3.6,'90 TONS OF STEEL AND RAINWATER · AN EMPTY STADIUM',{xy:[960,500],dx:100,dy:-80}]]}),
S(216,'stadium','push',[],{tags:[[.2,1.5,'NOT A SINGLE PERSON INSIDE',{xy:[960,500],dx:100,dy:-80}]]}),
S(217,'rainyNight','pull',[hh(0,{moods:[[0,'sad'],[1.4,'love']],gestures:[[0,'idle']]})],{fx:[[.3,'rain',{}]],tags:[[.2,1.5,'NOT A SINGLE ONE',{actor:'h',dx:150,dy:-230}],[1.6,2.8,'YOU STAND THERE IN THE RAIN',{actor:'h',dx:-150,dy:-170}]]}),
S(218,'rainyNight',cl('h',1.9,2.3),[hh(0,{moods:[[0,'cry']],reacts:[[.4,'tremble']],gestures:[[0,'idle']]})],{fx:[[.5,'tears',{target:'h'}]],tags:[[.2,2,'SHAKING · HOLDING A CRUMB',{actor:'h',dx:150,dy:-200}],[2.1,3.2,'ENES WALKS UP BEHIND YOU',{actor:'h',dx:-150,dy:-170}]]}),
S(219,'rainyNight','push',[enes([-.6,6],{moods:[[0,'smug']],gestures:[[0,'idle']],prop:'book'}),hh([.9,6.2],{moods:[[0,'sad']]})],{tags:[[.2,2.7,'SHE PUTS HER COAT OVER YOUR SHOULDERS',{actor:'e',dx:150,dy:-230}]]}),
S(220,'rainyNight',cl('e',1.9,2.2),[enes(0,{moods:[[0,'smug']],gestures:[[0,'talk']]})],{says:[[0,1,'Good.','e']],tags:[[1,2,'THAT\'S ALL',{actor:'e',dx:150,dy:-200}]]}),
S(221,'rainyNight',cl('e',2.0,2.4),[enes(0,{moods:[[0,'love'],[1,'smug']]})],{fx:[[.8,'sparkles',{target:'e'}]],tags:[[.2,1.9,'FROM ENES VARGA: A MEDAL',{actor:'e',dx:150,dy:-200}]]}),
// ===== Утро =====
S(222,'studio','push',[rep(0,{moods:[[0,'joy']],gestures:[[0,'talk']]})],{titles:[[.1,2.2,'THE NEXT MORNING',{y:190,color:'#ffd24a'}]],tags:[[.4,2.7,'THE NEWS IS FULL OF IT',{actor:'r',dx:150,dy:-230}]]}),
I(223,{type:'tv',title:'HERO SAVES 40,000',ticker:'EVERYONE ESCAPES AN EMPTY-STADIUM COLLAPSE',channel:'NEWS 6',live:true}),
S(224,'livingRoom','pull',[hh(0,{moods:[[0,'shy']],gestures:[[0,'idle']]})],{fx:[[.4,'likes',{}]],tags:[[.2,2.6,'YOUR FACE ON EVERY SCREEN · YOUR MASK · YOUR HOODIE',{actor:'h',dx:150,dy:-230}]]}),
S(225,'kitchen',{move:'push',zoom:[1.8,2.4],focus:[960,640],bgBlur:3},[],{fx:[[.6,'sparkles',{}]],tags:[[.2,1.6,'YOUR SLIGHTLY SQUISHED SANDWICH',{xy:[960,640],dx:100,dy:-100}]]}),
S(226,'studio','push',[rep([-1,4],{moods:[[0,'wow']],gestures:[[0,'talk']]}),enes([1,4.2],{moods:[[0,'smug']],gestures:[[0,'idle']]})],{tags:[[.2,2,'A REPORTER ASKS ENES HOW IT HAPPENED',{actor:'r',dx:150,dy:-230}]]}),
S(227,'studio',cl('e',1.8,2.1),[enes(0,{moods:[[0,'smug']],gestures:[[0,'talk']]})],{tags:[[.2,2,'SHE SAYS SOMETHING YOU\'LL NEVER FORGET',{actor:'e',dx:150,dy:-200}]]}),
S(228,'studio',cl('e',1.9,2.2),[enes(0,{moods:[[0,'angry']],gestures:[[0,'talk']]})],{says:[[0,-1,'He didn\'t save them.','e']]}),
S(229,'studio',cl('e',1.9,2.3),[enes(0,{moods:[[0,'love']],gestures:[[0,'talk']]})],{says:[[0,-1,'He held the roof up. The people did the saving.','e']],fx:[[1.4,'hearts',{target:'e'}]]}),
S(230,'livingRoom',cl('h',1.8,2.1),[hh(0,{moods:[[0,'wow'],[1.2,'love']],gestures:[[0,'think']]})],{tags:[[.2,2,'YOU THINK ABOUT THAT FOR A LONG TIME',{actor:'h',dx:150,dy:-200}]]}),
// ===== Год спустя =====
S(231,'cityNight','pull',[hh(0,{moods:[[0,'calm']],gestures:[[0,'idle']]})],{titles:[[.1,2.2,'A YEAR LATER',{y:190,color:'#ffd24a'}]],tags:[[.4,2,'PATROLLING AT NIGHT',{actor:'h',dx:150,dy:-230}]]}),
S(232,'cityNight','push',[hh(0,{moods:[[0,'wow'],[1.8,'angry']],reacts:[[1.9,'jumpHigh']]})],{fx:[[.4,'exclaim',{target:'h'}],[2,'speedLines',{}]],tags:[[.2,2,'A SCREAM · A WOMAN FALLING FROM A ROOFTOP',{actor:'h',dx:150,dy:-230}],[2.1,3.9,'YOU DON\'T HESITATE',{actor:'h',dx:-150,dy:-170}]]}),
S(233,'cityNight','track',[hh([-3,6],{moods:[[0,'angry']],moves:[{t0:.2,t1:2.8,to:[3,6.2]}],run:true})],{fx:[[.4,'speedLines',{}]],tags:[[.2,3.1,'DIVE · MATCH HER SPEED · WRAP YOUR ARMS',{actor:'h',dx:150,dy:-230}]]}),
S(234,'cityNight','panR',[hh([-.6,6],{moods:[[0,'wow']],gestures:[[0,'hug']]}),wom([.4,6.2],{moods:[[0,'shock']]})],{fx:[[.6,'sparkles',{}]],tags:[[.2,3.1,'A LONG, GENTLE ARC',{actor:'h',dx:150,dy:-230}]]}),
S(235,'streetDay','pull',[hh([-.6,6],{moods:[[0,'joy']],gestures:[[0,'hug']]}),wom([.4,6.2],{moods:[[0,'shock'],[1.4,'wow']]})],{fx:[[.8,'sparkles',{}]],tags:[[.2,2.2,'YOU LAND · SOFT AS A FEATHER',{actor:'h',dx:150,dy:-230}]]}),
S(236,'streetDay',cl('w',1.8,2.1),[wom(0,{moods:[[0,'wow'],[1.2,'joy']],gestures:[[0,'talk']]})],{says:[[2,-1,'That\'s it?','w']]}),
S(237,'streetDay','push',[wom([-.6,6],{moods:[[0,'joy']],gestures:[[0,'talk']]}),hh([.9,6.2],{moods:[[0,'smug']],gestures:[[0,'talk']]})],{says:[[0,3,'I thought it had hurt.','w'],[4,-1,'That\'s the idea.','h']]}),
S(238,'streetDay','pull',[wom([-.6,6],{moods:[[0,'love']],gestures:[[0,'hug']],moves:[{t0:1.8,t1:3,to:[-3.4,6.4]}]}),hh([.9,6.2],{moods:[[0,'joy']]})],{fx:[[.6,'hearts',{target:'w'}]],tags:[[.2,3,'SHE LAUGHS · HUGS YOU · WALKS AWAY',{actor:'w',dx:150,dy:-230}]]}),
S(239,'cityNight',cl('h',1.8,2.1),[hh(0,{moods:[[0,'love']],gestures:[[0,'idle']]})],{tags:[[.2,2.8,'SHE\'LL NEVER KNOW THE SECRET OF YOUR POWER…',{actor:'h',dx:150,dy:-200}]]}),
I(240,{type:'note',lines:['NOT THE STRENGTH','NOT THE SPEED','NOT THE CAPE']}),
S(241,'garage','pull',[enes([-1.6,5],{moods:[[0,'smug']],gestures:[[0,'book']],prop:'book'}),boy([1.6,5.2],{moods:[[0,'joy']],gestures:[[0,'idle']]})],{tags:[[.2,1.4,'A WOMAN WITH A CLIPBOARD',{actor:'e',dx:150,dy:-230}],[1.5,2.6,'A BOY WITH A SANDWICH',{actor:'b',dx:150,dy:-230}]]}),
S(242,'stadium','pull',[],FANS(44,{fx:[[.5,'sparkles',{}]],tags:[[.2,2.1,'AND 40,000 PEOPLE WHO CHOSE TO WALK',{xy:[960,360],dx:100,dy:-60}]],titles:[[2.3,3.7,'SO, HERE\'S THE QUESTION',{y:190,color:'#ffd24a'}]]})),
S(243,'livingRoom','push',[h(0,{moods:[[0,'wow']],gestures:[[0,'idle']]})],{tags:[[.2,4.1,'IF YOU WOKE UP TOMORROW WITH SUPERPOWERS…',{actor:'h',dx:150,dy:-230}]]}),
I(244,{type:'note',lines:['PUT ON THE CAPE','RIGHT AWAY?','OR CALL A STRUCTURAL','ENGINEER FIRST?']}),
S(245,'garage',cl('e',1.8,2.1),[enes(0,{moods:[[0,'smug']],gestures:[[0,'book']],prop:'book'})],{tags:[[.2,2.8,'TELL US IN THE COMMENTS',{actor:'e',dx:150,dy:-200}]]}),
S(246,'stadium','push',[hh([-.8,5],{moods:[[0,'wink']],gestures:[[0,'thumbsUp']]}),boy([.8,5.2],{moods:[[0,'joy']],gestures:[[0,'cheer']]})],{fx:[[.6,'confetti',{}]],tags:[[.2,2.8,'AND IF YOU\'D EATEN THAT SANDWICH, TOO…',{actor:'h',dx:150,dy:-230}]]}),
];
