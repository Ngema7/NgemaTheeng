import {useRef,useState} from 'react';import {Menu,X,ArrowRight} from 'lucide-react';import useGsap from '../hooks/useGsap';
const links=['Home','Projects','Skills','About','Services','Contact'];
export default function Navbar(){
 const ref=useRef(null);const [open,setOpen]=useState(false);
 useGsap(ref,g=>g.from(ref.current,{y:-40,opacity:0,duration:.8,ease:'power3.out'}),[]);
 return(<header ref={ref} className="sticky top-0 z-50 border-b border-line/70 bg-white/85 backdrop-blur">
 <div className="wrap flex h-[72px] items-center justify-between">
  <a href="#home" className="flex items-center gap-3 font-bold tracking-wide text-sm"><span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-white text-lg font-extrabold">N</span>NGEMA THEENG</a>
  <nav aria-label="Primary" className="hidden lg:flex gap-9 text-[13px] text-mute">{links.map((l,i)=><a key={l} href={`#${l.toLowerCase()}`} className={`relative py-2 transition-colors hover:text-ink ${i===0?'text-ink font-semibold':''}`}>{l}</a>)}</nav>
  <div className="flex items-center gap-2">
   <a href="#contact" className="btn btn-dark !min-h-[40px] !px-5 text-xs hidden sm:inline-flex">Let's Talk <ArrowRight size={14}/></a>
   <button aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)} className="lg:hidden grid h-11 w-11 place-items-center rounded-full border border-line">{open?<X size={20}/>:<Menu size={20}/>}</button>
  </div></div>
 <div className={`lg:hidden grid overflow-hidden transition-[grid-template-rows] duration-500 ${open?'grid-rows-[1fr]':'grid-rows-[0fr]'}`}><nav className="min-h-0"><ul className="wrap pb-6 pt-2">
  {links.map(l=><li key={l}><a onClick={()=>setOpen(false)} href={`#${l.toLowerCase()}`} className="block border-b border-line py-4 text-2xl font-bold tracking-tight">{l}</a></li>)}
  <li className="pt-5"><a onClick={()=>setOpen(false)} href="#contact" className="btn btn-dark w-full">Let's Talk</a></li></ul></nav></div>
 </header>);
}
