'use client';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header(){
  const [open,setOpen]=useState(false);
  return <header className="siteHeader">
    <div className="navWrap">
      <Link href="/" className="brand"><span className="brandMark">P</span><span>PathPal</span></Link>
      <nav className={open?'navLinks open':'navLinks'}>
        <Link href="/opportunities">Opportunities</Link>
        <Link href="/saved">Saved</Link>
        <Link href="/tracker">Tracker</Link>
        <Link href="/post">For organisations</Link>
      </nav>
      <div className="navActions">
        <button className="textButton">Sign in</button>
        <Link href="/opportunities" className="button small">Explore</Link>
        <button className="menuButton" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
      </div>
    </div>
  </header>
}
