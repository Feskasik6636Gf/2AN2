// Разбиение озвучки на смысловые фразы (регламент B1).
// Whisper растягивает слова на паузы, поэтому границы берём из pauses.json (реальные паузы в аудио) + пунктуация.
const PZ=require('./pauses.json');
module.exports=function(words){
 const end=x=>/[.?!]$/.test(x);
 const pz=i=>{const s=words[i].start;let g=0;for(const [a,b] of PZ){if(Math.abs(b-s)<=.12&&b-a>=.2)g=Math.max(g,b-a);}return g;};
 let ph=[],cur=[];
 words.forEach((x,i)=>{
  if(cur.length){const p=words[i-1];
   if(pz(i)>=.2||end(p.word)){ph.push(cur);cur=[];}}
  cur.push(i);});
 ph.push(cur);
 const T=p=>words[p[p.length-1]].end-words[p[0]].start;
 let m=[];
 for(const p of ph){
  const last=m[m.length-1];
  if(last&&(T(last)<1.4||T(p)<1.0)&&T(last)+T(p)<4.6&&!(/[.?!]$/.test(words[last[last.length-1]].word)&&T(last)>=1.4&&T(p)>=1.0))m[m.length-1]=last.concat(p);
  else m.push(p);}
 const lim=q=>words[q[0]].start<30?3.4:4.6;
 const out=[];
 for(const p of m){
  if(T(p)<=lim(p)){out.push(p);continue;}
  let q=p;
  while(T(q)>lim(q)){
   let best=-1,bs=-1;
   const half=T(q)/2;
   for(let k=2;k<q.length-2;k++){
    const b=words[q[k]];const t=b.start-words[q[0]].start;
    if(t<1.3||words[q[q.length-1]].end-b.start<1.2)continue;
    const a=words[q[k-1]];
    const sc=pz(q[k])*3+(/[,;.?!]$/.test(a.word)?1:0)+(/^(and|but|so|then|because|when|if|that|which|while|where)$/i.test(b.word)?.5:0)-Math.abs(t-half)*.12;
    if(sc>bs){bs=sc;best=k;}}
   if(best<0)break;out.push(q.slice(0,best));q=q.slice(best);}
  out.push(q);}
 return out.map((p,id)=>({id,w:p[0],t0:words[p[0]].start,t1:words[p[p.length-1]].end,text:p.map(i=>words[i].word).join(' ')}));
};
