import {useRef} from 'react';import useGsap,{reveal} from '../hooks/useGsap';import {skills} from '../data/skills';
export default function Skills(){
 const ref=useRef(null);useGsap(ref,g=>{reveal(g,ref.current,'.s-col');},[]);
 return(<section id="skills" ref={ref} className="py-12"><div className="wrap"><span className="label">// SKILLS & EXPERTISE</span>
  <div className="grid gap-5 md:grid-cols-3">{skills.map(({title,icon:I,items,note})=><div key={title} className="s-col card group p-6 transition-colors hover:border-ink/30">
   <span className="grid h-12 w-12 place-items-center rounded-xl bg-neutral-100 transition-colors group-hover:bg-ink group-hover:text-white"><I size={22}/></span>
   <h3 className="mt-4 text-lg font-bold">{title}</h3>
   <ul className="mt-4 space-y-2 text-sm text-mute">{items.map(i=><li key={i} className="flex items-center gap-2.5"><i className="h-1.5 w-1.5 rounded-full bg-accent/70"/>{i}</li>)}</ul>
   {note&&<p className="mt-5 border-t border-line pt-3 text-[11px] text-mute">{note}</p>}</div>)}</div></div></section>);
}
