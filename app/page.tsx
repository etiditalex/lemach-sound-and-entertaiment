import Image from "next/image";
import { Navigation, Services, Gallery, Mission } from "./sections";

import { contact } from "./contact";

export default function Home() {
  const business = {"@context":"https://schema.org","@type":"Organization",name:"Lemach Sounds and Entertainment",telephone:"+254721929446",areaServed:"Coastal Kenya"};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(business)}}/>
    <a className="skip" href="#about">Skip to content</a>
    <main>
      <section className="hero" id="home"><div className="moving"><Image src="/media/hero.png" alt="" fill priority sizes="100vw"/></div><Navigation/><div className="heroCopy"><h1>LEMACH SOUNDS</h1><p>Your Events and Entertainment Partner</p></div></section>
      <section id="about" className="pad"><h2>Who We Are</h2><div className="wrap split"><Image src="/media/about.png" width={590} height={394} alt="Lemach Sounds and Entertainment sound truck with its side panels open"/><div className="copy"><p>Lemach Sounds and Entertainment is a professional sound and entertainment service based in coastal Kenya. We bring dependable audio solutions to corporate events, weddings, private celebrations and other special occasions. Our aim is to create memorable experiences with quality equipment, thoughtful music selection and reliable technical support.</p><p>Our approach focuses on your needs and the quality of every event. From setup to the final track, our team works with attention to detail to ensure a smooth experience. We offer professional sound systems, DJ services and sound technicians to support your event from start to finish.</p><a className="cta" href="#services" aria-label="Read more about Lemach services">Read more</a></div></div></section>
      <Services/><Mission/>
      <section id="team"><h2>Message from Team Leader</h2><div className="team"><div className="wrap split"><div className="portrait" aria-hidden="true">Team leader</div><blockquote><p>“Welcome to Lemach Sounds and Entertainment. Every event deserves clear sound and memorable moments. Our commitment is to deliver professional sound systems, reliable technical support and entertainment that fits the occasion.</p><p>We take time to understand each client’s needs and prepare for the day with care and attention. From intimate gatherings to corporate functions and celebrations, our goal is to help create a smooth and enjoyable experience for everyone involved.</p><p>We look forward to being part of your next event.”</p></blockquote></div></div></section>
      <Gallery/>
      <section className="contact" id="contact"><h2>Get in Touch</h2><p>Coastal Kenya</p><p><a href={contact.tel}>0721 929 446</a></p><a className="cta" href={contact.quote}>Request a quotation</a><p><a href={contact.whatsapp}>Chat on WhatsApp</a></p></section>
      <iframe className="map" title="Google Maps showing the Kenyan coast service area" src="https://maps.google.com/maps?q=Kenyan%20coast&t=m&z=7&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
    </main><footer><div className="wrap"><span>© Copyright 2026. Lemach Sounds and Entertainment. All rights reserved.</span><a href="#contact">Contact us</a></div></footer>
  </>
}

