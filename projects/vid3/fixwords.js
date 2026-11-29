// Правка таймингов Whisper по реальным паузам аудио: слово после паузы начинается на её конце.
const fs=require('fs');const d=JSON.parse(fs.readFileSync(__dirname+'/words.raw.json','utf8'));
const PZ=require('./pauses.json');const w=d.words;let fixed=0;
for(const [s,e] of PZ){
 if(e-s<.2)continue;
 let i=w.findIndex(x=>x.end>e+.03);if(i<0)continue;
 if(w[i].start<e-.04){
  if(i>0&&w[i-1].end>s+.02)w[i-1].end=Math.max(w[i-1].start+.05,s);
  w[i].start=+e.toFixed(2);fixed++;
 }
}
// страховка: монотонность
for(let i=1;i<w.length;i++){if(w[i].start<w[i-1].start)w[i].start=w[i-1].start;if(w[i].end<w[i].start+.05)w[i].end=+(w[i].start+.05).toFixed(2);}
fs.writeFileSync(__dirname+'/words.json',JSON.stringify(d,null,1));console.log('fixed',fixed,'of',PZ.length);
