import {useRef} from 'react';import {ArrowRight,ArrowUpRight} from 'lucide-react';import useGsap,{reveal} from '../hooks/useGsap';import Img from './Img';
export default function About(){
 const ref=useRef(null);useGsap(ref,g=>{reveal(g,ref.current,'.a-it');},[]);
 return(<section id="about" ref={ref} className="py-12"><div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
  <div className="a-it relative aspect-[16/10] overflow-hidden rounded-3xl bg-ink"><Img src="/images/about-visual.png" alt="Abstract black and white visual" label="Add /images/about-visual.png" className="h-full w-full object-cover"/>
   <p className="absolute bottom-5 left-5 flex w-[calc(100%-2.5rem)] items-center justify-between text-sm text-white">Dream. Build. Innovate.<ArrowUpRight size={16}/></p></div>
  <div><span className="label a-it">// ABOUT ME</span><h2 className="h2 a-it">Turning Ideas Into Digital Reality<span className="text-accent">.</span></h2>
   <p className="a-it mt-5 max-w-lg leading-relaxed text-mute">I'm Ngema, an independent developer from Nepal, focused on web development, AI & automation, and building products that make life easier.</p>
   <a href="#contact" className="btn btn-line a-it mt-7 !min-h-[44px] text-xs">Know More About Me <ArrowRight size={14}/></a></div></div></section>);
}
