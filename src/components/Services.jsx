import {ArrowRight} from 'lucide-react';import {services,servicesIntro} from '../data/services';
export default function Services(){
 return(<section id="services" className="py-16"><div className="wrap grid items-center gap-10 lg:grid-cols-[0.9fr_3fr]">
  <div>
   <span className="label">// SERVICES</span>
   <h2 className="h2">What I Do<span className="text-accent">.</span></h2>
   <p className="mt-4 max-w-xs text-sm leading-snug text-mute">{servicesIntro}</p>
   <a href="#contact" className="mt-6 inline-flex items-center gap-2 border-b border-ink pb-0.5 text-xs font-semibold">Explore Services <ArrowRight size={13}/></a>
  </div>
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
   {services.map(({no,title,icon:I,text},i)=>
    <div key={no} className="flex min-h-[200px] flex-col rounded-[2rem] border border-neutral-200 bg-white/70 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-ink/30 hover:shadow-[0_16px_40px_rgba(0,0,0,.06)]">
     <span className={`grid h-11 w-11 place-items-center rounded-xl ${i%2?'bg-neutral-100':'bg-transparent'}`}><I size={22} strokeWidth={1.75}/></span>
     <h3 className="mt-8 text-[17px] font-bold leading-tight">{title}</h3>
     <p className="mt-2 text-[13px] leading-snug text-mute">{text}</p>
    </div>)}
  </div>
 </div></section>);
}