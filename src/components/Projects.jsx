import {useRef} from 'react';import {ArrowRight} from 'lucide-react';import useGsap,{reveal} from '../hooks/useGsap';import ProjectCard from './ProjectCard';import {projects} from '../data/projects';
export default function Projects(){
 const ref=useRef(null);useGsap(ref,g=>{reveal(g,ref.current,'.p-intro>*');reveal(g,ref.current,'.p-card');},[]);
 return(<section id="projects" ref={ref} className="py-16 sm:py-20"><div className="wrap grid gap-10 lg:grid-cols-[0.8fr_3fr]">
  <div className="p-intro self-center"><span className="label">// MY WORK</span><h2 className="h2">Selected Projects<span className="text-accent">.</span></h2>
   <p className="mt-5 max-w-xs text-sm leading-relaxed text-mute">A collection of projects that showcase my skills and passion for creating impactful solutions.</p>
   <a href="#projects" className="mt-6 inline-flex items-center gap-2 border-b border-ink pb-0.5 text-sm font-semibold">Explore All Projects <ArrowRight size={14}/></a></div>
  <div className="grid gap-5 md:grid-cols-3">{projects.map(p=><ProjectCard key={p.name} p={p}/>)}</div></div></section>);
}
