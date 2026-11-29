// «What if every woman vanished» — озвучка voice.wav (паузы сокращены, 11:37). Английский текст на экране.
global.__CROWD_MALE=true; // после исчезновения в массовке только мужчины
const {words}=require('./lib');
const fs=require('fs');
let shots=[];for(const f of ['s1','s2','s3','s4'])shots=shots.concat(require('./'+f));
{let c=0,alt=0;for(const s of shots){const m=s.camera;if(!s.insert&&m&&m.move==='push'&&!m.zoom&&!m.follow&&!m.focus){c++;if(c%5===0)m.move='pull';else if(c%5===2)m.move=(alt++%2)?'panL':'panR';}}}
module.exports={title:'v4',fps:30,voice:'voice.wav',words,
 cta:{name:'IYA2D',at:[130,-18]},
 music:[[75,100,'sad'],[185,215,'sad'],[330,360,'mystery'],[430,470,'tense'],[500,540,'tense'],[560,600,'epic'],[640,690,'romantic']],
 shots};
