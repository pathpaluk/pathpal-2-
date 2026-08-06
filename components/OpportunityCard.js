'use client';
import { Bookmark, MapPin, Clock3, ArrowUpRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function OpportunityCard({opportunity}){
 const [saved,setSaved]=useState(false);
 useEffect(()=>{const ids=JSON.parse(localStorage.getItem('pathpal_saved')||'[]'); setSaved(ids.includes(opportunity.id));},[opportunity.id]);
 function toggle(){const ids=JSON.parse(localStorage.getItem('pathpal_saved')||'[]'); const next=ids.includes(opportunity.id)?ids.filter(x=>x!==opportunity.id):[...ids,opportunity.id]; localStorage.setItem('pathpal_saved',JSON.stringify(next)); setSaved(next.includes(opportunity.id)); window.dispatchEvent(new Event('pathpal-change'));}
 return <article className="oppCard">
   <div className="cardTop"><div className="orgLogo">{opportunity.organisation.charAt(0)}</div><button className={saved?'saveBtn saved':'saveBtn'} onClick={toggle} aria-label="Save opportunity"><Bookmark size={18} fill={saved?'currentColor':'none'}/></button></div>
   <div className="cardTags"><span>{opportunity.type}</span>{opportunity.featured&&<span className="featuredTag">Featured</span>}</div>
   <h3>{opportunity.title}</h3><p className="orgName">{opportunity.organisation}</p>
   <p className="cardDescription">{opportunity.description}</p>
   <div className="cardMeta"><span><MapPin size={15}/>{opportunity.location}</span><span><Clock3 size={15}/>Closes {new Date(opportunity.deadline).toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</span></div>
   <div className="cardFooter"><b>{opportunity.salary}</b><button onClick={()=>alert('Applications will link to the official provider in the live-data version.')}>View opportunity <ArrowUpRight size={16}/></button></div>
 </article>
}
