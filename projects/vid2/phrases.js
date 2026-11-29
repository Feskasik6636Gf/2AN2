// Разбиение озвучки на смысловые фразы (регламент B1)
module.exports=function(words){
 const end=x=>/[.?!]$/.test(x);
 let ph=[],cur=[];
 words.forEach((x,i)=>{
  if(cur.length){const p=words[i-1],gap=x.start-p.end;
   if(gap>=.25||(end(p.word)&&gap>=.08)){ph.push(cur);cur=[];}}
  cur.push(i);});
 ph.push(cur);
 const T=p=>words[p[p.length-1]].end-words[p[0]].start;
 // склеить короткие (<1.4с)
 let m=[];
 for(const p of ph){
  const last=m[m.length-1];
  if(last&&(T(last)<1.4||T(p)<1.0)&&T(last)+T(p)<4.6&&!(/[.?!]$/.test(words[last[last.length-1]].word)&&T(last)>=1.4&&T(p)>=1.0))m[m.length-1]=last.concat(p);
  else m.push(p);}
 // дробим длинные >5.2с
 const out=[];
 for(const p of m){
  const lim=words[p[0]].start<30?3.4:4.5;if(T(p)<=lim){out.push(p);continue;}
  let q=p;
  while(T(q)>(words[q[0]].start<30?3.4:4.5)){
   let best=-1,bg=0;
   for(let k=2;k<q.length-2;k++){const a=words[q[k-1]],b=words[q[k]];
    const t=b.start-words[q[0]].start;if(t<1.3||words[q[q.length-1]].end-b.start<1.2)continue;
    const g=(b.start-a.end)+(/[,.;]$/.test(a.word)?.3:0);if(g>bg){bg=g;best=k;}}
   if(best<0)break;out.push(q.slice(0,best));q=q.slice(best);}
  out.push(q);}
 return out.map((p,id)=>({id,w:p[0],t0:words[p[0]].start,t1:words[p[p.length-1]].end,text:p.map(i=>words[i].word).join(' ')}));
};
