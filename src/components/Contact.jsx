import {useRef} from 'react';import {Mail,MessageCircle,MapPin,ArrowRight} from 'lucide-react';import useGsap,{reveal} from '../hooks/useGsap';import {contact,socials} from '../data/socialLinks';
export default function Contact(){
 const ref=useRef(null);useGsap(ref,g=>{reveal(g,ref.current,'.c-it');},[]);
 const wa=`https://wa.me/${contact.whatsapp.replace(/\D/g,'')}`;
 const blocks=[{icon:Mail,t:contact.email,s:'Drop me an email',href:`mailto:${contact.email}`},{icon:MessageCircle,t:contact.whatsapp,s:'Chat on WhatsApp',href:wa},{icon:MapPin,t:contact.location,s:'Based in Nepal'}];
 return(<section id="contact" ref={ref} className="py-16"><div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_2fr_auto]">
  <div><span className="label c-it">// CONTACT</span><h2 className="h2 c-it">Let's Work Together<span className="text-accent">.</span></h2><p className="c-it mt-4 max-w-xs text-sm text-mute">Have a project in mind? Let's discuss how we can bring your ideas to life.</p>
   <ul className="c-it mt-5 flex gap-2">{socials.map(({label,icon:I,href})=><li key={label}><a href={href} aria-label={label} target={href.startsWith('http')?'_blank':undefined} rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-line transition hover:bg-ink hover:text-white"><I size={16}/></a></li>)}</ul></div>
  <div className="grid gap-4 sm:grid-cols-3">{blocks.map(({icon:I,t,s,href})=>{const C=href?'a':'div';return <C key={s} href={href} className="c-it card p-5 text-center transition hover:border-ink/30"><I size={20} className="mx-auto"/><p className="mt-3 break-words text-sm font-semibold">{t}</p><p className="mt-1 text-[11px] text-mute">{s}</p></C>})}</div>
  <a href={`mailto:${contact.email}`} className="btn btn-dark c-it">Send Message <ArrowRight size={14}/></a></div></section>);
}
