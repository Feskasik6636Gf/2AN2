const {S,A,I,cl,co,md,fl}=require('./lib');
const C=require('./cast');
const mk=(id,ch)=>(slot,o={})=>A(id,ch,slot,o);
const h=mk('h',C.Y),rosa=mk('r',C.ROSA),pro=mk('p',C.PRO);
const N=t=>({neon:t,neonColor:'#ffd24a'});
module.exports=[
S(200,'stadium',cl('r',1.8,2.1),[rosa(0,{moods:[[0,'love']],gestures:[[0,'talk']]})],{fx:[[.4,'hearts',{target:'r'}]],says:[[0,-1,'You know…','r']]}),
S(201,'stadium','push',[rosa([-.6,5],{moods:[[0,'wow']],gestures:[[0,'think']]}),h([.9,5.2],{moods:[[0,'joy']]})],{tags:[[.2,1.4,'"I\'VE BEEN THINKING ABOUT YOUR CERTIFICATE"',{actor:'r',dx:150,dy:-230}]]}),
S(202,'stadium',cl('r',1.8,2.1),[rosa(0,{moods:[[0,'smug']],gestures:[[0,'book']],prop:'book'})],{tags:[[.2,3.2,'"I LOOKED AT THE FINE PRINT"',{actor:'r',dx:150,dy:-200}]]}),
I(203,{type:'note',lines:['A LITTLE WORN.','A LINE AT THE BOTTOM.']}),
I(204,{type:'note',lines:['HOW THIS TEST','WAS SCORED']}),
I(205,{type:'note',lines:['GUESSING: FREE','BLANK ANSWER: 0 POINTS']}),
S(206,'stadium',cl('r',1.9,2.2),[rosa(0,{moods:[[0,'love'],[1.6,'smug']],gestures:[[0,'talk']]})],{says:[[0,-1,'You left every single question blank.','r']]}),
S(207,'stadium',cl('h',1.8,2.1),[h(0,{moods:[[0,'wow']],gestures:[[0,'talk']]})],{says:[[2,-1,'I did.','h']],fx:[[.4,'question',{target:'h'}]]}),
S(208,'stadium','push',[rosa([-.6,5],{moods:[[0,'smug']],gestures:[[0,'talk']]}),h([.9,5.2],{moods:[[0,'wow']]})],{tags:[[.2,2.2,'THE SAME THING NEXT TO ALL OF THEM',{actor:'r',dx:150,dy:-230}]]}),
S(209,'stadium','pull',[rosa(0,{moods:[[0,'joy']],gestures:[[0,'book']],prop:'book'})],{tags:[[.2,1.6,'SHE TURNS IT AROUND',{actor:'r',dx:150,dy:-230}]]}),
I(210,{type:'note',lines:['I DON\'T KNOW','I DON\'T KNOW','I DON\'T KNOW']}),
I(211,{type:'counter',from:0,to:1400,label:'TIMES'}),
I(212,{type:'note',lines:['"I DON\'T KNOW."']}),
S(213,'stadium',cl('h',1.9,2.3),[h(0,{moods:[[0,'wow'],[1.6,'love']],gestures:[[0,'idle']]})],{tags:[[.2,2.4,'YOU\'D COMPLETELY FORGOTTEN',{actor:'h',dx:150,dy:-200}]],fx:[[1.4,'bulb',{target:'h'}]]}),
S(214,'streetDay','pull',[],{crowd:{x:[-6,6],z:[6,13],n:34,blurFar:10},tags:[[.2,2.2,'EVERYONE ELSE GUESSED',{xy:[960,400],dx:100,dy:-80}],[2.3,4.4,'A LUCKY GUESS STILL SCORES POINTS',{xy:[960,500],dx:100,dy:-80}]]}),
S(215,'stadium',cl('h',1.8,2.1),[h(0,{moods:[[0,'joy'],[1.6,'love']],gestures:[[0,'thumbsUp']]})],{fx:[[1,'sparkles',{target:'h'}]],tags:[[.2,3.5,'THE ONLY PERSON IN THE WORLD WHO TOLD THE TRUTH',{actor:'h',dx:150,dy:-200}]]}),
S(216,'desert','pull',[],{fx:[[.4,'sparkles',{}]],tags:[[.3,3.2,'A TINY SHINING DOT, CLIMBING INTO THE BLUE',{xy:[960,300],dx:100,dy:-60}]]}),
S(217,'stadium','push',[h([-.6,5],{moods:[[0,'joy']],gestures:[[0,'talk']]}),rosa([.9,5.2],{moods:[[0,'love']]})],{says:[[4,-1,'So I\'m not the dumbest person in the world.','h']]}),
S(218,'stadium',cl('r',1.8,2.1),[rosa(0,{moods:[[0,'laugh'],[1.4,'love']],reacts:[[.4,'laughShake']],gestures:[[0,'talk']]})],{fx:[[1.4,'hearts',{target:'r'}]],says:[[5,-1,'You\'re still pretty dumb,','r']]}),
S(219,'stadium',cl('r',1.9,2.2),[rosa(0,{moods:[[0,'love']],gestures:[[0,'talk']]})],{says:[[0,-1,'but you\'re the only one who\'s honest about it.','r']]}),
S(220,'streetDay','pull',[h(0,{moods:[[0,'wow']]})],{...N('THE REAL QUESTION')}),
I(221,{type:'note',lines:['THE SMARTEST PERSON','IN THE ROOM','WHO NEVER ASKS?']}),
I(222,{type:'note',lines:['OR THE DUMBEST','PERSON IN THE WORLD','WHO DOES?']}),
S(223,'stadium',cl('h',1.8,2.1),[h(0,{moods:[[0,'smug']],gestures:[[0,'point']]})],{tags:[[.2,2.8,'TELL US IN THE COMMENTS',{actor:'h',dx:150,dy:-200}]],fx:[[.8,'likes',{target:'h'}]]}),
S(224,'stadium','push',[h([-.6,5],{moods:[[0,'wink']],gestures:[[0,'thumbsUp']]}),rosa([.9,5.2],{moods:[[0,'joy']],gestures:[[0,'cheer']]})],{fx:[[.8,'confetti',{}]]}),
];
