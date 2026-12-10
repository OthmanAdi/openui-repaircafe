export const jobs=[
 {id:'01',name:'Canvas tote',tool:'Hand kit',kind:'general',minutes:15,owner:'Bea'},
 {id:'02',name:'Pocket synth',tool:'Solder + extraction',kind:'solder',minutes:25,owner:'Sol'},
 {id:'03',name:'Folding stool',tool:'Hand kit',kind:'general',minutes:20,owner:'Jo'},
 {id:'04',name:'Pocket radio',tool:'Solder + extraction',kind:'solder',minutes:20,owner:'Kai'},
 {id:'05',name:'Clock case',tool:'Hand kit',kind:'general',minutes:10,owner:'Lou'},
];
export const stations=[
 {id:'hall',name:'Hall table',staff:'Mina',tool:'Hand kit A',kind:'general',place:'Hall'},
 {id:'extract',name:'Extraction bench',staff:'Arun',tool:'Iron + extractor A',kind:'solder',place:'Hall'},
 {id:'yard1',name:'Yard east',staff:'Lio',tool:'Hand kit B',kind:'general',place:'Yard'},
 {id:'yard2',name:'Yard west',staff:'Uma',tool:'Hand kit C',kind:'general',place:'Yard'},
 {id:'relief',name:'Relief bench',staff:'Tess',tool:'Iron + extractor B',kind:'solder',place:'Hall'},
];
export const clock=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
export const available=(s,env)=>(s.id!=='relief'||env.relief)&&(s.place!=='Yard'||!env.rain);
export function schedule(env,pins={}) {
 const end=Object.fromEntries(stations.map(s=>[s.id,600]));
 return jobs.map(job=>{
   const eligible=stations.filter(s=>s.kind===job.kind&&available(s,env));
   const station=eligible.find(s=>s.id===pins[job.id]) || [...eligible].sort((a,b)=>end[a.id]-end[b.id])[0];
   const start=end[station.id];end[station.id]+=job.minutes;
   return {...job,station,start,end:end[station.id]};
 });
}