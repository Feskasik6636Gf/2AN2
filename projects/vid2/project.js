// «What if the moon disappeared» — смотритель маяка в мире без Луны. Озвучка: voice.wav (паузы сокращены).
const {words}=require('./lib');
const fs=require('fs');
let shots=[];for(const f of ['s1','s2','s3'])if(fs.existsSync(__dirname+'/'+f+'.js'))shots=shots.concat(require('./'+f));
// разнообразие камеры: часть «чистых» наездов заменяем на отъезд / панораму (регламент C3)
{let c=0,alt=0;for(const s of shots){const m=s.camera;if(!s.insert&&m&&m.move==='push'&&!m.zoom&&!m.follow&&!m.focus){c++;if(c%5===0)m.move='pull';else if(c%5===2)m.move=(alt++%2)?'panL':'panR';}}}
module.exports={title:'vid2',fps:30,voice:'voice.wav',words,
 cta:{name:'IYA2D',at:[130,-18]},
 music:[[51,90,'mystery'],[370,455,'tense'],[558,596,'sad'],[600,650,'romantic']],
 shots};
