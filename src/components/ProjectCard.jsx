import {ArrowUpRight} from 'lucide-react';import Img from './Img';
export default function ProjectCard({p}){
 return(<article className="p-card card group overflow-hidden p-2 transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,.07)]">
  <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} live site`} className="block">
   <div className="aspect-[16/10] overflow-hidden rounded-2xl"><Img src={p.image} alt={`${p.name} website preview`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"/></div>
   <div className="px-3 pb-3 pt-4"><h3 className="flex items-center gap-1.5 font-bold">{p.name}<ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></h3>
    <p className="text-xs text-mute">{p.category}</p><p className="mt-3 text-[13px] leading-snug text-mute">{p.description}</p>
    <ul className="mt-4 flex flex-wrap gap-2">{p.tags.map(t=><li key={t} className="rounded-lg bg-neutral-100 px-3 py-1 text-[11px]">{t}</li>)}</ul></div></a></article>);
}
