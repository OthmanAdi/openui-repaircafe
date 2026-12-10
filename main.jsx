import DispatchArt from './DispatchArt.jsx';
import React,{createContext,useContext,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Renderer,createLibrary,defineComponent} from '@openuidev/react-lang';
import {z} from 'zod';
import '@fontsource/dm-serif-text/latin-400.css';
import './style.css';
import {available,clock,jobs,schedule,stations} from './rules.js';
import dry from './captures/dry.json';
import rain from './captures/rain.json';

const Sheet=createContext(null);
function Item({id,large=false}){
 const art={
 '01':<><path d="M10 15h24l-2 23H12z"/><path d="M16 16V9c0-7 12-7 12 0v7M15 22l3 13m9-14-2 13"/></>,
 '02':<><rect x="4" y="12" width="36" height="23" rx="3"/><path d="M5 22h34m-29 1v11m6-11v11m6-11v11m6-11v11m6-11v11"/><circle cx="11" cy="17" r="1.5"/><path d="M18 17h12"/></>,
 '03':<><path d="M6 17l23-7 10 5-23 7zM11 20l22 17m3-21L13 39M9 35l8-10m14 7 3 3"/></>,
 '04':<><rect x="5" y="15" width="34" height="22" rx="4"/><path d="M11 14L32 3M10 21h15m-15 5h15m-15 5h15"/><circle cx="32" cy="23" r="3"/><path d="M30 31h4"/></>,
 '05':<><circle cx="22" cy="23" r="13"/><path d="M22 14v10l6 3M12 35l-3 4m21-4 3 4M8 11l6-5m15 0 6 5"/></>
 };
 return <svg className={large?'art large':'art'} viewBox="0 0 44 44" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{art[id]}</svg>
}
function JobSlip({sections,heading}){
 const {job}=useContext(Sheet);
 const fields={assignment:<p><b>Report to</b><span>{job.station.name} · {job.station.staff}</span></p>,equipment:<p><b>Equipment</b><span>{job.station.tool}</span></p>,call:<p className="times"><b>Time slot</b><span>{clock(job.start)}–{clock(job.end)}</span></p>};
 return <article className="slip"><small>{heading} · #{job.id}</small><h3>{job.name}</h3>{sections.map(k=><React.Fragment key={k}>{fields[k]}</React.Fragment>)}</article>
}
const makeProps=()=>z.object({sections:z.array(z.enum(['assignment','call','equipment'])).describe('Printed fields in reading order'),heading:z.string().describe('Human-readable slip label')});
const component=name=>defineComponent({name,description:'Selects and orders dispatch details for each job ticket.',props:makeProps(),component:({props})=><JobSlip {...props}/>});
const library=createLibrary({root:'BenchTickets',components:[component('BenchTickets'),component('ShelterTickets')]});
function App(){
 const [env,setEnv]=useState({rain:false,relief:false}),[pins,setPins]=useState({}),[selected,select]=useState('04'),[show,setShow]=useState(false),[notice,say]=useState('');
 const queue=schedule(env,pins), chosen=queue.find(j=>j.id===selected);
 function toggle(key){setEnv({...env,[key]:!env[key]});setShow(false);say('')}
 function assign(id,station){
   const job=jobs.find(j=>j.id===id);if(!job)return;
   if(!available(station,env)||station.kind!==job.kind){say('Choose an open '+(job.kind==='solder'?'extraction bench.':'hand-kit table.'));return}
   setPins({...pins,[id]:station.id});select(id);setShow(false);say(job.name+' assigned to '+station.name+'.');
 }
 const printTickets=()=>{setShow(true);requestAnimationFrame(()=>document.querySelector('#tickets')?.scrollIntoView({block:'start'}))};
 return <main><header><span className="mark" aria-hidden="true">✳</span><strong>Common Room</strong><small>Neighbourhood repair café</small></header>
 <section className="mast"><div><p className="eyebrow">Saturday session / Doors 10:00</p><h1>Bench Board<span>.</span></h1><p className="lede">Five jobs are on the pegboard. Give each one a volunteer, a tool and a time to come back.</p></div><DispatchArt job={chosen}/></section>
 <div className="toolbar"><div className="switches"><button aria-pressed={env.rain} onClick={()=>toggle('rain')}><i/>Rain closes the yard</button><button aria-pressed={env.relief} onClick={()=>toggle('relief')}><i/>Open relief station</button></div><button className="issue" onClick={printTickets}>Issue 5 job tickets ↗</button></div>
 <div className="board"><section className="intake"><h2>Job rail <small>5 TAGS</small></h2>{queue.map(j=><button key={j.id} className={'job '+(j.id===selected?'current':'')} draggable onDragStart={e=>{e.dataTransfer.setData('text/plain',j.id);select(j.id)}} aria-pressed={j.id===selected} onClick={()=>{select(j.id);say('')}}><Item id={j.id}/><span><b>{j.name}</b><small>#{j.id} · {j.minutes} MIN · {j.kind==='solder'?'SOLDER':'HAND KIT'}</small></span><i>{j.id===selected?'→':'⋮'}</i></button>)}</section>
 <section className="floor"><h2>Workshop floor <small>{stations.filter(s=>available(s,env)).length} OPEN</small></h2><p className="direction">Select a job, then click or drop it on a matching station.</p><div className="stations">{stations.map(s=>{const open=available(s,env),fits=s.kind===chosen.kind&&open,items=queue.filter(j=>j.station.id===s.id);return <button key={s.id} className={'station '+(!open?'closed ':'')+(s.kind==='solder'?'vent ':'')+(fits?'fits':'')} aria-label={'Assign '+chosen.name+' to '+s.name} aria-disabled={!fits} onClick={()=>assign(selected,s)} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();assign(e.dataTransfer.getData('text/plain'),s)}}><span className="station-head"><i/>{s.place.toUpperCase()}<span>{open?'OPEN':s.id==='relief'?'STANDBY':'RAIN CLOSED'}</span></span><strong>{s.name}</strong><span className="staff">{s.staff} · {s.tool}</span><span className="marks">{items.length?items.map(j=><span key={j.id}>#{j.id} {clock(j.start)}</span>):<em>{open?'Available':s.id==='relief'?'Volunteer on call':'Tables covered'}</em>}</span></button>})}</div></section></div>
 <p className="notice" role="status">{notice||('#'+chosen.id+' '+chosen.name+' · '+chosen.station.name+' · '+clock(chosen.start)+'–'+clock(chosen.end))}</p>
 <section id="tickets" className={show?'issued':'preview'}><div className="ticket-heading"><h2>{show?'Issued job tickets':'Selected job ticket'}</h2>{show&&<button className="issue" onClick={()=>window.print()}>Print tickets</button>}</div><div className="slips">{(show?queue:[chosen]).map(job=><Sheet.Provider key={job.id} value={{job}}><Renderer library={library} response={(env.rain?rain:dry).response} isStreaming={false}/></Sheet.Provider>)}</div></section>
 <footer>Fictional volunteer roster and appointments. <span>Recorded local model layouts · OpenUI Forge</span></footer></main>
}
createRoot(document.getElementById('root')).render(<App/>);
