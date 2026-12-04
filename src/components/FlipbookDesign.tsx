'use client';

import Image from 'next/image';
import {useEffect, useRef, useState} from 'react';

type SpreadPage = {kicker:string;title:string;copy:string};
const heroSpreads:[SpreadPage,SpreadPage][]=[
  [{kicker:'A DIGITAL EDITION',title:'Made to be explored.',copy:'Give your content a considered beginning, a clear rhythm and a reason to keep turning.'},{kicker:'DESIGN + INTERACTIVITY',title:'A richer way to read.',copy:'Editorial layouts meet the ease of a link your audience can open on any screen.'}],
  [{kicker:'THE COVER',title:'First impressions matter.',copy:'Bring your visual identity into the publication from the first page.'},{kicker:'THE DETAILS',title:'Every page has a purpose.',copy:'Thoughtful hierarchy helps readers find the story, product or information that matters.'}],
  [{kicker:'READY TO SHARE',title:'From your idea to a link.',copy:'A polished digital publication that is simple to share with clients, customers or readers.'},{kicker:'YOUR NEXT EDITION',title:'Let us make it yours.',copy:'Catalogues, company profiles, lookbooks, journals and publications shaped around your brief.'}],
];

const categories=['All','Kids & Education','Adventure','Furniture','Fashion','Real Estate','Travel','Corporate'];
const entries=[
  {title:'The ABCs of Team-Based Parenting: Sneak Peek',category:'Kids & Education',url:'https://heyzine.com/flip-book/2188a7cbcc.html',image:'abcs-sneak-peek.jpg',position:'top'},
  {title:'The ABCs of Team-Based Parenting',category:'Kids & Education',url:'https://heyzine.com/flip-book/2c4eeef376.html',image:'abcs-team-based-parenting.jpg',position:'top'},
  {title:'Jim Baird: Adventurer',category:'Adventure',url:'https://heyzine.com/flip-book/1b8aa74fc4.html',image:'jim-baird-adventurer.jpg',position:'top'},
  {title:'Mariner: Classic Furniture Collection',category:'Furniture',url:'https://heyzine.com/flip-book/9043bcd13b.html',image:'mariner-furniture.jpg',position:'bottom'},
  {title:'Aguacero: Embrace Your Inner Mermaid',category:'Fashion',url:'https://heyzine.com/flip-book/03d985135a.html',image:'aguacero-fashion.jpg',position:'top'},
  {title:'Acacia Heights by Signatoria',category:'Real Estate',url:'https://heyzine.com/flip-book/4a0e379ef5.html',image:'acacia-heights.jpg',position:'center'},
  {title:'Worldwide Destinations: The Geography of Travel and Tourism',category:'Travel',url:'https://heyzine.com/flip-book/5f8b549516.html',image:'worldwide-destinations.jpg',position:'top'},
  {title:'Nako Iliso: Company Profile',category:'Corporate',url:'https://heyzine.com/flip-book/7225267d36.html',image:'nako-iliso.jpg',position:'top'},
];

export function FlipbookHeroDemo(){const [spread,setSpread]=useState(0);const current=heroSpreads[spread];return <div className="flipbook-hero-demo" role="group" aria-label="Interactive publication preview"><div className="flipbook-demo-topbar"><span className="flipbook-window-dots" aria-hidden="true"><i/><i/><i/></span><span>DAISI / DIGITAL EDITION</span><span className="flipbook-preview-tag">PUBLICATION PREVIEW</span></div><div className="flipbook-hero-spread" key={spread}><article className="flipbook-hero-page flipbook-hero-page--cover"><span className="flipbook-page-kicker">{current[0].kicker}</span><div className="flipbook-cover-mark" aria-hidden="true"><span/><span/><span/></div><div><span className="flipbook-page-kicker">{current[0].title}</span><h2>Interactive<br/>publications.</h2><p>{current[0].copy}</p></div><span className="flipbook-page-number">01</span></article><article className="flipbook-hero-page flipbook-hero-page--inside"><span className="flipbook-page-kicker">{current[1].kicker}</span><div className="flipbook-editorial-rule"/><h3>{current[1].title}</h3><p>{current[1].copy}</p><div className="flipbook-page-note"><span>01 / 02</span><span>FLIPBOOK DESIGN</span></div></article></div><div className="flipbook-demo-controls"><p aria-live="polite">Spread {spread+1} <span>of {heroSpreads.length}</span></p><div><button type="button" onClick={()=>setSpread((spread+heroSpreads.length-1)%heroSpreads.length)} aria-label="Show previous flipbook spread">&#8592;</button><button type="button" onClick={()=>setSpread((spread+1)%heroSpreads.length)} aria-label="Show next flipbook spread">&#8594;</button></div></div><p className="flipbook-demo-caption">An interactive preview. Turn the pages to see how a digital publication can read.</p></div>}

export function FlipbookPortfolio(){
  const [activeCategory,setActiveCategory]=useState('All');
  const [activeEntry,setActiveEntry]=useState<(typeof entries)[number]|null>(null);
  const dialogRef=useRef<HTMLDialogElement>(null);
  const visible=activeCategory==='All'?entries:entries.filter(entry=>entry.category===activeCategory);
  useEffect(()=>{if(activeEntry)dialogRef.current?.showModal();else dialogRef.current?.close()},[activeEntry]);
  return <div className="flipbook-portfolio">
    <div className="flipbook-filter-list" role="group" aria-label="Filter flipbook portfolio by category">{categories.map(category=><button type="button" key={category} className={activeCategory===category?'is-active':''} aria-pressed={activeCategory===category} onClick={()=>setActiveCategory(category)}>{category}</button>)}</div>
    <p className="flipbook-results-count" aria-live="polite">Showing {visible.length} {visible.length===1?'publication':'publications'} in {activeCategory}</p>
    <div className="flipbook-portfolio-grid">{visible.map(entry=><article className="flipbook-work-card" key={entry.url}>
      <div className="fb-cover"><Image src={`/flipbooks/${entry.image}`} alt={`${entry.title} flipbook cover`} fill sizes="(max-width: 720px) 100vw, (max-width: 1050px) 50vw, 33vw" style={{objectFit:'cover',objectPosition:entry.position}}/></div>
      <div className="flipbook-work-copy"><div className="flipbook-work-meta"><span>{entry.category}</span><span className="flipbook-kind">Existing sample</span></div><h3>{entry.title}</h3><div className="fb-card-actions"><button className="flipbook-text-link" type="button" data-flipbook-url={entry.url} onClick={()=>setActiveEntry(entry)}>Flip through <span aria-hidden="true">&#8594;</span></button><a className="flipbook-text-link" href={entry.url} target="_blank" rel="noopener noreferrer">Open &#8599;</a></div></div>
    </article>)}</div>
    <p className="fb-portfolio-footnote">All cards are existing Daisi portfolio samples, published as Heyzine flipbooks.</p>
    <dialog className="fb-modal" ref={dialogRef} onClose={()=>setActiveEntry(null)}><div className="fb-modal-heading"><h2>{activeEntry?.title}</h2><button type="button" onClick={()=>{dialogRef.current?.close();setActiveEntry(null)}}>Back to portfolio</button></div><div className="fb-modal-frame">{activeEntry&&<iframe src={activeEntry.url} title={`${activeEntry.title} flipbook`} allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>}</div></dialog>
  </div>;
}
