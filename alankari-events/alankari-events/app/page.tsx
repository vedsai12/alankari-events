'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Plus, Minus, MoveUpRight } from 'lucide-react';

const palette = ['#C62C2C', '#ED2938', '#FF8C01', '#333333', '#000000'];
const CONTACT = { name: 'Sai Teja', phone: '+91 8328312720', whatsapp: '918328312720', email: 'SAITEJA200000000@GMAIL.COM', address: 'Gajanana Vyayamshala, Hari Bowli Road, Hyderabad 500065, Telangana, India' };
const gallery = [
  { src: '/images/01-traditional-flower-stage.jpg', title: 'A celebration in bloom', type: 'Wedding & tradition', number: '01' },
  { src: '/images/05-golden-wedding-stage.jpg', title: 'The golden hour', type: 'Wedding stage', number: '02' },
  { src: '/images/10-modern-floral-stage.jpg', title: 'Modern romance', type: 'Contemporary celebration', number: '03' },
  { src: '/images/04-green-flower-seating.jpg', title: 'A softer kind of statement', type: 'Floral experience', number: '04' },
  { src: '/images/06-ganesha-puja-setup.jpg', title: 'Rooted in ritual', type: 'Traditional ceremony', number: '05' },
  { src: '/images/07-white-wedding-stage.jpg', title: 'An elegant beginning', type: 'Wedding celebration', number: '06' },
];
const services = [
  { n: '01', title: 'Weddings', copy: 'From intimate ceremonies to grand celebrations, every detail is shaped around your story.' },
  { n: '02', title: 'Social celebrations', copy: 'Birthdays, engagements, anniversaries and family occasions made personal.' },
  { n: '03', title: 'Corporate experiences', copy: 'Thoughtful event environments for teams, brands, launches and gatherings.' },
  { n: '04', title: 'Complete event production', copy: 'A connected team for décor, catering, DJ, sound, lighting and on-ground coordination.' },
];
const faqs = [
  ['What events do you plan?', 'We plan weddings, birthdays, engagements, family celebrations and other special occasions. Corporate and large-format event requirements can also be discussed with our team.'],
  ['Can you manage the complete event?', 'Yes. ALANKARI EVENTS can coordinate the event experience end to end, including décor, catering, DJ and sound, lighting and event-day arrangements based on your requirements.'],
  ['Can I request a custom theme?', 'Absolutely. Share your inspiration, venue and preferences. The concept can be shaped around your event and the atmosphere you want to create.'],
  ['How do I get a quotation?', 'Send us your event type, preferred date, location and approximate guest count through the enquiry section. Our team can follow up to understand the details.'],
];

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: .85, delay, ease: [0.22, 1, .36, 1] }}>{children}</motion.div>;
}

function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    let x = 0, y = 0, rx = 0, ry = 0, frame = 0;
    const move = (e: MouseEvent) => { x = e.clientX; y = e.clientY; if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`; };
    const tick = () => { rx += (x - rx) * .14; ry += (y - ry) * .14; if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`; frame = requestAnimationFrame(tick); };
    const enter = (event: Event) => { ring.current?.classList.add('is-hovering'); const target = event.target as HTMLElement; const label = target.closest<HTMLElement>('[data-cursor]')?.dataset.cursor || (target.closest('a,button') ? 'EXPLORE' : ''); if (ring.current) ring.current.dataset.label = label; };
    const leave = () => { ring.current?.classList.remove('is-hovering'); if (ring.current) ring.current.dataset.label = ''; };
    const down = () => ring.current?.classList.add('is-pressed');
    const up = () => ring.current?.classList.remove('is-pressed');
    window.addEventListener('mousemove', move); window.addEventListener('mousedown', down); window.addEventListener('mouseup', up); frame = requestAnimationFrame(tick);
    document.addEventListener('mouseover', enter); document.addEventListener('mouseout', leave);
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('mousedown', down); window.removeEventListener('mouseup', up); document.removeEventListener('mouseover', enter); document.removeEventListener('mouseout', leave); cancelAnimationFrame(frame); };
  }, []);
  return <><div className="cursor-dot" ref={dot} /><div className="cursor-ring" ref={ring} /></>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeExperience, setActiveExperience] = useState<{ title: string; copy: string; eyebrow: string; images: string[]; details: string[] } | null>(null);
  const [musicOn, setMusicOn] = useState(false);
  const audioNodes = useRef<{ ctx: AudioContext; oscillators: OscillatorNode[]; gain: GainNode; timer: number | null } | null>(null);
  const { scrollYProgress: pageProgress } = useScroll();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formSent, setFormSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', event: 'Wedding', date: '', guests: '', location: '', notes: '' });
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia('(pointer: coarse)').matches) return;
    const moveGlow = (event: MouseEvent) => {
      const bounds = hero.getBoundingClientRect();
      const x = `${((event.clientX - bounds.left) / bounds.width) * 100}%`;
      const y = `${((event.clientY - bounds.top) / bounds.height) * 100}%`;
      gsap.to(hero, { '--cursor-x': x, '--cursor-y': y, duration: .85, ease: 'power3.out', overwrite: true });
    };
    hero.addEventListener('mousemove', moveGlow);
    return () => hero.removeEventListener('mousemove', moveGlow);
  }, []);

  const submitEnquiry = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const number = CONTACT.whatsapp;
    if (!number) { setFormSent(true); return; }
    const message = `Hello ALANKARI EVENTS, I'd like to enquire about an event.\nName: ${form.name}\nPhone: ${form.phone}\nEvent: ${form.event}\nDate: ${form.date || 'Not fixed'}\nGuests: ${form.guests || 'Not sure'}\nLocation: ${form.location}\nDetails: ${form.notes}`;
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setFormSent(true);
  };

  const toggleMusic = async () => {
    if (musicOn) {
      if (audioNodes.current) {
        const { ctx, oscillators, gain, timer } = audioNodes.current;
        gain.gain.setTargetAtTime(0, ctx.currentTime, 1.1);
        if (timer) window.clearInterval(timer);
        window.setTimeout(() => { oscillators.forEach(o => { try { o.stop(); } catch {} }); ctx.close(); }, 3200);
        audioNodes.current = null;
      }
      setMusicOn(false); return;
    }
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx: AudioContext = new AudioCtx(); await ctx.resume();
    const master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    master.gain.setTargetAtTime(0.045, ctx.currentTime, 2.2);
    const oscillators: OscillatorNode[] = [];
    const melody = [523.25,659.25,587.33,392,440,523.25,493.88,392,349.23,440,523.25,659.25,587.33,440,392,349.23];
    let noteIndex = 0;
    const playNote = () => {
      const osc = ctx.createOscillator(), envelope = ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(melody[noteIndex % melody.length],ctx.currentTime);
      envelope.gain.setValueAtTime(0.0001,ctx.currentTime);
      envelope.gain.exponentialRampToValueAtTime(0.12,ctx.currentTime+0.09);
      envelope.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+1.75);
      osc.connect(envelope); envelope.connect(master); osc.start(); osc.stop(ctx.currentTime+1.9);
      oscillators.push(osc); noteIndex++;
    };
    playNote(); const timer=window.setInterval(playNote,1250);
    audioNodes.current={ctx,oscillators,gain:master,timer}; setMusicOn(true);
  };
  useEffect(() => () => {
    if (audioNodes.current) {
      if (audioNodes.current.timer) window.clearInterval(audioNodes.current.timer);
      audioNodes.current.oscillators.forEach(o => { try { o.stop(); } catch {} });
      audioNodes.current.ctx.close();
    }
  }, []);
  const closeMenu = () => setMenuOpen(false);
  const openService = (index: number) => {
    const service = services[index];
    const imageSets = [
      [gallery[0].src, gallery[1].src, gallery[5].src],
      [gallery[2].src, gallery[3].src, gallery[0].src],
      [gallery[2].src, gallery[1].src, gallery[3].src],
      [gallery[1].src, gallery[4].src, gallery[5].src],
    ];
    const details = [
      ['Wedding concept & styling','Venue planning and guest experience','Décor, lighting, catering and event-day coordination'],
      ['Birthdays, engagements and anniversaries','Personal themes, styling and entertainment','Planning that makes every guest feel included'],
      ['Brand launches and business gatherings','Corporate celebrations and team experiences','Production, staging, sound and guest coordination'],
      ['Décor, florals and venue transformation','Catering, DJ, sound and lighting','One coordinated team from planning to event day'],
    ];
    setActiveExperience({ title: service.title, copy: service.copy, eyebrow: 'ALANKARI / EXPERIENCE ' + service.n, images: imageSets[index], details: details[index] });
  };
  const openGallery = (index: number) => {
    const item = gallery[index];
    setActiveExperience({ title: item.title, copy: 'A closer look at the atmosphere, thoughtful details and visual direction behind this celebration.', eyebrow: item.type.toUpperCase() + ' / ' + item.number, images: [item.src, ...gallery.filter((_, n) => n !== index).slice(0, 2).map(x => x.src)], details: ['Considered visual direction','A cohesive atmosphere from arrival to the final moment','Designed around the people and story being celebrated'] });
  };
  useEffect(() => {
    if (!activeExperience) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setActiveExperience(null); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', onKey); };
  }, [activeExperience]);
  return <main>
    <Cursor />
    <AnimatePresence>
      {activeExperience && <motion.div className="experience-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .45 }}>
        <button className="experience-backdrop" aria-label="Close experience" onClick={() => setActiveExperience(null)} />
        <motion.section className="experience-panel" role="dialog" aria-modal="true" aria-label={activeExperience.title} initial={{ x: '100%', scale: .985 }} animate={{ x: 0, scale: 1 }} exit={{ x: '100%', scale: .985 }} transition={{ duration: .85, ease: [0.22, 1, .36, 1] }}>
          <div className="experience-top"><span>ALANKARI EVENTS / {activeExperience.eyebrow}</span><button className="experience-close" onClick={() => setActiveExperience(null)} aria-label="Close experience"><X size={20}/><span>CLOSE</span></button></div>
          <div className="experience-content">
            <div className="experience-heading"><span className="eyebrow">A WORLD, THOUGHTFULLY ARRANGED</span><h2>{activeExperience.title}</h2><p>{activeExperience.copy}</p></div>
            <div className="experience-images">{activeExperience.images.map((src,i)=><motion.div key={src} className={'experience-image experience-image-'+i} initial={{ opacity: 0, y: 45, clipPath: 'inset(12% 0 12% 0)' }} animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0% 0)' }} transition={{ duration: .9, delay: .18+i*.13 }}><Image src={src} alt={activeExperience.title+' event design'} fill sizes="(max-width: 760px) 90vw, 48vw" /></motion.div>)}</div>
            <div className="experience-bottom"><div><span className="eyebrow">THE EXPERIENCE</span>{activeExperience.details.map((detail,i)=><p key={detail}><b>0{i+1}</b>{detail}</p>)}</div><a href="#contact" onClick={() => setActiveExperience(null)} className="experience-cta">PLAN THIS EXPERIENCE <ArrowUpRight /></a></div>
          </div>
        </motion.section>
      </motion.div>}
    </AnimatePresence>
    <motion.div className="page-progress" style={{ scaleX: pageProgress }} />
    <div className="ambient-ornaments" aria-hidden="true"><span className="ambient-orb orb-a" /><span className="ambient-orb orb-b" /><span className="ambient-orb orb-c" /><span className="ambient-line line-a" /><span className="ambient-line line-b" /><span className="ambient-spark spark-a">✳</span><span className="ambient-spark spark-b">✳</span><span className="ambient-spark spark-c">✳</span></div>
    <button className="music-toggle" onClick={toggleMusic} aria-pressed={musicOn}>
      <span className={musicOn ? 'music-bars is-playing' : 'music-bars'}><i /><i /><i /><i /></span>
      {musicOn ? 'SOUND ON' : 'SOUND OFF'}
    </button>
    <div className="topline"><span>EVENT DESIGN · PLANNING · PRODUCTION</span><span>HYDERABAD · INDIA / INTERNATIONAL ENQUIRIES</span></div>
    <header className="nav-wrap">
      <a className="wordmark" href="#home" aria-label="Alankari Events home"><span className="wordmark-symbol">A<span>.</span></span><span>ALANKARI <i>EVENTS</i></span></a>
      <nav className="desktop-nav"><a href="#about">Our approach</a><a href="#services">What we do</a><a href="#work">Selected work</a><a href="#contact">Contact</a></nav>
      <a className="nav-cta" href="#contact">Plan your event <ArrowUpRight size={15} /></a>
      <button className="menu-toggle" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu /></button>
    </header>
    <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><button className="menu-close" onClick={closeMenu} aria-label="Close menu"><X /></button><span className="eyebrow">ALANKARI EVENTS</span>{[['Our approach','#about'],['What we do','#services'],['Selected work','#work'],['FAQs','#faq'],['Contact','#contact']].map(([t,h]) => <a key={h} href={h} onClick={closeMenu}>{t}<ArrowUpRight /></a>)}</motion.div>}</AnimatePresence>

    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-grid" aria-hidden="true"><span /><span /><span /><span /><span /><span /></div>
      <motion.div className="hero-copy" style={{ y: heroY }}>
        <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> MOMENTS, MADE MEANINGFUL <span className="eyebrow-index">EST. IN EVERY DETAIL</span></div>
        <h1>Designed to<br /><em>be remembered.</em></h1>
        <div className="hero-bottom"><p>We bring people together through considered design, thoughtful planning and celebrations that feel unmistakably yours.</p><a href="#work" className="round-link"><ArrowDown size={19} /><span>EXPLORE<br />OUR WORK</span></a></div>
      </motion.div>
      <div className="hero-side-note"><span>01 / 04</span><span>THE ART OF GATHERING</span></div>
      <div className="hero-stamp"><span>AE</span><small>THE DETAILS<br />MAKE THE DAY</small></div>
      <div className="hero-scroll">SCROLL TO DISCOVER <span /></div>
    </section>

    <section className="intro section-pad" id="about">
      <Reveal><div className="section-kicker"><span>01 — THE ALANKARI POINT OF VIEW</span><span>CREATED WITH INTENTION</span></div></Reveal>
      <div className="intro-grid"><Reveal><h2>Not just an event.<br /><em>A feeling that stays.</em></h2></Reveal><Reveal delay={.12}><div className="intro-text"><p className="lead">The best celebrations are never only seen. They are felt, remembered and retold.</p><p>At ALANKARI EVENTS, we turn your ideas into carefully considered experiences. From the first conversation to the final detail, we bring creativity and coordination together so you can be present in every moment.</p><a href="#contact" className="text-link">A little about your plans <ArrowUpRight size={17} /></a></div></Reveal></div>
      <div className="intro-rule"><span>THOUGHTFUL BY DESIGN</span><span>PERSONAL IN EVERY DETAIL</span><span>SEAMLESS IN EXECUTION</span></div>
    </section>

    <section className="services section-pad" id="services">
      <div className="section-kicker"><span>02 — WHAT WE DO</span><span>ONE TEAM. EVERY DETAIL.</span></div>
      <div className="services-heading"><Reveal><h2>Every occasion<br /><em>has its own rhythm.</em></h2></Reveal><Reveal delay={.12}><p>From the intimate to the extraordinary, we create a clear vision and bring every moving part together.</p></Reveal></div>
      <div className="service-list">{services.map((s, i) => <Reveal key={s.n} delay={i * .06}><button type="button" onClick={() => openService(i)} data-cursor="DISCOVER" className="service-row"><span className="service-no">{s.n}</span><h3>{s.title}</h3><p>{s.copy}</p><span className="service-arrow"><ArrowUpRight /></span></button></Reveal>)}</div>
      <div className="service-foot"><span>THE RIGHT PEOPLE, THE RIGHT DETAILS, THE RIGHT MOMENT.</span><span>ALANKARI / SERVICES</span></div>
    </section>

    <section className="work section-pad" id="work">
      <div className="section-kicker"><span>03 — A FEW MOMENTS</span><span>SELECTED EVENT STYLING</span></div>
      <div className="work-heading"><Reveal><h2>Made to move you.<br /><em>Made to last.</em></h2></Reveal><Reveal delay={.1}><p>A glimpse into the atmosphere, detail and imagination that shape a celebration.</p></Reveal></div>
      <div className="gallery-grid">{gallery.map((item, i) => <Reveal key={item.src} delay={(i % 2) * .08} className={`gallery-item gallery-item-${i + 1}`}><button type="button" onClick={() => openGallery(i)} data-cursor="VIEW" className="gallery-image"><Image src={item.src} alt={item.title} fill sizes="(max-width: 760px) 100vw, 50vw" priority={i < 2} /><span className="gallery-overlay"><span>{item.number} / 06</span><ArrowUpRight /></span></button><div className="gallery-caption"><div><span>{item.type}</span><h3>{item.title}</h3></div><span className="gallery-count">{item.number}</span></div></Reveal>)}</div>
      <div className="gallery-end"><span>THE BEGINNING OF YOUR STORY COULD BE NEXT.</span><a href="#contact">Create something together <ArrowUpRight size={16} /></a></div>
    </section>

    <section className="statement">
      <div className="statement-orbit orbit-one" /><div className="statement-orbit orbit-two" />
      <Reveal><span className="eyebrow">THE ALANKARI PROMISE</span><h2>Thoughtfully planned.<br /><em>Beautifully brought to life.</em></h2><a href="#contact" className="statement-link">LET'S MAKE IT HAPPEN <ArrowUpRight size={17} /></a></Reveal>
    </section>

    <section className="process section-pad">
      <div className="section-kicker"><span>04 — HOW IT COMES TOGETHER</span><span>FROM FIRST THOUGHT TO FINAL MOMENT</span></div>
      <div className="process-grid"><Reveal><h2>A clear plan.<br /><em>A remarkable day.</em></h2><p className="process-intro">Good events feel effortless. Behind that feeling is a team that listens, plans and pays attention.</p></Reveal><div className="process-steps">{[['01','Listen','We begin with your occasion, your ideas and what matters most.'],['02','Imagine','We shape the direction, details and experience around your vision.'],['03','Coordinate','We bring the people, suppliers and moving parts into sync.'],['04','Bring it to life','We take care of the details while you enjoy the moment.']].map(([n,t,c], i) => <Reveal key={n} delay={i * .06}><div className="process-step"><span>{n}</span><div><h3>{t}</h3><p>{c}</p></div><ArrowUpRight size={17} /></div></Reveal>)}</div></div>
    </section>

    <section className="faq section-pad" id="faq">
      <div className="section-kicker"><span>05 — GOOD TO KNOW</span><span>THE LITTLE DETAILS</span></div>
      <div className="faq-grid"><Reveal><h2>A few things<br /><em>you may wonder.</em></h2><p>Have something more specific in mind? Tell us about it.</p><a className="text-link" href="#contact">Ask us directly <ArrowUpRight size={17} /></a></Reveal><div className="faq-list">{faqs.map(([q,a], i) => <div className={`faq-item ${openFaq === i ? 'active' : ''}`} key={q}><button onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{q}</span>{openFaq === i ? <Minus size={18} /> : <Plus size={18} />}</button><AnimatePresence initial={false}>{openFaq === i && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .35 }}><p>{a}</p></motion.div>}</AnimatePresence></div>)}</div></div>
    </section>

    <section className="contact section-pad" id="contact">
      <div className="section-kicker"><span>06 — YOUR TURN</span><span>LET'S BEGIN WITH A HELLO</span></div>
      <div className="contact-grid"><Reveal><span className="eyebrow">HAVE A DATE IN MIND?</span><h2>Let's make<br /><em>it unforgettable.</em></h2><p>Tell us a little about the occasion. We'll take it from there.</p><div className="contact-aside"><span>ALANKARI EVENTS</span><span>EVENT DESIGN · PLANNING · PRODUCTION</span></div></Reveal><Reveal delay={.12}><form className="enquiry-form" onSubmit={submitEnquiry}>
        <div className="form-heading"><span>EVENT ENQUIRY</span><span>01 — START HERE</span></div>
        <label>Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="How should we call you?" /></label>
        <div className="form-two"><label>Phone number<input required type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Your contact number" /></label><label>Event type<select value={form.event} onChange={e => setForm({ ...form, event: e.target.value })}><option>Wedding</option><option>Birthday</option><option>Engagement</option><option>Family celebration</option><option>Corporate event</option><option>Other</option></select></label></div>
        <div className="form-two"><label>Event date<input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} /></label><label>Approx. guests<input value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })} placeholder="e.g. 250" /></label></div>
        <label>Event location<input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="City / venue (if decided)" /></label>
        <label>Tell us a little more<textarea rows={3} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Your ideas, plans, or anything we should know..." /></label>
        <button type="submit" className="submit-button">SEND AN ENQUIRY <ArrowUpRight size={17} /></button>
        {formSent && <p className="form-feedback">Thank you. Thank you. WhatsApp is opening so you can send your enquiry to our team.</p>}
        <p className="form-note">Your details will only be used to respond to this enquiry.</p>
      </form></Reveal></div>
    </section>

    <section className="contact-details section-pad" aria-label="Contact information">
      <div className="section-kicker"><span>07 — FIND US / REACH US</span><span>WE WOULD LOVE TO HEAR FROM YOU</span></div>
      <div className="contact-details-grid">
        <div><span className="eyebrow">ALANKARI EVENTS · CONTACT</span><h2>Every great celebration<br /><em>starts with a conversation.</em></h2><p className="contact-owner">Your event contact: {CONTACT.name}</p></div>
        <div className="contact-detail-list">
          <a href={"https://wa.me/" + CONTACT.whatsapp} target="_blank" rel="noreferrer"><span>WHATSAPP</span><strong>{CONTACT.phone}</strong><ArrowUpRight /></a>
          <a href={"tel:" + CONTACT.phone.replace(/\s/g, "")}><span>CALL</span><strong>{CONTACT.phone}</strong><ArrowUpRight /></a>
          <a href={"mailto:" + CONTACT.email}><span>EMAIL</span><strong>{CONTACT.email}</strong><ArrowUpRight /></a>
          <a href="https://www.google.com/maps/search/?api=1&query=Gajanana+Vyamshala+Hari+Bowli+Road+Hyderabad+500065" target="_blank" rel="noreferrer"><span>OFFICE</span><strong>{CONTACT.address}</strong><ArrowUpRight /></a>
        </div>
      </div>
    </section>
    <footer className="footer">
      <div className="footer-top"><a className="wordmark footer-mark" href="#home"><span className="wordmark-symbol">A<span>.</span></span><span>ALANKARI <i>EVENTS</i></span></a><span>MADE WITH INTENTION. REMEMBERED FOREVER.</span><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={15} /></a></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} ALANKARI EVENTS</span><span>HYDERABAD · INDIA</span><span>EVENT DESIGN / PLANNING / PRODUCTION</span></div>
    </footer>
  </main>;
}
