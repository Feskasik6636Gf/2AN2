// «What if money never existed» — пекарь в мире без денег. Озвучка: voice.wav (паузы сокращены).
const {words}=require('./lib');
const fs=require('fs');
let shots=[];for(const f of ['s1','s2','s3','s4','s5'])if(fs.existsSync(__dirname+'/'+f+'.js'))shots=shots.concat(require('./'+f));
module.exports={title:'vid1',fps:30,voice:'voice.wav',words,
 cta:{name:'IYA2D',at:[130,-18]},
 music:[[345,405,'tense'],[418,454,'epic'],[456,492,'sad'],[533,552,'romantic'],[557,590,'mystery'],[625,680,'epic']],
 shots};
