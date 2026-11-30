import {useRef} from 'react';import {Download,ArrowRight,ArrowUpRight} from 'lucide-react';import useGsap from '../hooks/useGsap';import Img from './Img';import {socials} from '../data/socialLinks';
export default function Hero(){
 const ref=useRef(null);
 useGsap(ref,g=>{const t=g.timeline({defaults:{ease:'power3.out'}});
  t.from('.h-badge',{opacity:0,y:12,duration:.5}).from('.h-line',{yPercent:110,duration:.9,stagger:.12},'-=.2')
   .from('.h-desc,.h-cta,.h-soc',{opacity:0,y:20,duration:.7,stagger:.1},'-=.5')
   .from('.h-img',{clipPath:'inset(0 0 100% 0)',duration:1.1,ease:'power4.out'},0.2).from('.h-card',{opacity:0,y:20,duration:.6},'-=.4');
  g.to('.h-orbit',{rotation:360,duration:60,repeat:-1,ease:'none'});g.to('.h-star',{y:-8,duration:2.5,repeat:-1,yoyo:true,ease:'sine.inOut'});},[]);
 return(<section id="home" ref={ref} className="relative overflow-hidden"><div className="wrap grid items-center gap-6 pt-10 lg:grid-cols-[1.15fr_1fr] lg:pt-16">
  <div className="relative z-10 order-2 lg:order-1">
   <span className="h-badge inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1.5 text-xs text-mute"><i className="h-2 w-2 rounded-full bg-green-500"/>Available for Freelance</span>
   <h1 className="mt-5 font-extrabold tracking-[-0.055em] leading-[0.92] text-[clamp(2.9rem,9.5vw,6.2rem)]" aria-label="Building Digital Experiences.">
    <span className="block overflow-hidden pb-1"><span className="h-line block">Building</span></span>
    <span className="block overflow-hidden pb-2"><span className="h-line block">Digital Experiences<span className="text-accent">.</span></span></span></h1>
   <p className="h-desc mt-6 max-w-[34rem] text-lg leading-snug text-mute">I'm Ngema — a passionate developer crafting modern web experiences, exploring AI & automation, and building for the future.</p>
   <div className="h-cta mt-8 flex flex-wrap items-center gap-4">
    <a href="#projects" className="btn btn-dark">View My Work <ArrowRight size={16}/></a>
    <a href="/Ngema-Resume.pdf" download="Ngema's Resume.pdf" className="inline-flex items-center gap-3 text-sm font-semibold min-h-[48px]"><span className="grid h-12 w-12 place-items-center rounded-full border border-ink/20"><Download size={16}/></span>Download CV</a></div>
   <ul className="h-soc mt-8 flex gap-3 border-b border-line pb-4 w-fit pr-10">{socials.map(({label,icon:I,href})=><li key={label}><a href={href} aria-label={label} target={href.startsWith('http')?'_blank':undefined} rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full transition hover:bg-neutral-100"><I size={18}/></a></li>)}</ul>
  </div>
  <div className="relative order-1 mx-auto w-full max-w-[460px] lg:order-2 lg:max-w-none">
   <div className="h-orbit absolute -left-[6%] top-[14%] h-[70%] w-[112%] -rotate-[18deg] rounded-[50%] border border-neutral-300/70" aria-hidden/>
   <svg className="h-star absolute right-2 top-[22%] z-10" width="34" height="34" viewBox="0 0 24 24" aria-hidden><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="#111"/></svg>
   <div className="h-img relative aspect-[4/5] max-h-[560px] w-full [mask-image:linear-gradient(#000_75%,transparent)]"><Img eager src="/images/hero-portrait.png" alt="Portrait of Ngema" label="Add /images/hero-portrait.png" className="h-full w-full object-cover object-top grayscale"/></div>
   <a href="#about" className="h-card absolute bottom-[14%] right-0 z-10 flex items-center gap-8 rounded-2xl bg-white px-5 py-3 shadow-[0_10px_40px_rgba(0,0,0,.08)]"><div><p className="flex items-center gap-2 text-sm font-semibold"><i className="h-2 w-2 rounded-full bg-neutral-400"/>Ngema</p><p className="flex items-center gap-2 text-[11px] text-mute"><i className="h-2 w-2 rounded-full bg-green-500"/>Independent Developer</p></div><ArrowUpRight size={14}/></a>
  </div></div></section>);
}