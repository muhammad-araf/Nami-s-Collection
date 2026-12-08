"use client";

import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function ContactClient() {
  return (
    <main>
      <section className="page-banner"><p className="eyebrow">WE'D LOVE TO HEAR FROM YOU</p><h1>Get in Touch</h1></section>
      <section className="contact-section"><div className="contact-info"><h2>Visit or contact us</h2><p><MapPin /> 24 Fashion Avenue, Gulberg III, Lahore</p><p><Phone /> +92 300 1234567</p><p><Mail /> hello@namiscollection.com</p></div><form className="contact-form" onSubmit={e => { e.preventDefault(); alert("Thank you! Your message has been received."); }}><label>Name<input required /></label><label>Email<input type="email" required /></label><label>Message<textarea rows="5" required /></label><button className="button primary" type="submit">Send Message <Send size={16} /></button></form></section>
    </main>
  );
}
