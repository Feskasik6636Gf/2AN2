const hero={age:22,fig:'slim',shape:'oval',hair:'beanie',hairCol:'#3a2a1a',outfit:'raincoat',top:'#f0c030',pants:'#2a3a5a',shoe:'#222'};
const sets=['hillNight','lhDarkShips','lhStorm'];
module.exports={title:'t2',fps:30,voice:null,shots:sets.map(s=>({set:s,dur:2,camera:{move:'hold'},actors:[{id:'h',char:hero,at:[-.4,4.8],gestures:[[0,'coffee']]}],texts:[[0,2,'tag',s,{actor:'h'}]]}))};
