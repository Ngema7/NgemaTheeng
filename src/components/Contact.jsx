import {Mail,MessageCircle,MapPin,ArrowRight} from 'lucide-react';import {contact} from '../data/socialLinks';
export default function Contact(){
 const wa=`https://wa.me/${contact.whatsapp.replace(/\D/g,'')}`;
 const blocks=[
  {icon:Mail,t:contact.email,s:'Drop me an email',href:`mailto:${contact.email}`},
  {icon:MessageCircle,t:contact.whatsapp,s:'Chat on WhatsApp',href:wa,ext:true},
  {icon:MapPin,t:contact.location,s:'Based in Nepal'}];
 return(<section id="contact" className="relative overflow-hidden py-14">
  <svg className="pointer-events-none absolute -bottom-6 right-0 hidden h-[230px] w-[300px] lg:block" viewBox="0 0 300 230" aria-hidden>
   <defs>
    <linearGradient id="rbA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f4f4"/><stop offset=".3" stopColor="#2a2a2a"/><stop offset=".65" stopColor="#000"/><stop offset="1" stopColor="#6b6b6b"/></linearGradient>
    <linearGradient id="rbB" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8e8e8"/><stop offset=".35" stopColor="#111"/><stop offset="1" stopColor="#000"/></linearGradient>
   </defs>
   <ellipse cx="215" cy="150" rx="120" ry="62" transform="rotate(-38 215 150)" fill="none" stroke="url(#rbA)" strokeWidth="26"/>
   <ellipse cx="260" cy="175" rx="105" ry="52" transform="rotate(-32 260 175)" fill="none" stroke="url(#rbB)" strokeWidth="22"/>
  </svg>
  <div className="wrap relative grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_auto_minmax(0,2.4fr)_auto] lg:gap-8 xl:pr-56">
   <div>
    <span className="label">// CONTACT</span>
    <h2 className="h2">Let's Work Together<span className="text-accent">.</span></h2>
    <p className="mt-4 max-w-xs text-sm leading-snug text-mute">Have a project in mind? Let's discuss how we can bring your ideas to life.</p>
   </div>
   <div className="hidden h-28 w-px bg-ink/70 lg:block" aria-hidden/>
   <div className="grid gap-8 sm:grid-cols-3 sm:gap-4">
    {blocks.map(({icon:I,t,s,href,ext})=>{
     const C=href?'a':'div';
     const extra=ext?{target:'_blank',rel:'noreferrer'}:{};
     return <C key={s} href={href} {...extra} className="text-center transition hover:opacity-70">
      <I size={20} className="mx-auto"/>
      <p className="mt-4 break-words text-sm font-bold">{t}</p>
      <p className="mt-1.5 text-[11px] text-mute">{s}</p>
     </C>})}
   </div>
   <a href={`mailto:${contact.email}`} className="btn btn-dark justify-self-start lg:justify-self-end">Send Message <ArrowRight size={14}/></a>
  </div>
 </section>);
}