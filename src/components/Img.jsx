import {useState} from 'react';import {ImageIcon} from 'lucide-react';
export default function Img({src,alt,className='',eager=false,label}){
 const [bad,setBad]=useState(false);
 if(bad)return <div role="img" aria-label={alt} className={`${className} flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-neutral-100 to-neutral-200 text-mute text-xs`}><ImageIcon size={22}/><span>{label||src}</span></div>;
 return <img src={src} alt={alt} loading={eager?'eager':'lazy'} decoding="async" onError={()=>setBad(true)} className={className}/>;
}
