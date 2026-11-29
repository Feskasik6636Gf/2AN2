// «You've been a serial killer for 11 days» — что происходит после. Озвучка: voice.wav (паузы сокращены).
const {words}=require('./lib');
const fs=require('fs');
let shots=[];for(const f of ['s1','s2','s3','s4','s5'])if(fs.existsSync(__dirname+'/'+f+'.js'))shots=shots.concat(require('./'+f));
// разнообразие камеры: часть «чистых» наездов заменяем на отъезд / панораму (регламент C3)
{let c=0,alt=0;for(const s of shots){const m=s.camera;if(!s.insert&&m&&m.move==='push'&&!m.zoom&&!m.follow&&!m.focus){c++;if(c%5===0)m.move='pull';else if(c%5===2)m.move=(alt++%2)?'panL':'panR';}}}
module.exports={title:'vid3',fps:30,voice:'voice.wav',words,
 cta:{name:'IYA2D',at:[130,-18]},
 music:[[36,56,'tense'],[121,150,'sad'],[225,255,'mystery'],[402,430,'tense'],[484,518,'tense'],[552,572,'tense'],[606,672,'sad'],[686,727,'sad']],
 shots};
