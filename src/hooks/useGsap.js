import {useLayoutEffect} from 'react';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Runs fn(gsap, ScrollTrigger) inside a gsap.context scoped to ref; cleans up on unmount.
export default function useGsap(ref,fn,deps=[]){
 useLayoutEffect(()=>{if(reduced())return;const ctx=gsap.context(()=>fn(gsap,ScrollTrigger),ref);return()=>ctx.revert();},deps);
}
// Scroll reveal helper: children matching selector fade up when section enters.
export const reveal=(g,trigger,sel)=>g.from(sel,{y:28,opacity:0,duration:.8,ease:'power3.out',stagger:.12,scrollTrigger:{trigger,start:'top 80%',once:true}});
