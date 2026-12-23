"use client";
import Link from "next/link";
import {useState} from "react";
const links=[{href:"/shop",label:"Shop"},{href:"/our-story",label:"Our story"},{href:"/#journal",label:"Journal"}];
export function SiteHeader(){
 const [open,setOpen]=useState(false);
 return <header className="site-header"><div className="header-inner">
  <Link href="/" className="brand-mark" aria-label="Ododo home"><img src="/brand/ododo-logo.svg" alt="Ododo"/></Link>
  <nav className="desktop-nav" aria-label="Main navigation">{links.map(x=><Link key={x.href} href={x.href}>{x.label}</Link>)}</nav>
  <div className="header-actions"><Link className="bag-link" href="/shop">Bag <span>0</span></Link>
   <button className="menu-toggle" type="button" aria-expanded={open} aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(v=>!v)}><span/><span/></button>
  </div></div>
  {open&&<nav className="mobile-nav" aria-label="Mobile navigation">{links.map(x=><Link key={x.href} href={x.href} onClick={()=>setOpen(false)}>{x.label}<span>↗</span></Link>)}<p>One name, many blooms.</p></nav>}
 </header>;
}