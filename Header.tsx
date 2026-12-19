'use client';
import Link from 'next/link';
import {useState} from 'react';
import {Menu,X,ArrowUpRight} from 'lucide-react';
const links=[['About','/about'],['Services','/services'],['Portfolio','/portfolio'],['Process','/process'],['Pricing','/pricing']];
export default function Header(){const [open,setOpen]=useState(false);return <header className="site-header"><div className="container nav-wrap"><Link href="/" className="brand" aria-label="CodioCrafters home"><span className="brand-mark">C<span>.</span></span><span>Codio<span>Crafters</span></span></Link><nav className="desktop-nav">{links.map(([t,h])=><Link key={h} href={h}>{t}</Link>)}</nav><Link className="nav-cta" href="/quote">Let’s talk <ArrowUpRight size={16}/></Link><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button></div>{open&&<nav className="mobile-nav">{links.map(([t,h])=><Link key={h} href={h} onClick={()=>setOpen(false)}>{t}</Link>)}<Link href="/quote" onClick={()=>setOpen(false)}>Get a quote ↗</Link></nav>}</header>}
