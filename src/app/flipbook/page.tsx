import type {Metadata} from 'next';
import {ArrowRight,BookOpen,Check,Globe,LayoutPanelTop,Share2,Smartphone, Sparkles} from 'lucide-react';
import {Booking,CTA,Eyebrow,FAQ,SectionHeading} from '@/components/Site';
import {FlipbookHeroDemo,FlipbookPortfolio} from '@/components/FlipbookDesign';
import {FlipbookFooter,FlipbookFloatingCTA,FlipbookHeader} from '@/components/FlipbookChrome';

export const metadata:Metadata={
  title:{absolute:'Professional Digital Flipbook Design | Daisi'},
  description:'Daisi creates professional interactive digital flipbooks, product catalogues, business brochures, fashion lookbooks, children’s journals, real estate publications, and more.',
  alternates:{canonical:'/flipbook'},
};

const industries=[
  {title:'Furniture & Interior Design',description:'Present furniture collections, finishes and spaces with a polished editorial feel.',examples:'Furniture catalogues · Interior portfolios · Room collections',image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=78',alt:'Warm contemporary living room for a furniture and interiors publication'},
  {title:'Fashion & Clothing',description:'Give seasonal collections, designers and product stories a memorable lookbook.',examples:'Fashion lookbooks · Collection catalogues · Brand stories',image:'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=78',alt:'Fashion shoppers exploring clothing displays for a lookbook publication'},
  {title:'Real Estate',description:'Bring property imagery and listing information together in an easy-to-share brochure.',examples:'Property brochures · Development profiles · Agent portfolios',image:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=78',alt:'Modern residential home surrounded by landscaped grounds'},
  {title:'Travel & Tourism',description:'Help readers explore places, itineraries and visitor information through a digital guide.',examples:'Destination guides · Travel brochures · Tour catalogues',image:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=78',alt:'Open landscape beneath a wide sky in a travel guide'},
  {title:'Kids & Education',description:'Create engaging journals, learning materials and illustrated publications for young readers.',examples:'Children’s journals · Storybooks · Learning publications',image:'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=78',alt:'Child drawing at a desk for an educational publication'},
  {title:'Corporate Businesses',description:'Share your organization’s work and capabilities in a clear, professional format.',examples:'Company profiles · Business brochures · Reports',image:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=78',alt:'Bright collaborative office for a corporate company profile'},
  {title:'Other Creative Industries',description:'Shape a custom digital publication around your audience, content and visual identity.',examples:'Magazines · Portfolios · Event and community publications',image:'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=78',alt:'Stack of books and printed materials for a creative publication'},
];

const formats=[
  ['Product catalogues','Organize product collections, descriptions and useful buying details.'],
  ['Digital brochures','Introduce an offer, place, service or campaign in a shareable format.'],
  ['Company profiles','Present your organization, capabilities and contact information.'],
  ['Fashion lookbooks','Showcase collections with image-led editorial layouts.'],
  ['Children’s journals','Create guided, engaging pages for young readers and writers.'],
  ['Illustrated storybooks','Bring stories and illustrations together in a digital reading experience.'],
  ['Travel guides','Arrange destinations, itineraries and visitor details for easy browsing.'],
  ['Digital magazines','Develop recurring or one-off editorial publications.'],
  ['Educational publications','Structure learning resources, workbooks and course materials.'],
  ['Custom publications','Build a format around your content, goals and audience.'],
];

const benefits=[
  {icon:BookOpen,title:'A page-turning experience',copy:'Give readers a more engaging way to explore a digital publication.'},
  {icon:Sparkles,title:'Professional presentation',copy:'Carry your brand, visual style and content through each page.'},
  {icon:Share2,title:'Easy to share',copy:'Share a publication through a simple link with your audience.'},
  {icon:Smartphone,title:'Made for different screens',copy:'Create a reading experience that works across desktop, tablet and mobile.'},
  {icon:LayoutPanelTop,title:'Designed around your content',copy:'Choose a format suited to products, business information, stories or learning.'},
  {icon:Globe,title:'A digital alternative',copy:'Offer a convenient digital publication alongside or instead of printed material.'},
];

const steps=[
  ['01','Share Your Content','Provide your existing PDF, images, text or project requirements. We’ll agree the intended audience and format.'],
  ['02','Design and Creation','Daisi develops the publication’s visual presentation around your content and brand direction.'],
  ['03','Interactive Conversion','The approved publication is prepared as an interactive digital flipbook for readers to browse.'],
  ['04','Final Delivery','Receive your completed publication and sharing link, ready to present to your audience.'],
];

const flipbookFaqs:[string,string][]=[
  ['What is a digital flipbook?','A digital flipbook is an online publication that presents content in a page-turning format and can be shared through a link.'],
  ['What types of flipbooks can Daisi create?','Projects can include product catalogues, brochures, company profiles, fashion lookbooks, children’s journals, illustrated books, magazines, travel guides and educational publications.'],
  ['Can you design a flipbook from scratch?','Yes. We can discuss the content, audience and visual direction, then plan a publication design around your brief.'],
  ['Can I provide my existing PDF?','Yes. You can provide an existing PDF, images, text or a mix of materials. We’ll review what you have and agree the design and preparation needed.'],
  ['Can flipbooks be viewed on mobile devices?','The publications are prepared to be opened on desktop, tablet and mobile browsers. The exact experience can vary with the reader’s device and connection.'],
  ['Can I share my flipbook with customers?','Yes. The completed publication can be shared using its link. We can also discuss how to place it on your website or share it with your audience.'],
  ['Can you create children’s illustrated books?','Yes. Children’s journals, storybooks and illustrated publications are among the formats Daisi can design.'],
  ['How do I get started?','Book a discovery call or use the Contact page to share the type of publication you have in mind.'],
];

export default function FlipbookDesignPage(){
  return <>
    <FlipbookHeader/>
    <section className="flipbook-hero wrap">
      <div className="flipbook-hero-copy">
        <Eyebrow>Flipbook design · Digital publications</Eyebrow>
        <h1>Turn Your Ideas Into <em>Interactive Digital Publications.</em></h1>
        <p className="flipbook-hero-lead">From stunning product catalogues and business brochures to children’s journals and illustrated books, we create engaging digital flipbooks that make your content more memorable.</p>
        <div className="flipbook-hero-actions"><Booking label="Let’s Create Your Flipbook"/><a className="flipbook-secondary-link" href="#portfolio">Explore Our Work <ArrowRight size={16}/></a></div>
        <div className="flipbook-hero-proof"><span><Check size={15}/> Designed around your content</span><span><Check size={15}/> Interactive and shareable</span></div>
      </div>
      <FlipbookHeroDemo/>
    </section>

    <section className="section section-tint" id="industries">
      <div className="wrap">
        <SectionHeading eyebrow="Who we serve" title="Creative Flipbook Solutions for Every Industry." copy="Different audiences need different kinds of publications. We shape the design around your subject, your content and the people you want to reach."/>
        <div className="flipbook-industry-grid">{industries.map((industry)=><article className="flipbook-industry-card" key={industry.title}><img src={industry.image} alt={industry.alt} loading="lazy"/><div className="flipbook-industry-copy"><h3>{industry.title}</h3><p>{industry.description}</p><span>{industry.examples}</span></div></article>)}</div>
      </div>
    </section>

    <section className="section wrap" id="formats">
      <SectionHeading eyebrow="Publication formats" title="More Than Just Digital Pages." copy="A digital publication can introduce a product, tell a story, explain a service or help someone learn. Choose a format that suits the job."/>
      <div className="flipbook-format-grid">{formats.map(([title,copy],index)=><article className="flipbook-format-card" key={title}><span className="flipbook-format-index">{String(index+1).padStart(2,'0')}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>

    <section className="section section-tint" id="portfolio">
      <div className="wrap">
        <SectionHeading eyebrow="Selected publications" title="Explore Our Flipbook Creations." copy="Browse the selected digital publications and flipbook samples."/>
        <FlipbookPortfolio/>
      </div>
    </section>

    <section className="section section-dark" id="benefits">
      <div className="wrap">
        <SectionHeading eyebrow="Why choose Daisi" title="Make Your Content an Experience Worth Exploring." copy="Professional flipbook design can make useful content more inviting, easier to share and more enjoyable to browse."/>
        <div className="flipbook-benefit-grid">{benefits.map(({icon:Icon,title,copy})=><article className="flipbook-benefit" key={title}><span><Icon size={19}/></span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div>
    </section>

    <section className="section wrap" id="process">
      <SectionHeading eyebrow="How it works" title="From Your Ideas to an Interactive Flipbook." copy="A clear process takes the project from your source material to a finished publication that’s ready to share."/>
      <div className="flipbook-process-grid">{steps.map(([number,title,copy])=><article className="flipbook-process-step" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>

    <section className="section section-tint" id="flipbook-faq">
      <div className="wrap">
        <SectionHeading eyebrow="Frequently asked questions" title="A few things to know before we begin."/>
        <FAQ items={flipbookFaqs}/>
      </div>
    </section>

    <div className="wrap flipbook-final-cta" id="contact"><CTA title="Have a Publication in Mind? Let’s Bring It to Life." copy="Whether you need a product catalogue, business brochure, fashion lookbook, children’s journal, or something completely different, let’s create a digital publication that represents your brand beautifully." buttonLabel="Start Your Flipbook Project" secondaryHref="https://wa.me/message/V3GWXZBGAUOBI1" whatsappNumber="+234 907 873 3973"/></div>
    <FlipbookFooter/>
    <FlipbookFloatingCTA/>
  </>;
}
