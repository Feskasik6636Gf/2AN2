// «What if every animal vanished» — озвучка voice.wav (паузы сокращены, длинные драматические оставлены). Английский текст.
global.__NO_ANIMALS=true; // в мире без животных: убираем коров, уток, чаек из сцен
const {words}=require('./lib');
const fs=require('fs');
let shots=[];for(const f of ['s1','s2','s3','s4'])shots=shots.concat(require('./'+f));
{let c=0,alt=0;for(const s of shots){const m=s.camera;if(!s.insert&&m&&m.move==='push'&&!m.zoom&&!m.follow&&!m.focus){c++;if(c%5===0)m.move='pull';else if(c%5===2)m.move=(alt++%2)?'panL':'panR';}}}
module.exports={title:'v5',fps:30,voice:'voice.wav',words,
 cta:{name:'IYA2D',at:[130,-18]},
 music:[[55,80,'sad'],[205,235,'mystery'],[330,365,'tense'],[440,470,'sad'],[560,600,'epic'],[690,730,'sad'],[740,790,'romantic']],
 shots};
