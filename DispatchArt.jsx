import React from 'react';
import {clock} from './rules.js';

function ObjectPrint({id}){
 const ink='var(--poster-ink)', cream='var(--cream)', orange='var(--orange)';
 const radio=<><path d="m60 58 65-42" fill="none" strokeWidth="5"/><path d="m62 51 9-17 47-5 10 14" fill="none" strokeWidth="6"/><path d="m27 62 111-15 17 10-1 75-111 16-17-12z" fill={orange}/><path d="m27 62 112-15 1 77-113 15z" fill={cream}/><path d="m139 47 16 10-1 75-14-8z" fill={ink}/><ellipse cx="62" cy="100" rx="24" ry="26" fill="url(#speaker)"/><path d="m98 75 29-4v9l-29 4z" fill={orange}/><circle cx="109" cy="99" r="9" fill={orange}/><path d="m99 118 26-4"/></>;
 const tote=<><path d="m40 57 86-7 12 86-99 6z" fill={orange}/><path d="m62 62-2-26c0-25 43-25 42 0l1 20" fill="none" strokeWidth="7"/><path d="m51 69 5 57 66-6-5-58" fill="none" strokeDasharray="4 4"/><path d="m77 85 23-5 4 22-24 4z" fill={cream}/></>;
 const synth=<><path d="m24 64 109-17 19 18-3 62-112 15-15-16z" fill={orange}/><path d="m25 65 108-17-1 62-109 16z" fill={cream}/>{Array.from({length:10},(_,i)=><path key={i} d={`m${32+i*10} ${90-i*1.6}v32`} />)}<path d="m29 87 98-16" /><circle cx="43" cy="72" r="4" fill={orange}/><path d="m58 69 34-5" /></>;
 const stool=<><path d="m29 72 76-32 40 14-74 35z" fill={orange}/><path d="m44 75 79 60m8-74-77 78" fill="none" strokeWidth="11"/><path d="m40 77 17 51m66-66-9 58" fill="none" strokeWidth="7"/></>;
 const timepiece=<><path d="m48 134 8-17m58 2 9 14M39 54l15-14m48-5 21 9" strokeWidth="8"/><circle cx="83" cy="85" r="43" fill={orange}/><circle cx="83" cy="85" r="34" fill={cream}/><path d="M83 58v27l18 11" fill="none" strokeWidth="5"/></>;
 return <svg viewBox="0 0 174 158" aria-hidden="true"><defs><pattern id="speaker" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill={cream}/><circle cx="2" cy="2" r="1.6" fill={ink}/></pattern></defs><g stroke={ink} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">{{'01':tote,'02':synth,'03':stool,'04':radio,'05':timepiece}[id]}</g></svg>
}
export default function DispatchArt({job}){
 return <aside className="dispatch-art" aria-label="Selected repair dispatch"><div className="object-print" key={job.id}><ObjectPrint id={job.id}/></div><div className="dispatch-copy"><small>Job #{job.id} / {job.owner}</small><strong>{job.name}</strong><time>{clock(job.start)}–{clock(job.end)}</time><span>{job.station.staff} at {job.station.name}</span></div></aside>
}
