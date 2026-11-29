export default function Footer(){
 const l=['Home','Projects','About','Contact'];
 return(<footer className="border-t border-line bg-neutral-50"><div className="wrap flex flex-col items-center gap-4 py-6 text-xs text-mute md:flex-row md:justify-between">
  <p><strong className="mr-3 text-sm text-ink">NGEMA</strong>© 2026 NGEMA. All rights reserved.</p>
  <nav aria-label="Footer" className="flex gap-6">{l.map(x=><a key={x} href={`#${x.toLowerCase()}`} className="transition hover:text-ink">{x}</a>)}</nav><p>Built with passion.</p></div></footer>);
}
