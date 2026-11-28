const hero={age:36,fig:'chubby',shape:'round',hair:'quiff',hairCol:'#5a3a20',outfit:'apron',top:'#f0e4cc',pants:'#6b4a2f',shoe:'#3a2418',acc:'stubble'};
const tomas={age:56,fig:'chubby',shape:'square',hair:'balding',hairCol:'#555',outfit:'apron',top:'#8a5a3a',pants:'#3a3a44',acc:'mustache+glasses'};
const ada={age:9,fig:'girl',hair:'pony',hairCol:'#7a4a22',outfit:'dress',top:'#e86aa0'};
const ruvik={age:45,fig:'slim',shape:'chin',hair:'fedora',outfit:'coat',top:'#2a2a38',pants:'#1c1c26',acc:'goatee'};
module.exports={title:'t1',fps:30,voice:null,shots:[
 {set:'garage',dur:3,camera:{move:'push'},actors:[{id:'h',char:hero,at:[-.9,4.6],gestures:[[0,'loaves']]},{id:'t',char:tomas,at:[.9,4.8],gestures:[[0,'crossed']],moods:[[0,'angry']]}],texts:[[.2,2.8,'tag','TOMAS',{actor:'t'}]]},
 {set:'kitchen',dur:3,camera:{move:'push'},actors:[{id:'h',char:hero,at:[-.4,4.6],gestures:[[0,'box']]},{id:'a',char:ada,at:[1.1,4.8],gestures:[[0,'stick']]}]},
 {set:'carnival',dur:3,camera:{move:'pull'},crowd:{x:[-5,5],z:[8,13],n:24},actors:[{id:'h',char:hero,at:[0,5.4],gestures:[[0,'match']],moods:[[0,'evil']]},{id:'r',char:ruvik,at:[-2,6.5]}],fx:[[.5,'fire',{target:'h'}]]},
 {set:'cafeInside',dur:3,camera:{move:'push',zoom:[1.8,2.1],follow:'h',bgBlur:3},actors:[{id:'h',char:hero,at:[-.5,4.6],gestures:[[0,'coin']],moods:[[0,'worry']]}]},
 {set:'bedroom',dur:3,camera:{move:'push'},actors:[{id:'h',char:hero,at:[-.4,4.7],gestures:[[0,'shoe']],moods:[[0,'sad']]}],texts:[[.2,2.8,'neon','YOU',{actor:'h'}]]},
 {set:'streetDay',dur:3,camera:{move:'panR'},actors:[{id:'h',char:hero,at:[-1.5,5.5],gestures:[[0,'loaf']],moves:[{t0:0,t1:3,to:[1,5.6]}]}]},
]};
