const {S,A,I,cl,co,md,fl}=require('./lib');
const C=require('./cast');
const mk=(id,ch)=>(slot,o={})=>A(id,ch,slot,o);
const h=mk('h',C.Y),marg=mk('g',C.MARG),anch=mk('n',C.ANCH),man=mk('m',C.MAN),clerk=mk('c',C.CLERK),gov=mk('v',C.GOV);
const N=t=>({neon:t,neonColor:'#ffd24a'});
module.exports=[
// ===== День 0: парк, собака пропала =====
S(0,'parkSunset','push',[h(0,{moods:[[0,'joy']],gestures:[[0,'cheer']],reacts:[[1.6,'jumpHigh']]})],{fx:[[3.6,'poof',{}]],tags:[[.3,3.2,'GOOD BOY!',{actor:'h',dx:150,dy:-230}]]}),
S(1,'parkSunset',cl('h',1.7,2.0),[h(0,{moods:[[0,'shock']],gestures:[[0,'idle']]})],{fx:[[.4,'question',{target:'h'}]],tags:[[.2,2.2,'THE BALL DROPS. BOUNCES TWICE.',{xy:[900,720],dx:120,dy:-120}]]}),
S(2,'parkSunset','pull',[h(0,{moods:[[0,'worry']],gestures:[[0,'idle']],facing:[[2,-1]]})],{says:[[3,-1,'Buddy?','h']],tags:[[.3,2,'NOBODY CHASES IT',{xy:[900,720],dx:120,dy:-120}]]}),
S(3,'parkSunset','panL',[h(0,{moods:[[0,'fear']],reacts:[[.4,'spin']]})],{tags:[[.4,3.6,'A PARK THAT IS NEVER QUIET',{actor:'h',dx:150,dy:-230}]]}),
S(4,'parkSunset','pull',[man([2.5,6],{moods:[[0,'shock']],gestures:[[0,'idle']]})],{tags:[[.3,2.4,'NO PIGEONS',{xy:[560,300]}],[2.5,3.8,'NO SQUIRRELS',{xy:[1100,300]}]]}),
S(5,'parkSunset',cl('m',1.8,2.1),[man(0,{moods:[[0,'sad']],gestures:[[0,'point']]})],{tags:[[.3,4,'A LEASH, STILL SHAPED LIKE A DOG',{actor:'m',dx:150,dy:-200}]]}),
I(6,{type:'phone',mode:'chat',title:'ALERT',msgs:[[.3,'EVERY ANIMAL ON EARTH IS GONE','them']]}),
I(7,{type:'note',lines:['DOGS · CATS · COWS','WHALES · SHARKS','SPIDERS · BEES']}),
S(8,'parkSunset','push',[h(0,{moods:[[0,'shock']]})],{fx:[[.6,'dizzy',{target:'h'}]],tags:[[.2,3.2,'EVERYTHING WITH A HEARTBEAT, A SHELL, OR SIX LEGS',{actor:'h',dx:150,dy:-230}]]}),
I(9,{type:'counter',from:8000000,to:1,label:'SPECIES LEFT: ONE (US)'}),
S(10,'cityNight',cl('h',1.7,2.0),[h(0,{moods:[[0,'sad']]})],{...N('A TRAGEDY')}),
S(11,'farm','pull',[h(0,{moods:[[0,'worry']],gestures:[[0,'idle']]})],{tags:[[.3,2.8,'BUT BY THE END OF THIS STORY…',{actor:'h',dx:150,dy:-230}]]}),
S(12,'farm',cl('h',1.8,2.1),[h(0,{moods:[[0,'wow']],gestures:[[0,'idle']],prop:'book'})],{tags:[[.3,3,'A TINY PAINTBRUSH',{actor:'h',dx:150,dy:-200}]]}),
S(13,'streetDay','pull',[],{crowd:{x:[-6,6],z:[7,13],n:28,blurFar:9},tags:[[.3,2.6,'EIGHT BILLION PEOPLE',{xy:[960,420],dx:100,dy:-90}]]}),
I(14,{type:'note',lines:['NOT A LOSS.','THE ENGINE, PULLED','OUT OF THE CAR.']}),
// ===== День 1 =====
S(15,'parkSunset','push',[h(0,{moods:[[0,'sad']],pose:'sit',gestures:[[0,'idle']]})],{tags:[[.3,3,'ONE HOUR · HOLDING THE BALL',{actor:'h',dx:150,dy:-200}]],...N('DAY 1')}),
S(16,'livingRoom','pull',[h(0,{moods:[[0,'sad']],gestures:[[0,'idle']]})],{tags:[[1,3.6,'NO CLAWS ON THE FLOOR',{actor:'h',dx:150,dy:-230}]]}),
S(17,'livingRoom','push',[h(0,{moods:[[0,'sad']],gestures:[[0,'idle']]})],{tags:[[.4,3.4,'NO TAIL AGAINST THE COUCH',{xy:[1100,640],dx:100,dy:-120}]]}),
S(18,'kitchen',cl('h',1.8,2.1),[h(0,{moods:[[0,'sad'],[2,'cry']],gestures:[[0,'idle']]})],{fx:[[2,'tears',{target:'h'}]],tags:[[.3,3.6,'HIS BOWL: IN. OUT. IN.',{actor:'h',dx:150,dy:-200}]]}),
S(19,'streetDay','panR',[h([-2,6],{moods:[[0,'wow']],moves:[{t0:.2,t1:3.8,to:[2,6.2]}]})],{tags:[[.4,3.8,'NOTHING HAS BITTEN YOU',{actor:'h',dx:150,dy:-230}]]}),
S(20,'streetDay',cl('h',1.8,2.1),[h(0,{moods:[[0,'wow'],[2.4,'shock']],gestures:[[0,'point']]})],{fx:[[.5,'bulb',{target:'h'}],[2.6,'exclaim',{target:'h'}]].slice(0,1),tags:[[.2,2.2,'NOT ONE MOSQUITO',{actor:'h',dx:150,dy:-200}]]}),
I(21,{type:'counter',from:0,to:600000,label:'MALARIA DEATHS PER YEAR'}),
I(22,{type:'counter',from:600000,to:0,label:'TODAY: ZERO (FIRST TIME EVER)'}),
S(23,'studio','pull',[anch(0,{moods:[[0,'joy'],[3.4,'worry']],gestures:[[0,'talk']]})],{says:[[0,6,'Malaria deaths today: zero.','n']],neon:'LIVE',neonActor:'n',neonColor:'#e5262d'}),
S(24,'studio',cl('n',1.8,2.1),[anch(0,{moods:[[0,'shy'],[2.2,'sad']],reacts:[[2.2,'slump']]})],{thinks:[[0,5,'Celebrating on the worst day ever.','n']],fx:[[3.4,'gloom',{target:'n'}]]}),
// ===== День 2: холодильник =====
S(25,'kitchen','push',[h(0,{moods:[[0,'worry']],gestures:[[0,'think']]})],{titles:[[.1,2.4,'DAY 2',{y:190,color:'#ffd24a'}]],tags:[[1.4,3,'SOME ANIMALS AREN\'T GONE',{actor:'h',dx:150,dy:-230}]]}),
S(26,'kitchen','panR',[],{tags:[[.2,1.0,'BACON',{xy:[420,540]}],[1.05,2,'EGGS',{xy:[760,540]}],[2.05,3.1,'CHEESE',{xy:[1100,540]}]]}),
S(27,'kitchen',md('h',1.2,1.4),[h(0,{moods:[[0,'wow']],gestures:[[0,'point']]})],{tags:[[.3,3.3,'ALREADY MADE = STAYS',{actor:'h',dx:150,dy:-230}]]}),
S(28,'supermarket','pull',[h(0,{moods:[[0,'worry']],gestures:[[0,'idle']]})],{tags:[[.3,3.3,'NOT YET MADE = NEVER WILL BE',{actor:'h',dx:150,dy:-230}]]}),
I(29,{type:'note',lines:['NO NEW MILK.','NO NEW EGGS.','NO NEW ANYTHING.'],cross:true}),
S(30,'suburbs','push',[marg([-1,6],{moods:[[0,'smug']],gestures:[[0,'crossed']]}),h([1,6.2],{moods:[[0,'calm']]})],{tags:[[.3,3.6,'NEIGHBOR MARGUERITE',{actor:'g',dx:150,dy:-230}]]}),
S(31,'suburbs',cl('g',1.8,2.1),[marg(0,{moods:[[0,'smug']],gestures:[[0,'hips']]})],{fx:[[1,'sparkles',{target:'g'}]],tags:[[.3,3.4,'VEGAN FOR 12 YEARS',{actor:'g',dx:150,dy:-200}]]}),
S(32,'suburbs','push',[marg([-1,6],{moods:[[0,'smug']],gestures:[[0,'talk']]}),h([1,6.2],{moods:[[0,'smug']],gestures:[[0,'talk']]})],{says:[[0,4,'I\'ll be fine.','g'],[5,-1,'Tell me that again in March.','h']]}),
S(33,'suburbs',cl('g',1.9,2.2),[marg(0,{moods:[[0,'laugh']],reacts:[[.4,'laughShake']]})],{thinks:[[0,-1,'She doesn\'t know yet.','h']]}),
// ===== День 9: магазин =====
S(34,'supermarket','track',[h([-2,5],{moods:[[0,'worry']],moves:[{t0:.2,t1:3.2,to:[1.6,5.2]}]})],{titles:[[.1,2.4,'DAY 9',{y:190,color:'#ffd24a'}]],tags:[[1.5,3.3,'THE MEAT AISLE IS EMPTY',{actor:'h',dx:150,dy:-230}]]}),
S(35,'supermarket','panR',[h([-2,5],{moods:[[0,'shock']],moves:[{t0:.2,t1:3.2,to:[2,5.2]}]})],{tags:[[.3,1.6,'DAIRY: EMPTY',{xy:[640,500]}],[1.8,3.5,'EGGS: "NO"',{xy:[1100,500]}]]}),
I(36,{type:'counter',from:0,to:17,label:'% OF ALL CALORIES FROM ANIMALS',prefix:'~'}),
I(37,{type:'counter',from:0,to:33,label:'% OF ALL PROTEIN',prefix:'~'}),
S(38,'supermarket',cl('h',1.8,2.1),[h(0,{moods:[[0,'fear']],reacts:[[.4,'tremble']]})],{tags:[[.2,2.5,'NOT SCARCE. GONE.',{actor:'h',dx:150,dy:-200}]]}),
S(39,'supermarket','pull',[h(0,{moods:[[0,'worry']],gestures:[[0,'think']]})],{tags:[[.2,4.2,'THE FOOD YOU CAN SEE… NOW THE FOOD YOU CAN\'T',{actor:'h',dx:150,dy:-230}]]}),
// ===== Месяц 1: невидимое =====
S(40,'convenience','push',[h(0,{moods:[[0,'sad']],gestures:[[0,'idle']]})],{titles:[[.1,2.4,'MONTH 1',{y:190,color:'#ffd24a'}]],tags:[[1,2.7,'CAT FOOD: GONE',{xy:[900,520]}]]}),
S(41,'bedroom',cl('h',1.7,2.0),[h(0,{moods:[[0,'disgust']],gestures:[[0,'idle']]})],{tags:[[.2,2.6,'LEATHER SHOES: CRACKING',{actor:'h',dx:150,dy:-120}]]}),
S(42,'mall','panR',[h([-2,5],{moods:[[0,'worry']],moves:[{t0:.2,t1:2.4,to:[1,5.2]}]})],{tags:[[.2,2.6,'WOOL COAT: NO REPLACEMENT',{actor:'h',dx:150,dy:-230}]]}),
S(43,'mall',md('h',1.2,1.4),[h(0,{moods:[[0,'shock']],gestures:[[0,'point']]})],{tags:[[.2,2.9,'YOUR LIPSTICK: DISCONTINUED',{actor:'h',dx:150,dy:-230}]]}),
S(44,'mall','push',[h(0,{moods:[[0,'worry']]})],{tags:[[.2,.9,'BEETLES',{xy:[420,540]}],[.95,1.5,'SILK',{xy:[760,540]}],[1.55,2.2,'HONEY',{xy:[1100,540]}],[2.25,2.9,'WAX',{xy:[1380,540]}]]}),
S(45,'mall','pull',[h(0,{moods:[[0,'shock']]})],{tags:[[.2,1.4,'GELATIN',{xy:[620,540]}],[1.5,2.6,'GLUE',{xy:[1000,540]}]]}),
S(46,'hospitalRoom','push',[h(0,{moods:[[0,'worry']]})],{tags:[[.4,2.6,'VACCINES GROWN IN EGGS',{actor:'h',dx:150,dy:-230}]]}),
S(47,'hospitalRoom',cl('h',1.8,2.1),[h(0,{moods:[[0,'wow']]})],{fx:[[.5,'bulb',{target:'h'}]],thinks:[[0,-1,'Nobody ever noticed.','h']]}),
// ===== Земля =====
S(48,'farm','pull',[],{tags:[[.3,3.5,'3/4 OF FARMLAND FEEDS LIVESTOCK',{xy:[960,480],dx:100,dy:-120}]]}),
S(49,'farm','panL',[],{tags:[[.3,3.5,'WITHOUT THEM: THE LAND IS FREE',{xy:[960,500],dx:100,dy:-100}]],fx:[[.5,'sparkles',{}]]}),
S(50,'farm','track',[gov([-1.5,6],{moods:[[0,'joy']],gestures:[[0,'point']]}),mk('w',C.FARM)([1.5,6.2],{moods:[[0,'joy']]})],{tags:[[.3,3.8,'FENCES OUT. WHEAT, CORN, SOY IN.',{actor:'v',dx:150,dy:-230}]]}),
S(51,'livingRoom',md('h',1.2,1.4),[h(0,{pose:'sit',moods:[[0,'joy']],gestures:[[0,'cheer']]})],{tags:[[.2,2.2,'ON THE NEWS',{actor:'h',dx:150,dy:-200}],[2.3,3.9,'HOPE: ~6 WEEKS',{actor:'h',dx:-150,dy:-120}]]}),
S(52,'farm','pull',[h(0,{moods:[[0,'wow'],[2.5,'worry']]})],{fx:[[2.8,'question',{target:'h'}]],tags:[[.3,2.4,'THE WORLD CAN DO THIS',{actor:'h',dx:150,dy:-230}],[2.8,4,'THEN SPRING COMES',{actor:'h',dx:-150,dy:-120}]]}),
];
