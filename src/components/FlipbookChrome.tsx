"use client";

import Link from 'next/link';
import {ArrowUpRight, Menu, MessageCircle} from 'lucide-react';
import {calendly} from '@/data/content';

const sectionLinks=[
  ['Industries','#industries'],
  ['Formats','#formats'],
  ['Portfolio','#portfolio'],
  ['Benefits','#benefits'],
  ['How it works','#process'],
  ['FAQs','#flipbook-faq'],
] as const;
const navigationLinks=[...sectionLinks,['Contact','#contact']] as const;

function DiscoveryLink(){
  return <a className="button" href={calendly} target="_blank" rel="noopener noreferrer">Book a Discovery Call <ArrowUpRight size={16}/></a>;
}

export function FlipbookHeader(){
  const closeMenu=(event:React.MouseEvent<HTMLDivElement>)=>{
    if(event.target instanceof Element&&event.target.closest('a'))event.currentTarget.parentElement?.removeAttribute('open');
  };

  return <header className="header flipbook-only-header">
    <Link href="/flipbook" className="brand" aria-label="Daisi Flipbook Design home"><span className="brand-mark">d.</span><span>Daisi</span></Link>
    <nav className="nav" aria-label="Flipbook page sections">{navigationLinks.map(([label,href])=><a href={href} key={href}>{label}</a>)}</nav>
    <DiscoveryLink/>
    <details className="mobile-nav">
      <summary aria-label="Open flipbook navigation"><Menu/></summary>
      <div onClick={closeMenu}>{navigationLinks.map(([label,href])=><a href={href} key={href}>{label}</a>)}<DiscoveryLink/></div>
    </details>
  </header>;
}

export function FlipbookFooter(){
  return <footer className="footer flipbook-only-footer">
    <div className="footer-main">
      <div className="flipbook-footer-brand"><Link href="/flipbook" className="brand" aria-label="Daisi Flipbook Design home"><span className="brand-mark">d.</span><span>Daisi</span></Link></div>
      <div className="flipbook-footer-sections"><b>Flipbook sections</b>{sectionLinks.map(([label,href])=><a href={href} key={href}>{label}</a>)}</div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Daisi</span></div>
  </footer>;
}

export function FlipbookFloatingCTA(){
  return <a className="flipbook-chat-cta" href={calendly} target="_blank" rel="noopener noreferrer"><MessageCircle size={19}/><span>Book a Discovery Call</span><ArrowUpRight size={15}/></a>;
}
