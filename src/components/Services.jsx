import {useRef} from 'react';import {ArrowRight} from 'lucide-react';import useGsap from '../hooks/useGsap';import {services} from '../data/services';
export default function Services(){
 const ref=useRef(null);
 useGsap(ref,g=>{
  g.fromTo('.v-it',{opacity:0,y:24},{opacity:1,y:0,duration:.7,stagger:.08,ease:'power3.out',immediateRender:false,scrollTrigger:{trigger:ref.current,start:'top 90%',once:true}});
 },[]);
 return(<section id="services" ref={ref} className="py-16"><div className="wrap grid items-center gap-10 lg:grid-cols-[0.9fr_3fr]">
  <div>
   <span className="label v-it">// SERVICES</span>
   <h2 className="h2 v-it">What I Do<span className="text-accent">.</span></h2>
   <p className="v-it mt-4 max-w-xs text-sm leading-snug text-mute">From websites to AI-powered solutions, I help turn ideas into powerful digital products.</p>
   <a href="#contact" className="v-it mt-6 inline-flex items-center gap-2 border-b border-ink pb-0.5 text-xs font-semibold">Explore Services <ArrowRight size={13}/></a>
  </div>
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
   {services.map(({title,icon:I,text},i)=>
    <div key={title} className="v-it flex min-h-[170px] flex-col rounded-3xl border border-neutral-200 bg-white/70 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-ink/30 hover:shadow-[0_16px_40px_rgba(0,0,0,.06)]">
     <span className={`grid h-11 w-11 place-items-center rounded-xl ${i%2?'bg-neutral-100':'bg-transparent'}`}><I size={22} strokeWidth={2}/></span>
     <h3 className="mt-6 text-[15px] font-bold">{title}</h3>
     <p className="mt-1.5 max-w-[11rem] text-[13px] leading-snug text-mute">{text}</p>
    </div>)}
  </div>
 </div></section>);
}