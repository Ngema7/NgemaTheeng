import {useState} from 'react';import {ArrowUpRight} from 'lucide-react';
export default function ProjectCard({p}){
 const [loaded,setLoaded]=useState(false);
 const host=p.url.replace(/^https?:\/\//,'').replace(/\/$/,'');
 return(<article className="p-card card group overflow-hidden p-2 transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,.07)]">
  <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} live site`} className="block">
   <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
    <div className="flex items-center gap-3 border-b border-neutral-200 bg-white px-3 py-2">
     <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-neutral-300"/><i className="h-2.5 w-2.5 rounded-full bg-neutral-300"/><i className="h-2.5 w-2.5 rounded-full bg-neutral-300"/></span>
     <span className="truncate text-[11px] text-mute">{host}</span>
    </div>
    <div className="relative aspect-[16/10] w-full overflow-hidden">
     {!loaded&&<div className="absolute inset-0 grid place-items-center text-xs text-mute animate-pulse">Loading preview…</div>}
     <iframe src={p.url} title={`${p.name} preview`} loading="lazy" tabIndex={-1} scrolling="no" onLoad={()=>setLoaded(true)} className="pointer-events-none absolute left-0 top-0 h-[400%] w-[400%] origin-top-left scale-[0.25] border-0 bg-white"/>
     <div className="absolute inset-0 grid place-items-center bg-black/0 opacity-0 transition duration-300 group-hover:bg-black/40 group-hover:opacity-100"><span className="rounded-full bg-white px-4 py-2 text-xs font-semibold">Open Live Demo ↗</span></div>
    </div>
   </div>
   <div className="px-3 pb-3 pt-4"><h3 className="flex items-center gap-1.5 font-bold">{p.name}<ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></h3>
    <p className="text-xs text-mute">{p.category}</p><p className="mt-3 text-[13px] leading-snug text-mute">{p.description}</p>
    <ul className="mt-4 flex flex-wrap gap-2">{p.tags.map(t=><li key={t} className="rounded-lg bg-neutral-100 px-3 py-1 text-[11px]">{t}</li>)}</ul></div></a></article>);
}