// «You are officially the dumbest person in the world» — озвучка voice.wav (паузы сокращены). Английский текст на экране.
const {words}=require('./lib');
const fs=require('fs');
let shots=[];for(const f of ['s1','s2','s3','s4'])shots=shots.concat(require('./'+f));
{let c=0,alt=0;for(const s of shots){const m=s.camera;if(!s.insert&&m&&m.move==='push'&&!m.zoom&&!m.follow&&!m.focus){c++;if(c%5===0)m.move='pull';else if(c%5===2)m.move=(alt++%2)?'panL':'panR';}}}
module.exports={title:'v6',fps:30,voice:'voice.wav',words,
 cta:{name:'IYA2D',at:[130,-18]},
 music:[[60,90,'comedy'],[200,240,'comedy'],[330,370,'upbeat'],[520,560,'tense'],[600,650,'tense'],[660,700,'romantic']],
 shots};
