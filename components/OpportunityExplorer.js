'use client';
import { useMemo,useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import OpportunityCard from './OpportunityCard';
import { opportunities,careers,types } from '../lib/data';

export default function OpportunityExplorer({compact=false}){
 const [query,setQuery]=useState(''); const [career,setCareer]=useState('All careers'); const [type,setType]=useState('All types');
 const filtered=useMemo(()=>opportunities.filter(o=>{
   const q=query.toLowerCase();
   return (!q||`${o.title} ${o.organisation} ${o.description} ${o.career} ${o.type}`.toLowerCase().includes(q))&&(career==='All careers'||o.career===career)&&(type==='All types'||o.type===type);
 }),[query,career,type]);
 const shown=compact?filtered.slice(0,6):filtered;
 return <div className="explorer">
   <div className="filterBar"><div className="searchInput"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search roles, careers, organisations or skills"/></div><select value={career} onChange={e=>setCareer(e.target.value)}>{careers.map(x=><option key={x}>{x}</option>)}</select><select value={type} onChange={e=>setType(e.target.value)}>{types.map(x=><option key={x}>{x}</option>)}</select><button className="filterIcon" aria-label="More filters"><SlidersHorizontal size={19}/></button></div>
   <div className="resultLine"><b>{shown.length} opportunities</b><span>Curated for people aged 16+</span></div>
   <div className="oppGrid">{shown.map(o=><OpportunityCard key={o.id} opportunity={o}/>)}</div>
   {shown.length===0&&<div className="emptyState"><h3>No matches yet</h3><p>Try changing your search or filters.</p></div>}
 </div>
}
