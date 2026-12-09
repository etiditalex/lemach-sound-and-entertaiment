"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { contact } from "./contact";

const links = [["Home","home"],["About us","about"],["Services","services"],["Our team","team"],["Gallery","gallery"],["Contact us","contact"]];
export function Navigation(){
  const [open,setOpen]=useState(false);
  return <header><nav aria-label="Main navigation"><a href="#home" className="brand"><Image src="/media/lemach-logo.jpg" width={1600} height={575} sizes="(max-width: 700px) 145px, 180px" alt="Lemach Sounds and Entertainment home" priority/></a><button className="menu" aria-controls="navlinks" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button><div id="navlinks" className={open?"links open":"links"} onKeyDown={e=>{if(e.key==="Escape")setOpen(false)}}>{links.map(([label,id])=><a key={id} href={"#"+id} onClick={()=>setOpen(false)}>{label}</a>)}</div><div className="quick"><a href={contact.tel} aria-label="Call Lemach">☎</a><a href={contact.whatsapp} aria-label="Chat on WhatsApp">WA</a></div></nav></header>
}

const services=[["Full-day Corporate Events","corporate"],["Sound Systems & Technicians","truck-services.jpg"],["Wedding Sound & DJ Services","hero"],["Private Celebrations","corporate"]];
function mediaPath(file: string) {
  return "/media/" + (file.includes(".") ? file : file + ".png");
}

function Photo({file,label}:{file:string;label:string}){
  return <Image src={mediaPath(file)} width={600} height={400} sizes="(max-width: 700px) 86vw, 300px" alt={label}/>
}
export function Services(){
  const [start,setStart]=useState(0);
  const touch=useRef<[number,number]|null>(null);
  const move=(n:number)=>setStart(i=>(i+n+services.length)%services.length);
  return <section id="services" className="pad"><h2>What We Do</h2><p className="intro">At Lemach Sounds and Entertainment, we offer professional audio and entertainment<br className="desktop"/> services tailored to your event. Explore our services:</p><div className="rail wrap" role="region" tabIndex={0} onKeyDown={e=>{if(e.key==="ArrowRight" || e.key==="ArrowLeft"){e.preventDefault();move(e.key==="ArrowRight"?1:-1)}}} aria-roledescription="carousel" aria-label="Services" onTouchStart={e=>{touch.current=[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd={e=>{if(!touch.current)return; const dx=e.changedTouches[0].clientX-touch.current[0],dy=e.changedTouches[0].clientY-touch.current[1];if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1);touch.current=null}}>
  <button className="prev" aria-label="Previous service" onClick={()=>move(-1)}>‹</button><div className="cards" aria-live="polite">{[0,1,2].map(n=>{const [label,file]=services[(n+start)%services.length];return <figure key={label}><Photo file={file} label={label}/><figcaption>{label}</figcaption></figure>})}</div><button className="next" aria-label="Next service" onClick={()=>move(1)}>›</button></div><div className="dots">{services.map(([s],i)=><button key={s} onClick={()=>setStart(i)} aria-label={"Show "+s} aria-pressed={start===i}/>)}</div></section>
}
export function Mission(){
  const section=useRef<HTMLElement>(null);
  useEffect(()=>{
    const el=section.current!;const motion=matchMedia("(min-width: 701px) and (prefers-reduced-motion: no-preference)");
    let frame=0;
    function draw(){frame=0;if(!motion.matches){el.style.removeProperty("--offset");return}const rect=el.getBoundingClientRect();const progress=Math.max(0,Math.min(1,(innerHeight-rect.top)/(innerHeight+rect.height)));el.style.setProperty("--offset",60-120*progress+"px")}
    function update(){if(!frame)frame=requestAnimationFrame(draw)}
    function configure(){window.removeEventListener("scroll",update);if(motion.matches)window.addEventListener("scroll",update,{passive:true});update()}
    configure();motion.addEventListener("change",configure);window.addEventListener("resize",update);
    return ()=>{cancelAnimationFrame(frame);motion.removeEventListener("change",configure);window.removeEventListener("resize",update);window.removeEventListener("scroll",update)}
  },[]);
  return <section ref={section} className="mission"><div className="moving"><Image src="/media/hero.png" fill sizes="100vw" alt=""/></div><div className="missionText"><h2>Our Mission</h2><p>Deliver reliable sound and entertainment that enhance every gathering.</p><h2>Our Vision</h2><p>Become a trusted event entertainment partner across the Coast.</p></div></section>
}
const gallery=[["Events","corporate"],["Corporate events","corporate"],["DJ services","hero"],["Wedding receptions","hero"],["Professional sound","about"],["Private parties","hero"],["Dinners","corporate"],["Sound equipment","truck-gallery.jpg"],["Event lighting","hero"]];
export function Gallery(){
  const dialog=useRef<HTMLDialogElement>(null);
  const [index,setIndex]=useState(0);
  const step=(n:number)=>setIndex(i=>(i+n+gallery.length)%gallery.length);
  return <section id="gallery" className="pad"><h2>Gallery</h2><div className="grid wrap">{gallery.map(([label,file],i)=><button key={label} onClick={()=>{setIndex(i);dialog.current?.showModal()}} aria-label={"Enlarge "+label}><Photo file={file} label=""/><span>{label}</span></button>)}</div>
  <dialog aria-label="Event photograph" ref={dialog} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} onKeyDown={e=>{if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)}}><div className="viewer"><button className="close" onClick={()=>dialog.current?.close()}>Close ×</button>{/* The full photograph retains its original aspect ratio. */}<Image width={1200} height={800} sizes="90vw" src={mediaPath(gallery[index][1])} alt={gallery[index][0]}/><div><button onClick={()=>step(-1)} aria-label="Previous photo">‹</button><span aria-live="polite">{gallery[index][0]}</span><button onClick={()=>step(1)} aria-label="Next photo">›</button></div></div></dialog></section>
}
