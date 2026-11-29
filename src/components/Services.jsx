import {useRef} from 'react';import useGsap,{reveal} from '../hooks/useGsap';import {services} from '../data/services';
export default function Services(){
 const ref=useRef(null);useGsap(ref,g=>{reveal(g,ref.current,'.v-it');},[]);
 return(<section id="services" ref={ref} className="py-16"><div className="wrap grid gap-10 lg:grid-cols-[0.9fr_3fr]">
  <div><span className="label v-it">// SERVICES</span><h2 className="h2 v-it">What I Do<span className="text-accent">.</span></h2><p className="v-it mt-4 max-w-xs text-sm text-mute">From websites to AI-powered solutions, I help turn ideas into powerful digital products.</p></div>
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{services.map(({title,icon:I,text})=><div key={title} className="v-it card p-6 transition duration-300 hover:-translate-y-1.5 hover:border-ink/30 hover:shadow-[0_16px_40px_rgba(0,0,0,.06)]">
   <span className="grid h-11 w-11 place-items-center rounded-xl bg-neutral-100"><I size={20}/></span><h3 className="mt-8 font-bold">{title}</h3><p className="mt-2 text-sm leading-snug text-mute">{text}</p></div>)}</div></div></section>);
}
