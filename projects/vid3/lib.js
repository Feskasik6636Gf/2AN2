// Помощники раскадровки: шот = смысловая фраза (id из phrases.js)
const words=require('./words.json').words;
const P=require('./phrases.js')(words);
const D=require('../../engine/director.js');
const norm=w=>w.word.replace(/[^\w]/g,'').toLowerCase();
const TOTAL=words[words.length-1].end+.6;
const startOf=id=>id===0?0:words[P[id].w].start-2/30;
const durOf=id=>(id<P.length-1?startOf(id+1):TOTAL)-startOf(id);
// индекс слова внутри фразы: pat 'word' или 'word:2' (второе вхождение)
function wIdx(id,pat,last){
 const a=P[id].w,b=id<P.length-1?P[id+1].w:words.length;
 if(pat==null)return last?b-1:a;
 const [p,n]=String(pat).split(':');let k=+(n||1);
 for(let i=a;i<b;i++)if(norm(words[i]).startsWith(p.toLowerCase().replace(/[^\w]/g,''))&&--k===0)return i;
 throw new Error('нет слова '+pat+' в фразе '+id+': '+P[id].text);
}

// ---- кошки (в движке животных нет, строим по detail.md: контур, объём, полоски, глаза, тень, хвост) ----
function catSvg(C,X,Z,o={}){
 const [x,y]=C.P(X,0,Z),u=C.U*C.k(Z),col=o.col||'#d98a3a',dk=o.dk||'#9a5a22',lt=o.lt||'#f2d2a0',fl=o.flip?-1:1,OLc='#3a2a30',f=v=>(+v).toFixed(1);
 const E=(cx,cy,rx,ry,fill,sw=1.6,extra='')=>`<ellipse cx="${f(cx*u)}" cy="${f(cy*u)}" rx="${f(rx*u)}" ry="${f(ry*u)}" fill="${fill}" stroke="${OLc}" stroke-width="${sw}" ${extra}/>`;
 const Pp=(pts,fill)=>`<path d="M${pts.map(p=>f(p[0]*u)+','+f(p[1]*u)).join(' L')}Z" fill="${fill}" stroke="${OLc}" stroke-width="1.6" stroke-linejoin="round"/>`;
 let s=`<ellipse cx="0" cy="${f(.005*u)}" rx="${f((o.curled?.24:.2)*u)}" ry="${f(.04*u)}" fill="#000" opacity=".32"/>`;
 if(o.curled){
  s+=`<path d="M${f(.17*u)},${f(-.06*u)} C${f(.3*u)},${f(-.02*u)} ${f(.2*u)},${f(.0*u)} ${f(-.12*u)},${f(0)}" stroke="${OLc}" stroke-width="${f(.06*u)}" fill="none" stroke-linecap="round"/><path d="M${f(.17*u)},${f(-.06*u)} C${f(.3*u)},${f(-.02*u)} ${f(.2*u)},${f(.0*u)} ${f(-.12*u)},${f(0)}" stroke="${dk}" stroke-width="${f(.045*u)}" fill="none" stroke-linecap="round"/>`;
  s+=E(0,-.085,.17,.095,col);
  for(const k of [-.07,0,.07])s+=`<path d="M${f(k*u)},${f(-.17*u)} q${f(.02*u)},${f(.05*u)} ${f(-.01*u)},${f(.09*u)}" stroke="${dk}" stroke-width="${f(.018*u)}" fill="none" stroke-linecap="round"/>`;
  s+=E(-.14,-.07,.075,.065,col);
  s+=Pp([[-.19,-.115],[-.185,-.17],[-.15,-.125]],col)+Pp([[-.12,-.125],[-.1,-.17],[-.085,-.115]],col);
  s+=`<path d="M${f(-.175*u)},${f(-.075*u)} q${f(.02*u)},${f(.012*u)} ${f(.04*u)},0" stroke="${OLc}" stroke-width="1.4" fill="none"/><path d="M${f(-.12*u)},${f(-.075*u)} q${f(.02*u)},${f(.012*u)} ${f(.04*u)},0" stroke="${OLc}" stroke-width="1.4" fill="none"/>`;
 }else{
  s+=`<path d="M${f(.08*u)},${f(-.05*u)} C${f(.34*u)},${f(-.02*u)} ${f(.34*u)},${f(-.26*u)} ${f(.22*u)},${f(-.32*u)}" stroke="${OLc}" stroke-width="${f(.062*u)}" fill="none" stroke-linecap="round"/><path d="M${f(.08*u)},${f(-.05*u)} C${f(.34*u)},${f(-.02*u)} ${f(.34*u)},${f(-.26*u)} ${f(.22*u)},${f(-.32*u)}" stroke="${col}" stroke-width="${f(.045*u)}" fill="none" stroke-linecap="round"/>`;
  s+=E(0,-.13,.115,.14,col);
  s+=E(-.01,-.12,.06,.1,lt,0,'opacity=".85"');
  for(const k of [-.07,-.01,.05])s+=`<path d="M${f((.1)*u)},${f((-.2+k)*u)} q${f(-.05*u)},${f(.02*u)} ${f(-.09*u)},${f(.0*u)}" stroke="${dk}" stroke-width="${f(.02*u)}" fill="none" stroke-linecap="round"/>`;
  s+=E(-.075,-.025,.045,.03,lt)+E(.05,-.025,.045,.03,lt);
  s+=E(-.02,-.3,.085,.078,col);
  s+=Pp([[-.095,-.34],[-.085,-.43],[-.045,-.365]],col)+Pp([[.045,-.365],[.075,-.43],[.09,-.335]],col)+Pp([[-.08,-.355],[-.078,-.405],[-.055,-.37]],'#e8a0a0');
  s+=E(-.055,-.3,.014,.02,'#7ad06a',1)+E(.015,-.3,.014,.02,'#7ad06a',1)+`<ellipse cx="${f(-.055*u)}" cy="${f(-.3*u)}" rx="${f(.004*u)}" ry="${f(.016*u)}" fill="#111"/><ellipse cx="${f(.015*u)}" cy="${f(-.3*u)}" rx="${f(.004*u)}" ry="${f(.016*u)}" fill="#111"/>`;
  s+=`<path d="M${f(-.03*u)},${f(-.272*u)} l${f(.008*u)},${f(.01*u)} l${f(-.016*u)},0z" fill="#e08a8a"/>`;
 }
 return `<g transform="translate(${f(x)},${f(y)}) scale(${fl},1)">${s}</g>`;}
// сцена с добавленным фоном: withBg('suburbs',C=>svg)
const D2=require('../../engine/detail2.js');
// стулья под сидящими (поза sit рисует только посадку): seats('meetingRoom',[[x,z],...])
function seats(name,pts,col){return withBg(name,Cm=>pts.map(p=>D2.chair(Cm,p[0],p[1]+.05,{col:col||'#3a4a6a'})).join(''));}
function withBg(name,fn,spots){return ()=>{const r=D.LOC[name]();r.bg+=fn(r.C);if(spots)r.spots=spots;return r;};}

const spotsCache={};
const spots=set=>{if(typeof set!=='string')return [[-.6,5],[.7,5.2]];return spotsCache[set]||(spotsCache[set]=D.LOC[set]().spots);};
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
module.exports={catSvg,withBg,seats,words,P,S,A,I,cl,co,md,fl,startOf,durOf,wIdx,TOTAL};
