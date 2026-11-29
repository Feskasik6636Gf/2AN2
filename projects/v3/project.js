// «You've been a serial killer for 11 days…» — озвучка voice.wav (паузы сокращены, 11:52). Английский текст на экране.
const {words}=require('./lib');
const fs=require('fs');
let shots=[];for(const f of ['s1','s2','s3','s4'])shots=shots.concat(require('./'+f));
// разнообразие камеры (регламент C3): часть «чистых» наездов → отъезд / панорама
{let c=0,alt=0;for(const s of shots){const m=s.camera;if(!s.insert&&m&&m.move==='push'&&!m.zoom&&!m.follow&&!m.focus){c++;if(c%5===0)m.move='pull';else if(c%5===2)m.move=(alt++%2)?'panL':'panR';}}}
module.exports={title:'v3',fps:30,voice:'voice.wav',words,
 cta:{name:'IYA2D',at:[130,-18]},
 music:[[111,130,'sad'],[245,264,'sad'],[345,380,'mystery'],[408,445,'tense'],[473,510,'tense'],[593,640,'sad'],[664,706,'sad']],
 shots};
