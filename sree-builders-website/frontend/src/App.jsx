import React, { useState } from "react";
import './styles.css';

const PHONE = '9842533033';
const areas = ['Erode', 'Tiruppur', 'Coimbatore', 'Karur'];
const services = [
  { no: '01', title: 'Residential Construction', desc: 'Thoughtfully planned homes built around your family, lifestyle and budget.', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=85' },
  { no: '02', title: 'Commercial Construction', desc: 'Functional, future-ready spaces for businesses and growing organisations.', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85' },
  { no: '03', title: 'Architectural Design', desc: 'A considered design approach that balances aesthetics and everyday use.', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85' },
  { no: '04', title: 'Renovation & Remodelling', desc: 'Refresh, improve and reimagine your existing spaces with care.', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85' },
];
const projects = [
  { title: 'Contemporary Residence', place: 'Erode', type: 'Residential', img: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=85' },
  { title: 'Modern Family Home', place: 'Tiruppur', type: 'Residential', img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85' },
  { title: 'Urban Living Space', place: 'Coimbatore', type: 'Residential', img: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85' },
  { title: 'Commercial Workspace', place: 'Karur', type: 'Commercial', img: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85' },
];
const benefits = [
  ['♧', 'Expert Supervision', 'Professional coordination through every stage.'],
  ['◷', 'Planned Project Delivery', 'Clear milestones and regular progress communication.'],
  ['₹', 'Transparent Estimates', 'Understand the scope and cost before work begins.'],
  ['◇', 'Material Quality', 'Material choices discussed with clarity and care.'],
  ['⌂', 'Thoughtful Design', 'Spaces planned around your needs and preferences.'],
  ['✓', 'End-to-End Support', 'Guidance from the first discussion to handover.'],
];
const faqs = [
  ['Which locations do you serve?', 'SREE BUILDERS serves Erode, Tiruppur, Coimbatore and Karur. Contact us to discuss your project location.'],
  ['Can I request an estimate?', 'Yes. Submit the enquiry form with your location, approximate plot area and requirements. Our team can contact you to discuss the next steps.'],
  ['Do you handle design and construction?', 'Please share the services you need in the enquiry form. Our team will confirm the available scope during the consultation.'],
  ['How do I start a project?', 'Start with a consultation. We will understand your requirements and discuss the suitable next steps with you.'],
];

function App() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', location: '', area: '', requirement: '' });
  const [status, setStatus] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [estimateArea, setEstimateArea] = useState('');
  const [estimateType, setEstimateType] = useState('Residential');
  const [estimateMessage, setEstimateMessage] = useState('');
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setStatus('Sending your enquiry…');
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/enquiries`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to send enquiry');
      setStatus('Thank you! Your enquiry has been received. Our team will contact you.');
      setForm({ name: '', phone: '', email: '', location: '', area: '', requirement: '' });
    } catch (err) { setStatus(`${err.message}. Please call +91 ${PHONE}.`); }
  }
  function calculate(e) {
    e.preventDefault();
    setEstimateMessage(estimateArea && Number(estimateArea) > 0 ? `Thanks. For ${estimateArea} sq.ft. ${estimateType.toLowerCase()} construction, please request a customised estimate. Final cost depends on design, specifications and site conditions.` : 'Please enter a valid area in square feet.');
  }
  return <>
    <div className="topbar"><div className="container topbar-inner"><span>✦ &nbsp; Building dreams, creating better tomorrows</span><div><span>⌖ &nbsp; Erode, Tamil Nadu</span><a href={`tel:+91${PHONE}`}>☎ &nbsp; +91 {PHONE}</a><span className="social-label">Follow us &nbsp; f&nbsp; ◎ &nbsp; in</span></div></div></div>
    <header className="header"><div className="container nav-wrap"><a className="brand" href="#home"><span className="brand-mark">⌂</span><span><b>SREE BUILDERS</b><small>BUILDING YOUR DREAMS</small></span></a><button className="menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">☰</button><nav className={mobileMenu ? 'nav open' : 'nav'}><a href="#about" onClick={() => setMobileMenu(false)}>About</a><a href="#services" onClick={() => setMobileMenu(false)}>Services</a><a href="#pricing" onClick={() => setMobileMenu(false)}>Pricing</a><a href="#projects" onClick={() => setMobileMenu(false)}>Projects</a><a href="#locations" onClick={() => setMobileMenu(false)}>Locations</a><a href="#faq" onClick={() => setMobileMenu(false)}>FAQs</a><a href="#contact" onClick={() => setMobileMenu(false)}>Contact</a></nav><a className="btn btn-gold nav-cta" href="#contact">Get a Free Estimate <span>→</span></a></div></header>

    <main>
      <section className="hero" id="home"><div className="hero-shade"></div><div className="container hero-content"><div className="hero-copy"><p className="eyebrow light">PREMIUM CONSTRUCTION SERVICES <i></i></p><h1>Build Your Dream Home<br/>with <em>SREE BUILDERS</em></h1><p className="hero-sub">Thoughtful spaces. Quality-focused construction.<br/>Serving Erode, Tiruppur, Coimbatore and Karur.</p><div className="hero-actions"><a className="btn btn-gold" href="#contact">Get Free Estimate <span>→</span></a><a className="btn btn-outline" href="#projects"><span className="play">▶</span> Explore Our Work</a></div></div>
      <form className="estimate-card" onSubmit={submit}><h2>Get a Free Estimate</h2><p>Tell us about your project. Let's build something great together.</p><input name="name" placeholder="Your Name *" value={form.name} onChange={update} required/><input name="phone" placeholder="Phone Number *" value={form.phone} onChange={update} required pattern="[0-9+ ()-]{8,}"/><input name="email" type="email" placeholder="Email Address" value={form.email} onChange={update}/><select name="location" value={form.location} onChange={update} required><option value="">Select Location *</option>{areas.map(a=><option key={a}>{a}</option>)}</select><input name="area" placeholder="Plot / Built-up Area (Sq.Ft.)" value={form.area} onChange={update}/><select name="requirement" value={form.requirement} onChange={update} required><option value="">Your Requirement *</option><option>Residential Construction</option><option>Commercial Construction</option><option>Architectural Design</option><option>Renovation & Remodelling</option><option>Other</option></select><button className="btn btn-gold submit-btn">Request a Call Back →</button>{status && <div className="form-status" role="status">{status}</div>}</form></div></section>

      <section className="trust-strip"><div className="container trust-grid"><div className="trust-intro">A better building<br/>experience starts here</div><div><b className="trust-icon">♢</b><strong>Quality Focus</strong></div><div><b className="trust-icon">♧</b><strong>Site Supervision</strong></div><div><b className="trust-icon">⇄</b><strong>Clear Estimates</strong></div><div><b className="trust-icon">⬡</b><strong>Project Support</strong></div></div></section>

      <section className="section about-section" id="about"><div className="container about-grid"><div className="about-photo"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85" alt="Modern home architecture"/><div className="photo-note"><span>⌂</span><b>Building better<br/>spaces for living</b></div></div><div className="about-copy"><p className="eyebrow">ABOUT SREE BUILDERS</p><h2>Building Excellence<br/>in <em>Every Project</em></h2><p>SREE BUILDERS is focused on creating well-planned spaces with a professional approach to construction. We believe every project deserves clear communication, thoughtful planning and attention to detail.</p><p>From the first conversation to the project handover, our aim is to make your building journey clear and comfortable.</p><a className="btn btn-navy" href="#contact">Know More <span>→</span></a></div><div className="about-services"><div><span>⌂</span><p><b>Residential Construction</b><small>Build your dream home</small></p></div><div><span>▦</span><p><b>Commercial Construction</b><small>Spaces for your business</small></p></div><div><span>✧</span><p><b>Architectural Design</b><small>Design with purpose</small></p></div><div><span>⚒</span><p><b>Renovation & Remodelling</b><small>Reimagine your space</small></p></div></div></div></section>

      <section className="section projects-section" id="projects"><div className="container"><div className="section-heading"><div><p className="eyebrow">OUR WORK</p><h2>Spaces Built Around <em>Your Dreams</em></h2><p className="muted">Explore the kind of spaces we aim to create.</p></div><a className="btn btn-navy" href="#contact">Discuss Your Project →</a></div><div className="project-grid">{projects.map((p,i)=><article className="project-card" key={p.title}><div className="project-img"><img src={p.img} alt={p.title}/><span>{p.type}</span></div><div className="project-info"><div><h3>{p.title}</h3><p>⌖ &nbsp; {p.place}</p></div><a href="#contact" aria-label={`Enquire about ${p.title}`}>↗</a></div></article>)}</div><p className="disclaimer">Illustrative architecture photographs. Replace with verified SREE BUILDERS project photographs before publishing.</p></div></section>

      <section className="section why-section"><div className="container why-grid"><div className="why-intro"><p className="eyebrow">WHY SREE BUILDERS</p><h2>A Building Partner You Can <em>Count On</em></h2><p>Good construction is about more than the finished structure. It is about the planning, communication and care behind it.</p><a href="#contact" className="btn btn-gold">Talk to Our Team →</a></div><div className="benefit-grid">{benefits.map(([icon,title,desc])=><div className="benefit" key={title}><span>{icon}</span><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div></div></section>

      <section className="services-band" id="services"><div className="container services-layout"><div className="services-intro"><p className="eyebrow light">OUR SERVICES</p><h2>Construction Solutions<br/>for Every <em>Vision</em></h2><p>From initial ideas to the final details, explore how we can support your project.</p><a className="btn btn-gold" href="#contact">Explore Services →</a></div>{services.map(s=><a href="#contact" className="service-tile" key={s.no}><img src={s.img} alt=""/><div className="service-overlay"></div><div className="service-text"><small>{s.no}</small><h3>{s.title}</h3><p>{s.desc}</p><b>Enquire now ↗</b></div></a>)}</div></section>

      <section className="section process-section"><div className="container"><div className="center-heading"><p className="eyebrow">A CLEAR WAY FORWARD</p><h2>Our Construction <em>Process</em></h2><p className="muted">A simple, collaborative journey from idea to handover.</p></div><div className="process-grid">{[['01','Consultation','Share your ideas and requirements.'],['02','Planning & Design','Discuss the plan and project scope.'],['03','Construction','Move forward with coordinated execution.'],['04','Handover','Review the completed work together.']].map(([n,t,d])=><div className="process-step" key={n}><span>{n}</span><i></i><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>

      <section className="section pricing-section" id="pricing"><div className="container pricing-grid"><div><p className="eyebrow">PLAN YOUR PROJECT</p><h2>Get Clarity on Your<br/><em>Construction Budget</em></h2><p>Every project is different. Share your approximate area and project type to start a conversation about a suitable estimate.</p><ul><li>Discuss your requirements</li><li>Understand the project scope</li><li>Request a customised estimate</li></ul></div><form className="calculator" onSubmit={calculate}><h3>Project Estimate Enquiry</h3><label>Project type<select value={estimateType} onChange={e=>setEstimateType(e.target.value)}><option>Residential</option><option>Commercial</option><option>Renovation</option></select></label><label>Approximate area (Sq.Ft.)<input type="number" min="1" placeholder="e.g. 1200" value={estimateArea} onChange={e=>setEstimateArea(e.target.value)}/></label><button className="btn btn-gold">Request a Custom Estimate →</button>{estimateMessage && <p className="calc-message">{estimateMessage}</p>}<small>No automatic price is shown because final costs depend on specifications and site conditions.</small></form></div></section>

      <section className="locations-bar" id="locations"><div className="container locations-inner"><b>OUR SERVICE AREAS</b>{areas.map(a=><span key={a}>⌖ &nbsp; {a}</span>)}</div></section>

      <section className="section faq-section" id="faq"><div className="container faq-grid"><div className="faq-intro"><p className="eyebrow">NEED TO KNOW MORE?</p><h2>Frequently Asked <em>Questions</em></h2><p>Some quick answers to help you take the next step with confidence.</p><a href="#contact" className="btn btn-navy">Ask a Question →</a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${openFaq===i?'active':''}`} key={q}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)}><span>{q}</span><b>{openFaq===i?'−':'+'}</b></button>{openFaq===i&&<p>{a}</p>}</div>)}</div></div></section>

      <section className="contact-cta" id="contact"><div className="container cta-inner"><div><p className="eyebrow light">LET'S BUILD TOGETHER</p><h2>Have a Project in Mind?<br/><em>Let's Talk.</em></h2><p>Tell us what you are planning. We would be happy to hear from you.</p></div><div className="cta-actions"><a className="btn btn-gold" href={`tel:+91${PHONE}`}>☎ &nbsp; +91 {PHONE}</a><a className="btn btn-outline" href={`https://wa.me/91${PHONE}`} target="_blank" rel="noreferrer">WhatsApp Us ↗</a></div></div></section>
    </main>
    <footer className="footer"><div className="container footer-grid"><div className="footer-brand"><a className="brand brand-light" href="#home"><span className="brand-mark">⌂</span><span><b>SREE BUILDERS</b><small>BUILDING YOUR DREAMS</small></span></a><p>Thoughtful spaces. Quality-focused construction.</p></div><div><h4>Quick Links</h4><a href="#about">About Us</a><a href="#services">Services</a><a href="#projects">Projects</a><a href="#pricing">Pricing</a></div><div><h4>Our Locations</h4>{areas.map(a=><span className="footer-location" key={a}>⌖ &nbsp; {a}</span>)}</div><div><h4>Contact Us</h4><a href={`tel:+91${PHONE}`}>☎ &nbsp; +91 {PHONE}</a><span>Erode, Tamil Nadu</span><a href={`https://wa.me/91${PHONE}`} target="_blank" rel="noreferrer">WhatsApp ↗</a></div></div><div className="footer-bottom"><div className="container"><span>© {new Date().getFullYear()} SREE BUILDERS. All rights reserved.</span><a href="#home">Back to top ↑</a></div></div></footer>
  </>;
}
export default App;
