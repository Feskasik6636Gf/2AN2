// Помощники раскадровки: шот = смысловая фраза (id из phrases.js)
const words=require('./words.json').words;
const P=require('./segs.json');
const D=require('../../engine/director.js');
const norm=w=>w.word.replace(/[^\w]/g,'').toLowerCase();
const TOTAL=words[words.length-1].end+.6;
const startOf=id=>id===0?0:words[P[id].w].start-2/30;
const durOf=id=>(id<P.length-1?startOf(id+1):TOTAL)-startOf(id);
// индекс слова внутри фразы: pat 'word' или 'word:2' (второе вхождение)
function wIdx(id,pat,last){
 const a=P[id].w,b=id<P.length-1?P[id+1].w:words.length;
 if(pat==null)return last?b-1:a;
 if(typeof pat==='number')return pat>=0?Math.min(a+pat,b-1):Math.max(b+pat,a);
 const [p,n]=String(pat).split(':');let k=+(n||1);
 for(let i=a;i<b;i++)if(norm(words[i]).startsWith(p.toLowerCase().replace(/[^\w]/g,''))&&--k===0)return i;
 throw new Error('нет слова '+pat+' в фразе '+id+': '+P[id].text);
}
const spotsCache={};
const spots=set=>{if(set==='suburbs'||set==='nightSuburb')return [[-.8,6],[.8,6.2]];if(typeof set!=='string')return [[-.6,5],[.7,5.2]];return spotsCache[set]||(spotsCache[set]=D.LOC[set]().spots);};
// актёр: slot 0/1 (позиции локации) или [x,z]
function A(id,char,slot,o={}){return Array.isArray(slot)?{id,char,at:[slot[0],slot[1]],...o}:{id,char,slot,...o};}
const cams={push:{move:'push'},pull:{move:'pull'},panL:{move:'panL'},panR:{move:'panR'},punch:{move:'punch'},hold:{move:'hold'},track:{move:'track'}};
const cl=(id,z0=1.7,z1=2.0)=>({move:'push',zoom:[z0,z1],follow:id,bgBlur:3});          // крупный
const co=(id,z0=2.2,z1=1.7)=>({move:'pull',zoom:[z0,z1],follow:id,bgBlur:3});          // отъезд с крупного
const md=(id,z0=1.25,z1=1.45)=>({move:'push',zoom:[z0,z1],follow:id});                // средний
const fl=(id,move='track')=>({move,follow:id,zoom:[1.18,1.3]});                       // следование
function S(id,set,cam,actors,x={}){
 const dur=durOf(id),st=startOf(id);
 const sh={set,camera:typeof cam==='string'?{...cams[cam]}:cam,actors:(actors||[]).map(a=>{if(a.slot===undefined)return {...a};const sp=spots(set)[a.slot]||spots(set)[0];const {slot,dx,dz,...r}=a;return {...r,at:[sp[0]+(dx||0),sp[1]+(dz||0)]};})};
 if(id>0)sh.w=P[id].w;
 const texts=[...(x.texts||[])];const byId=a=>sh.actors.find(q=>q.id===a);
 const place=(kind,list)=>{for(const [fp,tp,text,actor,opt] of list||[]){
   const a=wIdx(id,fp),b=wIdx(id,tp,true);let t0=Math.max(0,words[a].start-st-.05),t1=Math.min(dur-.05,words[b].end-st+.15);
   texts.push([+t0.toFixed(2),+t1.toFixed(2),kind,text,{actor,...(opt||{})}]);
   if(kind==='bubble'&&byId(actor)){const ac=byId(actor);(ac.talk=ac.talk||[]).push([+t0.toFixed(2),+(words[b].end-st).toFixed(2)]);}}};
 place('bubble',x.says);place('thought',x.thinks);
 for(const [t0,t1,text,opt] of x.tags||[])texts.push([t0,Math.min(t1,dur-.05),'tag',text,opt||{}]);
 for(const [t0,t1,text,opt] of x.titles||[])texts.push([t0,Math.min(t1,dur-.05),'title',text,opt||{}]);
 if(x.neon){const n=typeof x.neon==='string'?x.neon:'YOU';texts.push([.15,dur-.05,'neon',n,{actor:x.neonActor||'h',color:x.neonColor||'#ffd24a'}]);}
 const o={...x};delete o.says;delete o.thinks;delete o.tags;delete o.titles;delete o.neon;delete o.neonActor;delete o.neonColor;delete o.texts;
 if(sh.camera===undefined)delete sh.camera;
 return {...sh,...o,texts};
}
// вставка (без локации)
const I=(id,insert,x={})=>({...S(id,undefined,x.cam||'push',[],x),set:undefined,insert});
module.exports={words,P,S,A,I,cl,co,md,fl,startOf,durOf,wIdx,TOTAL};
