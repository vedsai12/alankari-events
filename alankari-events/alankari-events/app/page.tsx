'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Plus, Minus, MoveUpRight } from 'lucide-react';

const palette = ['#C62C2C', '#ED2938', '#FF8C01', '#333333', '#000000'];
const CONTACT = { name: 'Sai Teja', phone: '+91 8328312720', whatsapp: '918328312720', email: 'SAITEJA200000000@GMAIL.COM', address: 'Gajanana Vyayamshala, Hari Bowli Road, Hyderabad 500065, Telangana, India' };
const gallery = [
  { src: 'https://images.pexels.com/photos/30215316/pexels-photo-30215316.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'A floral stage for a celebration', type: 'Weddings', number: '01', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/14395559/pexels-photo-14395559.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'Golden columns and marigold colour', type: 'Weddings', number: '02', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/40347752/pexels-photo-40347752.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'Traditional Indian wedding details', type: 'Weddings', number: '03', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/33786314/pexels-photo-33786314.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'A joyful haldi celebration', type: 'Haldi', number: '04', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/38721881/pexels-photo-38721881.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'A ceremony in full bloom', type: 'Weddings', number: '05', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/35872894/pexels-photo-35872894.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'A timeless wedding ritual', type: 'Weddings', number: '06', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/35872915/pexels-photo-35872915.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'A colourful celebration', type: 'Weddings', number: '07', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/39797465/pexels-photo-39797465.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'An outdoor mandap', type: 'Weddings', number: '08', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/35508972/pexels-photo-35508972.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'Marigold moments', type: 'Haldi', number: '09', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/24334945/pexels-photo-24334945.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'A day to remember', type: 'Weddings', number: '10', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/30482895/pexels-photo-30482895.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'An intimate wedding portrait', type: 'Weddings', number: '11', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/36669332/pexels-photo-36669332.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'Greenery and floral styling', type: 'Weddings', number: '12', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/29967503/pexels-photo-29967503.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'An ornate wedding stage', type: 'Weddings', number: '13', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/12432503/pexels-photo-12432503.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'A classic stage setting', type: 'Weddings', number: '14', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/31002035/pexels-photo-31002035.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'Traditional haldi details', type: 'Haldi', number: '15', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/35457633/pexels-photo-35457633.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'A vibrant haldi gathering', type: 'Haldi', number: '16', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/31750735/pexels-photo-31750735.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'Mehendi celebration', type: 'Mehendi', number: '17', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/12343967/pexels-photo-12343967.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'Colourful mehendi decor', type: 'Mehendi', number: '18', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/7802435/pexels-photo-7802435.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'A joyful baby shower', type: 'Social', number: '19', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/35204096/pexels-photo-35204096.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'A softly styled baby shower', type: 'Social', number: '20', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/31307953/pexels-photo-31307953.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'An outdoor reception', type: 'Weddings', number: '21', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/17206145/pexels-photo-17206145.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'Reception room styling', type: 'Weddings', number: '22', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/37302293/pexels-photo-37302293.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'Floral table settings', type: 'Weddings', number: '23', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/33485972/pexels-photo-33485972.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'An elegant wedding stage', type: 'Weddings', number: '24', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/31307957/pexels-photo-31307957.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'Haldi ceremony decor', type: 'Haldi', number: '25', credit: 'Pexels' },
  { src: 'https://images.pexels.com/photos/27940585/pexels-photo-27940585.jpeg?auto=compress&cs=tinysrgb&w=1800', title: 'Red and gold floral stage', type: 'Weddings', number: '26', credit: 'Pexels' },
  { src: '/images/01-traditional-flower-stage.jpg', title: 'A celebration in bloom', type: 'Weddings', number: '27', credit: 'ALANKARI collection' },
  { src: '/images/05-golden-wedding-stage.jpg', title: 'The golden hour', type: 'Weddings', number: '28', credit: 'ALANKARI collection' },
  { src: '/images/10-modern-floral-stage.jpg', title: 'Modern romance', type: 'Weddings', number: '29', credit: 'ALANKARI collection' },
  { src: '/images/04-green-flower-seating.jpg', title: 'A softer kind of statement', type: 'Weddings', number: '30', credit: 'ALANKARI collection' },
  { src: '/images/06-ganesha-puja-setup.jpg', title: 'Rooted in ritual', type: 'Traditional', number: '31', credit: 'ALANKARI collection' },
  { src: '/images/07-white-wedding-stage.jpg', title: 'An elegant beginning', type: 'Weddings', number: '32', credit: 'ALANKARI collection' }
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


export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeExperience, setActiveExperience] = useState<{ title: string; copy: string; eyebrow: string; images: string[]; details: string[] } | null>(null);
  const [musicOn, setMusicOn] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.75);
  const [musicPanelOpen, setMusicPanelOpen] = useState(false);
  const [welcomeVisible, setWelcomeVisible] = useState(true);
  const [entrySequence, setEntrySequence] = useState(false);
  const [entryComplete, setEntryComplete] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { scrollYProgress: pageProgress } = useScroll();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formSent, setFormSent] = useState(false);
  const [formSending, setFormSending] = useState(false);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', event: 'Wedding', date: '', guests: '', location: '', notes: '' });
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);


  const submitEnquiry = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formSending) return;
    setFormSending(true);
    setFormError('');
    try {
      const response = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to send your enquiry. Please try again.');
      setFormSent(true);
      setForm({ name: '', phone: '', event: 'Wedding', date: '', guests: '', location: '', notes: '' });
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally { setFormSending(false); }
  };

  useEffect(() => {
    try { if (window.sessionStorage.getItem('alankari-entered') === 'true') setWelcomeVisible(false); } catch {}
    try {
      const savedVolume = Number(window.localStorage.getItem('alankari-music-volume'));
      const savedEnabled = window.localStorage.getItem('alankari-music-enabled') === 'true';
      if (Number.isFinite(savedVolume) && savedVolume >= 0 && savedVolume <= 1) setMusicVolume(savedVolume);
      if (savedEnabled) setMusicOn(false);
    } catch {}
  }, []);
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = musicVolume;
    try { window.localStorage.setItem('alankari-music-volume', String(musicVolume)); } catch {}
  }, [musicVolume]);
  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    try {
      audio.volume = 0;
      audio.load();
      await audio.play();
      setAudioError(false);
      try { window.localStorage.setItem('alankari-music-enabled', 'true'); } catch {}
      const fade = window.setInterval(() => {
        if (!audioRef.current || audioRef.current.paused) { window.clearInterval(fade); return; }
        const next = Math.min(musicVolume, audio.volume + .025);
        audio.volume = next;
        if (next >= musicVolume) window.clearInterval(fade);
      }, 110);
      return true;
    } catch { setMusicOn(false); setAudioError(true); return false; }
  };
  const enterExperience = async () => {
    if (entrySequence || !welcomeVisible) return;
    setEntrySequence(true);
    try { window.sessionStorage.setItem('alankari-entered', 'true'); } catch {}
    void startMusic();
    window.setTimeout(() => {
      setEntrySequence(false);
      setWelcomeVisible(false);
      setEntryComplete(true);
    }, 3900);
  };
  const retryMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError(false);
    setAudioReady(false);
    try { await startMusic(); } catch { setAudioError(true); setMusicOn(false); }
  };
  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) {
      const fade = window.setInterval(() => {
        if (!audioRef.current) { window.clearInterval(fade); return; }
        audio.volume = Math.max(0, audio.volume - .06);
        if (audio.volume <= .01) {
          window.clearInterval(fade);
          audio.pause();
          audio.volume = musicVolume;
        }
      }, 90);
      setMusicOn(false);
      try { window.localStorage.setItem('alankari-music-enabled', 'false'); } catch {}
      return;
    }
    await startMusic();
  };
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = musicVolume;
  }, [musicVolume]);
  const closeMenu = () => setMenuOpen(false);
  const categories = ['All', ...Array.from(new Set(gallery.map(item => item.type)))];
  const filteredGallery = gallery.filter(item => galleryFilter === 'All' || item.type === galleryFilter);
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
  const openGallery = (index: number) => setLightboxIndex(index);
  useEffect(() => {
    if (!activeExperience) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setActiveExperience(null); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', onKey); };
  }, [activeExperience]);
  return <main className={entryComplete ? 'site-entry-complete' : ''}>

    <AnimatePresence>
      {lightboxIndex !== null && <motion.div className="gallery-lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} role="dialog" aria-modal="true" aria-label="Image gallery">
        <button className="lightbox-close" onClick={()=>setLightboxIndex(null)} aria-label="Close gallery"><X/></button>
        <button className="lightbox-nav lightbox-prev" onClick={()=>setLightboxIndex((lightboxIndex-1+filteredGallery.length)%filteredGallery.length)} aria-label="Previous image"><ArrowRight/></button>
        <figure><div className="lightbox-photo"><Image src={filteredGallery[lightboxIndex].src} alt={filteredGallery[lightboxIndex].title} fill unoptimized sizes="90vw" /></div><figcaption><span>{filteredGallery[lightboxIndex].type} / {filteredGallery[lightboxIndex].number}</span><strong>{filteredGallery[lightboxIndex].title}</strong><small>Photography: {filteredGallery[lightboxIndex].credit}</small></figcaption></figure>
        <button className="lightbox-nav lightbox-next" onClick={()=>setLightboxIndex((lightboxIndex+1)%filteredGallery.length)} aria-label="Next image"><ArrowRight/></button>
      </motion.div>}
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
    <audio ref={audioRef} loop preload="none" aria-label="ALANKARI cinematic instrumental soundtrack" onCanPlay={() => { setAudioReady(true); setAudioError(false); }} onPlaying={() => { setMusicOn(true); setAudioError(false); }} onPause={() => setMusicOn(false)} onError={() => { setAudioError(true); setAudioReady(false); setMusicOn(false); }} onEnded={() => setMusicOn(false)}><source src="https://upload.wikimedia.org/wikipedia/commons/d/d0/Scott_Buckley_-_Sleep_%28piano-only_mix%29.oga" type="audio/ogg"/><source src="https://www.scottbuckley.com.au/library/wp-content/uploads/2019/08/sb_sleep_pianoonly.mp3" type="audio/mpeg"/></audio>
    <div className="music-dock" aria-label="Background music">
      {musicPanelOpen && <div className="music-control music-player" aria-label="Music controls">
        <div className="music-player-title"><span className={musicOn ? 'music-bars is-playing' : 'music-bars'}><i/><i/><i/><i/></span><div><strong>ALANKARI AMBIENCE</strong><small>{audioError ? 'AUDIO COULD NOT LOAD' : musicOn ? 'NOW PLAYING · SLEEP' : audioReady ? 'READY TO PLAY' : 'PIANO · AMBIENT STRINGS'}</small></div></div>
        <div className="music-player-controls"><button type="button" onClick={toggleMusic} aria-label={musicOn ? 'Pause music' : 'Play music'}>{musicOn ? 'Ⅱ' : '▶'}</button><button type="button" onClick={() => setMusicVolume(musicVolume > 0 ? 0 : .75)} aria-label={musicVolume > 0 ? 'Mute music' : 'Unmute music'}>{musicVolume > 0 ? '◖' : '×'}</button><label className="music-volume"><span>VOL</span><input aria-label="Music volume" type="range" min="0" max="1" step=".01" value={musicVolume} onChange={e => setMusicVolume(Number(e.target.value))}/><b>{Math.round(musicVolume*100)}%</b></label></div>
        {audioError && <button className="music-retry" type="button" onClick={retryMusic}>RETRY AUDIO</button>}
      </div>}
      <button className={`music-side-tab ${musicOn ? 'is-playing' : ''}`} type="button" onClick={() => setMusicPanelOpen(!musicPanelOpen)} aria-label={musicPanelOpen ? 'Close music controls' : 'Open music controls'} aria-expanded={musicPanelOpen}>
        <span className="music-side-icon">{musicOn ? 'Ⅱ' : '♫'}</span><span className="music-side-label">SOUND</span>
      </button>
    </div>
    <AnimatePresence>
      {welcomeVisible && <motion.div className={`welcome-screen ${entrySequence ? 'is-entering' : ''}`} initial={{opacity:1}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.8,ease:[.22,1,.36,1]}}>
        <div className="welcome-backdrop"><Image src={gallery[0].src} alt="Luxury floral wedding stage" fill priority unoptimized sizes="100vw"/></div>
        <div className="welcome-shade"/>
        <div className="welcome-particles" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
        <div className="welcome-top"><span>EVENT DESIGN · PLANNING · PRODUCTION</span><span>HYDERABAD · INDIA / INTERNATIONAL ENQUIRIES</span></div>
        <div className="welcome-content"><motion.span className="welcome-brand" initial={{opacity:0,y:24,letterSpacing:'.5em'}} animate={{opacity:1,y:0,letterSpacing:'.24em'}} transition={{duration:1.2,delay:.2}}>ALANKARI <i>EVENTS</i></motion.span><motion.div className="welcome-rule" initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:1,delay:.55}}/><motion.p className="welcome-kicker" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.65,duration:.8}}>A WORLD OF THOUGHTFULLY DESIGNED CELEBRATIONS</motion.p><motion.h1 initial={{opacity:0,y:45,filter:'blur(10px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{duration:1.2,delay:.8,ease:[.22,1,.36,1]}}>WHERE EVERY CELEBRATION<br/><em>BECOMES A MASTERPIECE.</em></motion.h1><motion.p className="welcome-subtitle" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:1.1}}>Discover extraordinary celebrations, thoughtfully designed to create unforgettable memories.</motion.p><motion.button className="welcome-enter" onClick={enterExperience} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:1.35}}><span>{entrySequence ? 'WELCOME TO ALANKARI' : 'ENTER THE EXPERIENCE'}</span><ArrowUpRight size={18}/></motion.button><motion.span className="welcome-explore" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.8,duration:1}}>EXPLORE ALANKARI <span>↓</span></motion.span></div>
        <div className="welcome-bottom"><span>DESIGNED TO BE REMEMBERED</span><span>SCROLL IS NOT REQUIRED · ENTER WITH ONE CLICK</span></div>
        <AnimatePresence>{entrySequence && <motion.div className="entry-cinema" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.35}} aria-hidden="true">
          <motion.div className="entry-portal" initial={{scale:0,opacity:.9}} animate={{scale:3.8,opacity:0}} transition={{duration:2.2,ease:[.16,1,.3,1]}}/>
          <motion.div className="entry-flare" initial={{scaleX:0,opacity:0}} animate={{scaleX:1,opacity:[0,.9,0]}} transition={{duration:1.4,delay:.45,ease:[.22,1,.36,1]}}/>
          <motion.div className="entry-brand-lockup" initial={{opacity:0,y:35,filter:'blur(12px)',letterSpacing:'.65em'}} animate={{opacity:[0,1,1,0],y:[35,0,0,-28],filter:['blur(12px)','blur(0px)','blur(0px)','blur(5px)'],letterSpacing:['.65em','.28em','.28em','.38em']}} transition={{duration:3.25,times:[0,.25,.76,1],ease:[.22,1,.36,1]}}>
            <strong>ALANKARI <i>EVENTS</i></strong><span>WHERE EVERY CELEBRATION BECOMES A MASTERPIECE.</span>
          </motion.div>
          <div className="entry-light-trails"><i/><i/><i/><i/></div><div className="entry-grain"/>
        </motion.div>}</AnimatePresence>
      </motion.div>}
    </AnimatePresence>
    <div className="topline"><span>EVENT DESIGN · PLANNING · PRODUCTION</span><span>HYDERABAD · INDIA / INTERNATIONAL ENQUIRIES</span></div>
    <header className="nav-wrap">
      <a className="wordmark" href="#home" aria-label="Alankari Events home"><span className="wordmark-symbol">A<span>.</span></span><span>ALANKARI <i>EVENTS</i></span></a>
      <nav className="desktop-nav"><a href="#about">Our approach</a><a href="#services">What we do</a><a href="#work">Selected work</a><a href="#contact">Contact</a></nav>
      <a className="nav-cta" href="#contact">Plan your event <ArrowUpRight size={15} /></a>
      <button className="menu-toggle" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu /></button>
    </header>
    <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><button className="menu-close" onClick={closeMenu} aria-label="Close menu"><X /></button><span className="eyebrow">ALANKARI EVENTS</span>{[['Our approach','#about'],['What we do','#services'],['Selected work','#work'],['FAQs','#faq'],['Contact','#contact']].map(([t,h]) => <a key={h} href={h} onClick={closeMenu}>{t}<ArrowUpRight /></a>)}</motion.div>}</AnimatePresence>

    <section className="hero" id="home" ref={heroRef}><div className="hero-photo" aria-hidden="true"><Image src={gallery[22].src} alt="" fill unoptimized priority sizes="100vw" /></div>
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
      <div className="service-list">{services.map((s, i) => <Reveal key={s.n} delay={i * .06}><button type="button" onClick={() => openService(i)} data-cursor="DISCOVER" className="service-row"><span className="service-no">{s.n}</span><span className="service-thumb"><Image src={gallery[i===0?7:i===1?18:i===2?21:22].src} alt="" fill unoptimized sizes="180px" /></span><h3>{s.title}</h3><p>{s.copy}</p><span className="service-arrow"><ArrowUpRight /></span></button></Reveal>)}</div>
      <div className="service-foot"><span>THE RIGHT PEOPLE, THE RIGHT DETAILS, THE RIGHT MOMENT.</span><span>ALANKARI / SERVICES</span></div>
    </section>

    <section className="work section-pad" id="work">
      <div className="section-kicker"><span>03 — A FEW MOMENTS</span><span>SELECTED EVENT STYLING</span></div>
      <div className="work-heading"><Reveal><h2>Made to move you.<br /><em>Made to last.</em></h2></Reveal><Reveal delay={.1}><p>A glimpse into the atmosphere, detail and imagination that shape a celebration.</p></Reveal></div>
      <div className="gallery-filters" role="group" aria-label="Filter gallery">{categories.map(category => <button key={category} type="button" className={galleryFilter === category ? 'is-active' : ''} onClick={() => setGalleryFilter(category)}>{category}</button>)}</div><div className="gallery-grid">{filteredGallery.map((item, i) => <Reveal key={item.src} delay={(i % 3) * .045} className={`gallery-item gallery-item-${i + 1}`}><button type="button" onClick={() => openGallery(i)} className="gallery-image"><Image src={item.src} alt={item.title} fill unoptimized sizes="(max-width: 760px) 100vw, 33vw" loading="lazy" /><span className="gallery-overlay"><span>{item.number} / 32</span><ArrowUpRight /></span></button><div className="gallery-caption"><div><span>{item.type}</span><h3>{item.title}</h3></div><span className="gallery-count">{item.number}</span></div></Reveal>)}</div>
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
        <button type="submit" className="submit-button" disabled={formSending}>{formSending ? "SENDING ENQUIRY..." : "SEND AN ENQUIRY"} <ArrowUpRight size={17} /></button>
        {formSent && <p className="form-feedback">Thank you! Your enquiry has been sent to ALANKARI EVENTS. Our team will contact you shortly.</p>}{formError && <p className="form-feedback" role="alert">{formError}</p>}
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
