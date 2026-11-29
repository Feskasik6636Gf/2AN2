// Detailed locations, batch 8: lighthouse world (gallery by night/dark/storm/dawn/satellite, lamp room, causeway, reef, hill, night forest).
// Standard: references/detail.md — gradient, texture, mid details, small objects, light & shadow, atmosphere.
const S=require('./stage.js');const Dt=require('./detail.js');const D2=require('./detail2.js');const D3=require('./detail3.js');
const {PL}=D2;const {f,poly,glow,shade,blurG}=S;const {R,rnd}=Dt;const W=1920,H=1080;const L8={};
const cam=(PH=470,vx=960)=>S.Cam({vx,PH});
let nid=0;const id=p=>p+'L8'+(nid++);

// ---- moonlit / dark sea (screen-space band below the horizon) ----
function seaBand(C,{moon=null,storm=false,dawn=false,y1=840,near='#08162e',far='#1c3a66'}={}){
 const g=id('sb');let s=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${far}"/><stop offset="1" stop-color="${near}"/></linearGradient></defs><rect x="0" y="${f(C.Hz)}" width="${W}" height="${f(H-C.Hz)}" fill="url(#${g})"/>`;
 // swell lines (perspective: thin far, thick near)
 const n=storm?420:300;
 for(let i=0;i<n;i++){const t=Math.pow(rnd(),1.5),y=C.Hz+4+t*(y1-C.Hz),x=R(-40,W),w=(14+t*110)*(storm?1.5:1)*R(.6,1.3),sw=1+t*(storm?5:3.2);
  const col=rnd()<(storm?.4:.22)?(dawn?'#dfe6ee':'#9fb8d8'):shade(near,.18);
  s+=`<path d="M${f(x)},${f(y)} q${f(w/2)},${f(-(2+t*(storm?16:8)))} ${f(w)},0 q${f(w/2)},${f(2+t*(storm?16:8))} ${f(w)},0" stroke="${col}" stroke-width="${f(sw)}" fill="none" opacity="${f(R(.25,.75))}" stroke-linecap="round"/>`;}
 if(moon){ // moon road: glitter widening toward the viewer
  s+=`<rect x="${f(moon[0]-60)}" y="${f(C.Hz)}" width="120" height="${f(y1-C.Hz)}" fill="#cfe0ff" opacity=".06"/>`;
  for(let i=0;i<150;i++){const t=Math.pow(rnd(),1.3),y=C.Hz+3+t*(y1-C.Hz),spread=18+t*190,x=moon[0]+R(-1,1)*spread*Math.sqrt(rnd()),w=R(8,34)*(.5+t),h=1.2+t*3;
   s+=`<rect x="${f(x-w/2)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(h/2)}" fill="${rnd()<.3?'#ffffff':'#d8e6ff'}" opacity="${f(R(.35,.95)*(1-t*.25))}"/>`;}
  s+=glow(moon[0],C.Hz+30,300,'#bcd0ff',.18);}
 s+=Dt.noise(`M0,${f(C.Hz)} L${W},${f(C.Hz)} L${W},${H} L0,${H}Z`,{freq:.03,oct:3,op:.1});
 return s;}
function distantIsland(C,x,w,h,col='#0a1020'){let s=`<path d="M${x-w},${f(C.Hz+6)} C${x-w*.6},${f(C.Hz-h*.5)} ${x-w*.2},${f(C.Hz-h)} ${x+w*.1},${f(C.Hz-h*.8)} C${x+w*.4},${f(C.Hz-h*.9)} ${x+w*.8},${f(C.Hz-h*.3)} ${x+w},${f(C.Hz+6)}Z" fill="${col}" stroke="#05080f" stroke-width="1.5"/>`;
 for(let i=0;i<5;i++)s+=`<rect x="${f(x-w*.4+i*w*.18)}" y="${f(C.Hz-h*.2-R(0,h*.3))}" width="4" height="3" fill="#ffd890" opacity=".85"/>`;return s;}
function boatLights(C,x,y,sc=1){return `<g transform="translate(${f(x)},${f(y)}) scale(${sc})"><ellipse cx="0" cy="3" rx="30" ry="4" fill="#05101e" opacity=".5"/><path d="M-26,0 L26,0 L19,-10 L-20,-10Z" fill="#1a2438" stroke="#05080f" stroke-width="1.6"/><rect x="-5" y="-22" width="12" height="12" fill="#2a3448" stroke="#05080f" stroke-width="1.2"/><path d="M0,-22 L0,-40" stroke="#05080f" stroke-width="1.6"/>${glow(0,-8,40,'#fff0b0',.5)}<circle cx="-24" cy="-6" r="3.2" fill="#fff6c0"/><circle cx="6" cy="-17" r="2.6" fill="#ffe890"/></g>`;}

// ---- gallery of the lighthouse ----
function gallery(o={}){
 Dt.srand(o.seed??801);const C=cam(470);const moon=o.moon===false?null:[1260,190];
 const top=o.storm?'#04060c':o.dawn?'#4a5668':'#070a20',bot=o.storm?'#18202c':o.dawn?'#a8b2bc':'#2a2a58';
 let bg=D2.nightSky(C,{top,bottom:bot,stars:o.dawn?10:o.storm?0:(o.moon===false?460:150),moon:o.dawn||o.storm?null:moon,clouds:!!(o.storm||o.dawn)});
 if(o.sat)bg+=glow(1260,190,120,'#e8f0ff',.5)+`<circle cx="1260" cy="190" r="7" fill="#f4f8ff"/><path d="M1260,190 l-10,6 M1260,190 l10,-6" stroke="#cfe0ff" stroke-width="1.4"/>`;
 if(o.storm){for(let i=0;i<16;i++){bg+=`<ellipse cx="${f(R(0,W))}" cy="${f(R(0,C.Hz*.9))}" rx="${f(R(160,420))}" ry="${f(R(40,110))}" fill="#0a0f18" opacity="${f(R(.35,.7))}"/>`;}}
 bg+=distantIsland(C,380,300,40)+(o.storm?'':distantIsland(C,1650,220,26));
 bg+=seaBand(C,{moon:(o.sat?[1260,190]:(o.moon===false||o.storm||o.dawn?null:moon)),storm:o.storm,dawn:o.dawn,near:o.dawn?'#4a5a6c':o.storm?'#0a1220':'#07142a',far:o.dawn?'#aab6c4':o.storm?'#22304a':'#1b3764'});
 if(o.boats)for(const [x,y,s] of o.boats)bg+=boatLights(C,x,y,s);
 if(o.sat)bg+=`<path d="M1260,${f(C.Hz)} L1160,${H-240} L1360,${H-240}Z" fill="#dfe9ff" opacity=".05"/>`;
 // tower wall on the left (white + red band), lantern door with glow
 const Zb=6.4,Wx=-3.1;
 bg+=D2.plaster(C,PL.side(Wx),1,Zb,0,6,{col:'#e6e0d4',op:.18});
 bg+=poly(D2.quad(C,PL.side(Wx),1,Zb,1.1,1.9),'#c8302c','#4a1410',1.6);
 for(let z=1.2;z<Zb;z+=.5)bg+=S.line(C.P(Wx,0,z),C.P(Wx,1.1,z),'#b8b0a2',1,.35);
 bg+=poly(D2.quad(C,PL.side(Wx),3.1,4.1,0,2.1),'#2a1c14','#0a0604',2)+poly(D2.quad(C,PL.side(Wx),3.2,4.0,.1,2.0),'#4a3a2a','none',0);
 {const [a,b]=[C.P(Wx,1.2,3.6),C.P(Wx,1.2,3.6)];bg+=`<circle cx="${f(a[0]+16)}" cy="${f(a[1])}" r="5" fill="#c8a050"/>`;}
 bg+=poly(D2.quad(C,PL.side(Wx),4.7,5.5,1.5,2.6),o.lamp===false?'#10182a':'#ffe8a0','#2a1c14',2.2);
 if(o.lamp!==false)bg+=glow(...C.P(Wx,2,5.1),230,'#ffe090',.5);
 // iron grating floor + railing
 bg+=D2.woodFloor(C,-3.1,5.5,1,Zb,{col:'#3a3c48',w:.1});
 {const q=[C.P(-3.1,0,Zb),C.P(5.5,0,Zb),C.P(5.5,0,1),C.P(-3.1,0,1)];bg+=`<path d="M${q.map(p=>f(p[0])+','+f(p[1])).join(' L')}Z" fill="#fff" opacity="0"/>`;}
 bg+=D3.railing(C,Zb,-3,5.4,{h:1.08,col:'#2a2e3c'});
 for(let X=-2.9;X<5.4;X+=.9)bg+=S.box(C,{x0:X-.05,x1:X+.05,y0:0,y1:1.1,z0:Zb-.02,z1:Zb+.1},{front:'#1e2230'},{noAO:1});
 // hot light spill from the door + objects
 bg+=D2.crate(C,-2.3,5.6,{w:.5,h:.4,d:.4,col:'#5a4a38'});
 {const [x,y]=C.P(-2.5,0,2.6),k=C.k(2.6)*C.U;bg+=`<rect x="${f(x-.2*k)}" y="${f(y-.7*k)}" width="${f(.4*k)}" height="${f(.7*k)}" rx="3" fill="#6a4a30" stroke="#1a0e08" stroke-width="2"/>`+`<rect x="${f(x-.12*k)}" y="${f(y-.55*k)}" width="${f(.24*k)}" height="${f(.1*k)}" fill="#c8a050"/>`;} // barrel
 // sea mist and spray
 bg+=`<rect x="0" y="${f(C.Hz-4)}" width="${W}" height="60" fill="#8aa0c8" opacity="${o.storm?.18:.07}"/>`;
 const gr=o.storm?['#aab4d0',.62,'#05080f']:o.dawn?['#e8ecf2',.4,'#6a7888']:['#9ab0ff',.55,'#0a0c30'];
 return {C,bg,fg:'',spots:[[-.6,4.5],[.8,4.7]],rim:o.storm?'#9ab0e0':'#a8c0ff',cast:[o.moon===false?0:1,.1],grade:gr,amb:o.storm?'ambRain':'ambNight'};}
L8.lhNight=()=>gallery({});
L8.lhDark=()=>gallery({moon:false});
L8.lhStorm=()=>gallery({moon:false,storm:true,boats:[[420,645,1.3],[820,612,1.0],[1100,690,1.5],[1480,622,1.1],[1700,700,1.6],[620,730,1.7]]});
L8.lhDawn=()=>gallery({moon:false,dawn:true,lamp:false});
L8.lhSat=()=>gallery({moon:false,sat:true});
L8.lhDarkShips=()=>gallery({moon:false,boats:[[300,610,1.0],[700,600,.8],[1000,614,1.2],[1380,606,.9],[1620,612,1.1],[1820,602,.8]]});

// ---- lamp room (the great lamp, log desk, mirrors) ----
L8.lampRoom=()=>{Dt.srand(821);const C=cam(470);const RW=3.3,Zb=8,Hc=3.6;
 let bg=D2.room(C,{RW,Zb,Hc,wall:(C,M,a,b,c,d)=>D2.plaster(C,M,a,b,c,d,{col:'#2c3040'}),side:(C,M,a,b,c,d)=>D2.plaster(C,M,a,b,c,d,{col:'#272b3a'}),
  floor:(C,a,b,c,d)=>D2.woodFloor(C,a,b,c,d,{col:'#6a4a2a',w:.2}),ceil:'#1c2030',base:'#14161e'});
 // ring of tall night windows with brass mullions
 for(let x=-2.9;x<=2.9;x+=1.45){bg+=D2.windowBack(C,Zb-.02,x,1.8,{w:1.25,h:1.9,sky:['#070a20','#26305a'],frame:'#b08a3a'});}
 // the great lens: brass base + stacked glass rings, amber glow
 {const [x,y]=C.P(0,0,5.9),k=C.k(5.9)*C.U;
  bg+=blurG(6,`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(.9*k)}" ry="${f(.16*k)}" fill="#05060c" opacity=".5"/>`);
  bg+=`<rect x="${f(x-.35*k)}" y="${f(y-.9*k)}" width="${f(.7*k)}" height="${f(.9*k)}" fill="#8a6a2a" stroke="#1a1006" stroke-width="2.4"/><path d="M${f(x-.5*k)},${f(y)} L${f(x-.3*k)},${f(y-.9*k)} L${f(x+.3*k)},${f(y-.9*k)} L${f(x+.5*k)},${f(y)}Z" fill="#a07a30" stroke="#1a1006" stroke-width="2"/>`;
  bg+=glow(x,y-1.7*k,2.1*k,'#ffd070',.55);
  bg+=`<ellipse cx="${f(x)}" cy="${f(y-1.7*k)}" rx="${f(.75*k)}" ry="${f(.85*k)}" fill="#fff2b8" stroke="#6a4a14" stroke-width="3"/>`;
  for(let i=0;i<9;i++){const t=i/8,yy=y-1.7*k+(t-.5)*1.5*k,w=.75*k*Math.sqrt(1-Math.pow((t-.5)*2,2));bg+=`<path d="M${f(x-w)},${f(yy)} Q${f(x)},${f(yy+.07*k)} ${f(x+w)},${f(yy)}" fill="none" stroke="#c89a30" stroke-width="${f(.03*k+1)}" opacity=".9"/>`;}
  bg+=`<ellipse cx="${f(x)}" cy="${f(y-1.7*k)}" rx="${f(.2*k)}" ry="${f(.24*k)}" fill="#fffbe0"/><path d="M${f(x-.75*k)},${f(y-2.4*k)} L${f(x+.75*k)},${f(y-2.4*k)} L${f(x+.5*k)},${f(y-2.75*k)} L${f(x-.5*k)},${f(y-2.75*k)}Z" fill="#8a6a2a" stroke="#1a1006" stroke-width="2"/>`;}
 // log desk (left): book, lamp, cold coffee mug, pencil
 bg+=D2.dinerTable(C,-2.2,4.4,{w:1.2,d:.7,cloth:'#5a3a22',candle:false});
 {const [x,y]=C.P(-2.2,.75,4.75),k=C.k(4.75)*C.U;bg+=`<rect x="${f(x-.3*k)}" y="${f(y-.04*k)}" width="${f(.5*k)}" height="${f(.05*k)}" fill="#2a4a8a" stroke="#0a1230" stroke-width="2"/><rect x="${f(x-.28*k)}" y="${f(y-.07*k)}" width="${f(.46*k)}" height="${f(.04*k)}" fill="#f2ecd8" stroke="#6a5a38" stroke-width="1"/><path d="M${f(x-.2*k)},${f(y-.065*k)} h${f(.3*k)}" stroke="#7a6a4a" stroke-width="1"/>`+`<rect x="${f(x+.28*k)}" y="${f(y-.2*k)}" width="${f(.12*k)}" height="${f(.2*k)}" rx="3" fill="#f2efe8" stroke="#1a1a1a" stroke-width="2"/>`+glow(x-.7*k,y-.5*k,.8*k,'#ffd890',.4);}
 // stair hatch (right) + coiled rope + wall mirror hooks (empty: mirrors come later)
 {const [x,y]=C.P(2.2,0,5.2),k=C.k(5.2)*C.U;bg+=`<path d="M${f(x-.5*k)},${f(y)} L${f(x-.4*k)},${f(y-.25*k)} L${f(x+.4*k)},${f(y-.25*k)} L${f(x+.5*k)},${f(y)}Z" fill="#05060c" stroke="#1a1006" stroke-width="2.4"/>`;for(let i=0;i<4;i++)bg+=`<path d="M${f(x-.45*k+i*.03*k)},${f(y-i*.06*k)} h${f(.9*k-i*.06*k)}" stroke="#4a3a24" stroke-width="2"/>`;}
 for(const x of [-RW,RW]){const sc=C.P(x*.97,1.9,3.6);bg+=glow(sc[0],sc[1],70,'#ffc070',.45);}
 bg+=D2.rug(C,-1.2,1.2,3.4,5.4,{col:'#3a2a3a',col2:'#c8a050'});
 return {C,bg,fg:'',spots:[[-.6,4.2],[.8,4.4]],rim:'#ffd890',cast:[0,.18],grade:['#ffd890',.5,'#1a1020'],amb:'ambRoom'};};

// ---- stone causeway to the mainland (day, tide out / tide in) ----
function causeway(wet){
 Dt.srand(wet?841:842);const C=cam(470);
 let bg=Dt.sky(C,{top:'#8ab8e0',bottom:'#ffe6c0',sun:[1350,230],clouds:7});
 bg+=Dt.hills(C,[['#8aa8b0',.07,70],['#6f9a8a',.11,45]],{trees:false});
 bg+=D3.sea(C,-90,90,1,130,{near:wet?'#2a6a96':'#3a7aa0',far:'#9ccce0',sun:6});
 // wet sand flats when the tide is out
 if(!wet){const q=[[-60,0,2],[60,0,2],[60,0,120],[-60,0,120]];bg+=Dt.groundGrad(C,q,'#a89878','#c8b890')+Dt.noise('M0,'+f(C.Hz)+' L'+W+','+f(C.Hz)+' L'+W+','+H+' L0,'+H+'Z',{freq:.06,oct:3,op:.16});
  for(let i=0;i<30;i++){const [x,y]=C.P(R(-14,14),0,R(2,40)),k=1;bg+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(R(20,70)*C.k(Math.max(2,(1000-y)/60+2)))}" ry="3" fill="#6aa8c8" opacity=".55"/>`;}}
 // causeway slabs running to the mainland
 const slab=(z0,z1)=>poly([C.P(-1.4,.02,z0),C.P(1.4,.02,z0),C.P(1.4,.02,z1),C.P(-1.4,.02,z1)],'#8a8a90','#2a2a30',1.6);
 for(let z=1.5;z<120;z+=z<10?1.2:(z<30?3:8))bg+=slab(z,z+(z<10?1.15:(z<30?2.9:7.8)));
 bg+=D2.tileFloor(C,-1.4,1.4,1.5,60,{col:'#8a8a92',col2:'#7a7a84',t:.9,Y:.02}).slice(0,0);
 for(const sx of [-1.45,1.45])for(let z=2;z<40;z+=4){const [x,y]=C.P(sx,0,z),t=C.P(sx,1.4,z),k=C.k(z)*C.U;bg+=`<rect x="${f(x-.05*k)}" y="${f(t[1])}" width="${f(.1*k)}" height="${f(y-t[1])}" fill="#d8c8a0" stroke="#3a2a18" stroke-width="1.4"/><rect x="${f(x-.05*k)}" y="${f(t[1]+.25*k)}" width="${f(.1*k)}" height="${f(.25*k)}" fill="#c8302c"/>`;}
 if(wet)bg+=`<rect x="0" y="${f(C.Hz)}" width="${W}" height="${f(H-C.Hz)}" fill="#2a6a96" opacity=".6"/>`+D3.sea(C,-90,90,1,130,{near:'#2a6a96',far:'#9ccce0',sun:6}).slice(0,0);
 bg+=D3.gull(C,-4,6,16)+D3.gull(C,3,8,22);
 // mainland harbour town far away, island rock with the lighthouse behind the viewer
 bg+=D3.lighthouse(C,-30,70);
 return {C,bg,fg:'',spots:[[-.6,5],[.8,5.2]],rim:'#ffe0b0',cast:[-1,.2],grade:['#fff0d8',.42],amb:'ambNature'};}
L8.causewayDry=()=>causeway(false);
L8.causewayWet=()=>causeway(true);

// ---- coral reef (day, rays) / spawning night ----
function reef(spawn){
 Dt.srand(spawn?861:862);const C=cam(470);const top=spawn?'#041a3a':'#2a9ad0',bot=spawn?'#082a4a':'#0a4a78';
 const g=id('rf');let bg=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${g})"/>`;
 if(!spawn)for(let i=0;i<9;i++){const x=R(-100,W);bg+=`<path d="M${f(x)},0 L${f(x+R(60,140))},0 L${f(x+R(-300,-100))},${H} L${f(x+R(-420,-250))},${H}Z" fill="#cfeeff" opacity="${f(R(.04,.09))}"/>`;}
 // sand floor with ripples
 const sy=C.Hz+60;bg+=`<path d="M0,${f(sy)} Q480,${f(sy-30)} 960,${f(sy)} T${W},${f(sy-10)} L${W},${H} L0,${H}Z" fill="${spawn?'#3a5a6a':'#d8c898'}" stroke="none"/>`;
 for(let i=0;i<60;i++){const y=sy+8+rnd()*(H-sy),x=R(0,W);bg+=`<path d="M${f(x)},${f(y)} q40,-6 80,0" stroke="${spawn?'#2a4658':'#b8a678'}" stroke-width="${f(1+(y-sy)/60)}" fill="none" opacity=".5"/>`;}
 const cols=spawn?['#ff6aa8','#ff9a4a','#c860d8','#ffd070']:['#ff6a7a','#ffb040','#c860d8','#4ad0c0','#f0e060'];
 const branch=(x,y,len,ang,depth,col)=>{if(depth<=0||len<8)return '';const x2=x+Math.sin(ang)*len,y2=y-Math.cos(ang)*len;return `<path d="M${f(x)},${f(y)} L${f(x2)},${f(y2)}" stroke="${col}" stroke-width="${f(Math.max(3,len*.16))}" stroke-linecap="round"/>`+branch(x2,y2,len*.74,ang-.5,depth-1,col)+branch(x2,y2,len*.74,ang+.45,depth-1,col);};
 const items=[];for(let i=0;i<46;i++)items.push({x:R(-30,W+30),y:sy+R(0,H-sy-20),t:Math.floor(R(0,4)),c:cols[i%cols.length],s:R(.6,1.5)});
 items.sort((a,b)=>a.y-b.y);
 for(const it of items){const sc=it.s*(.5+(it.y-sy)/(H-sy)*.9);
  if(it.t===0)bg+=`<g opacity=".95">`+branch(it.x,it.y,70*sc,0,5,it.c)+`</g>`;
  else if(it.t===1)bg+=`<ellipse cx="${f(it.x)}" cy="${f(it.y-26*sc)}" rx="${f(48*sc)}" ry="${f(34*sc)}" fill="${it.c}" stroke="${shade(it.c,-.35)}" stroke-width="2"/>`+Array.from({length:6},(_,j)=>`<path d="M${f(it.x-40*sc+j*14*sc)},${f(it.y-40*sc)} q${f(8*sc)},${f(20*sc)} 0,${f(30*sc)}" stroke="${shade(it.c,-.3)}" stroke-width="2" fill="none"/>`).join('');
  else if(it.t===2)bg+=`<path d="M${f(it.x)},${f(it.y)} L${f(it.x-44*sc)},${f(it.y-80*sc)} Q${f(it.x)},${f(it.y-104*sc)} ${f(it.x+44*sc)},${f(it.y-80*sc)}Z" fill="${it.c}" stroke="${shade(it.c,-.35)}" stroke-width="2"/>`+Array.from({length:7},(_,j)=>`<path d="M${f(it.x)},${f(it.y)} L${f(it.x-36*sc+j*12*sc)},${f(it.y-88*sc)}" stroke="${shade(it.c,-.25)}" stroke-width="1.6" opacity=".8"/>`).join('');
  else bg+=`<path d="M${f(it.x-36*sc)},${f(it.y)} q${f(36*sc)},${f(-70*sc)} ${f(72*sc)},0Z" fill="${it.c}" stroke="${shade(it.c,-.35)}" stroke-width="2"/>`+Array.from({length:9},(_,j)=>`<circle cx="${f(it.x-26*sc+(j%3)*26*sc)}" cy="${f(it.y-14*sc-Math.floor(j/3)*12*sc)}" r="${f(5*sc)}" fill="${shade(it.c,.35)}" opacity=".8"/>`).join('');}
 // fish shoals / spawn clouds
 if(spawn){for(let i=0;i<420;i++){const x=R(0,W),y=R(80,H-120),r=R(2,6);bg+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${['#ff8ac0','#ffb060','#ffd0e0'][i%3]}" opacity="${f(R(.45,.95))}"/>`;}bg+=glow(960,500,700,'#ff7ab8',.14);}
 else for(let i=0;i<14;i++){const x=R(100,W-100),y=R(150,sy-40),s=R(.6,1.2);bg+=`<g transform="translate(${f(x)},${f(y)}) scale(${f(s)})"><ellipse rx="24" ry="11" fill="${['#ffd040','#4a8aff','#ff7a50'][i%3]}" stroke="#102030" stroke-width="2"/><path d="M-22,0 L-38,-11 L-38,11Z" fill="${['#ffd040','#4a8aff','#ff7a50'][i%3]}" stroke="#102030" stroke-width="2"/><circle cx="12" cy="-3" r="2.4" fill="#102030"/></g>`;}
 for(let i=0;i<40;i++)bg+=`<circle cx="${f(R(0,W))}" cy="${f(R(0,H))}" r="${f(R(2,7))}" fill="none" stroke="#e8f8ff" stroke-width="1.6" opacity="${f(R(.3,.7))}"/>`;
 return {C,bg,fg:'',spots:[[-.6,5],[.8,5.2]],rim:spawn?'#ff9ac8':'#bfe8ff',cast:[0,.1],grade:spawn?['#ff9ac8',.5,'#06143a']:['#bfe8ff',.4,'#0a4a78'],amb:'ambNature'};}
L8.reef=()=>reef(false);
L8.reefSpawn=()=>reef(true);

// ---- hill at night (the old man with binoculars) ----
L8.hillNight=(moon)=>{Dt.srand(881);const C=cam(470);let bg=D2.nightSky(C,{top:'#04061a',bottom:'#1c2450',stars:420,moon:null});
 bg+=Dt.dirt(C,-30,30,1,120,{col:'#1a2030',ruts:false});
 bg+=Dt.hills(C,[['#141c3a',.06,60],['#0e1630',.1,40]],{trees:false});
 // village far below with lit windows + a minaret-like tower, smoke
 for(let i=0;i<26;i++){const x=R(60,W-60),y=C.Hz+R(14,70),w=R(26,60),h=R(18,40);bg+=`<rect x="${f(x)}" y="${f(y-h)}" width="${f(w)}" height="${f(h)}" fill="#0c1228" stroke="#05081a" stroke-width="1.4"/><path d="M${f(x-4)},${f(y-h)} L${f(x+w/2)},${f(y-h-12)} L${f(x+w+4)},${f(y-h)}Z" fill="#080c1e"/>`+(rnd()<.7?`<rect x="${f(x+w*.3)}" y="${f(y-h*.6)}" width="6" height="7" fill="#ffd070"/>`:'');}
  bg+=Dt.fenceX(C,9,-9,9,{h:.9,step:2,col:'#3a3a48'}).slice(0,0);
 for(let i=0;i<14;i++){const [x,y]=C.P(R(-6,6),0,R(2,12)),k=1;bg+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(R(14,40))}" ry="${f(R(5,12))}" fill="#262c40" stroke="#0c1020" stroke-width="1.4"/>`;}
 bg+=Dt.tree(C,-5.5,10,{h:5.5,crown:['#0e1a28','#142434','#1a2e40'],trunk:'#1a1410'});
 return {C,bg,fg:'',spots:[[-.6,5],[.8,5.2]],rim:'#9ab0ff',cast:[0,.1],grade:['#9ab0ff',.55,'#05081c'],amb:'ambNight'};};

// ---- night forest (moon present / moon gone: only glowing eyes) ----
function forestNight(moon){
 Dt.srand(moon?891:892);const C=cam(470);const mp=moon?[1300,150]:null;
 let bg=D2.nightSky(C,{top:moon?'#080c26':'#02030a',bottom:moon?'#2a2a5a':'#0a0e22',stars:moon?140:520,moon:mp});
 bg+=Dt.hills(C,[['#101a34',.05,70],['#0a1224',.09,48]],{trees:true});
 bg+=Dt.dirt(C,-40,40,1,90,{col:moon?'#243028':'#0c1210',ruts:false});
 for(let i=0;i<22;i++){const X=R(-16,16),Z=R(6,34);bg+=Dt.tree(C,X,Z,{h:R(6,10),crown:moon?['#12241e','#1a3228','#24443a']:['#050a0a','#080e0e','#0b1414'],trunk:moon?'#1a1410':'#080606'});}
 if(moon){bg+=`<path d="M1300,${f(C.Hz)} L1120,${H} L1480,${H}Z" fill="#cfe0ff" opacity=".07"/>`;}
 else {for(let i=0;i<22;i++){const x=R(60,W-60),y=R(C.Hz-60,C.Hz+200),s=R(.6,1.6),c=['#ffd040','#6aff8a','#ff7a40'][i%3];bg+=`<g transform="translate(${f(x)},${f(y)}) scale(${f(s)})"><ellipse cx="-9" cy="0" rx="4" ry="5" fill="${c}"/><ellipse cx="9" cy="0" rx="4" ry="5" fill="${c}"/><circle cx="-9" cy="0" r="11" fill="${c}" opacity=".16"/><circle cx="9" cy="0" r="11" fill="${c}" opacity=".16"/></g>`;}}
 for(let i=0;i<40;i++){bg+=`<circle cx="${f(R(0,W))}" cy="${f(R(C.Hz-40,H-100))}" r="${f(R(1.4,2.8))}" fill="#ffffa0" opacity="${f(R(.2,.8))}"/>`;}
 return {C,bg,fg:'',spots:[[-.6,5],[.8,5.2]],rim:moon?'#bcd0ff':'#6a7aa8',cast:[moon?1:0,.1],grade:moon?['#9ab0ff',.55,'#080a2a']:['#6a7aa8',.7,'#02030a'],amb:'ambNight'};}
L8.forestMoon=()=>forestNight(true);
L8.forestDark=()=>forestNight(false);

module.exports={L8};
