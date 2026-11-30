import {useRef} from 'react';import {ArrowRight,ArrowUpRight} from 'lucide-react';import useGsap,{reveal} from '../hooks/useGsap';import Img from './Img';
export default function About(){
 const ref=useRef(null);useGsap(ref,g=>{reveal(g,ref.current,'.a-it');},[]);
 return(<section id="about" ref={ref} className="py-12"><div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
  <div className="a-it group relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[2rem] bg-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,.10)] lg:mx-0 lg:max-h-[600px] lg:max-w-[480px]">
   <Img src="/images/about-visual.png" alt="Ngema working on his laptop" label="Add /images/about-visual.png" className="h-full w-full object-cover object-[50%_38%] grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"/>
   <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/75 via-black/25 to-transparent"/>
   <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-medium text-ink backdrop-blur"><i className="h-2 w-2 rounded-full bg-green-500"/>Based in Nepal</span>
   <p className="absolute bottom-5 left-5 flex w-[calc(100%-2.5rem)] items-center justify-between text-sm font-medium text-white">Dream. Build. Innovate.<span className="grid h-8 w-8 place-items-center rounded-full bg-white/20 backdrop-blur"><ArrowUpRight size={15}/></span></p></div>
  <div><span className="label a-it">// ABOUT ME</span><h2 className="h2 a-it">Turning Ideas Into Digital Reality<span className="text-accent">.</span></h2>
   <p className="a-it mt-5 max-w-lg leading-relaxed text-mute">I'm Ngema, an independent developer from Nepal, focused on web development, AI & automation, and building products that make life easier.</p>
   <a href="#contact" className="btn btn-line a-it mt-7 !min-h-[44px] text-xs">Know More About Me <ArrowRight size={14}/></a></div></div></section>);
}