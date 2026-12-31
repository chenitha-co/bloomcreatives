import { ArrowUpRight, Camera, Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata = { title: "Contact & Project Enquiries", description: "Start a project with BLOOM CREATIVES. Send an enquiry for graphic design, brand identity or digital experiences." };

export default function ContactPage() {
  return <main className="inner-page">
    <SiteHeader/>
    <section className="section-wrap contact-page">
      <p className="eyebrow">HAVE A PROJECT, COLLABORATION OR CREATIVE IDEA?</p>
      <h1>Let&apos;s make<br/><span>something.</span></h1>
      <p className="page-lead">Tell me a little about what you have in mind. Whether it&apos;s a new identity, a visual project or a digital experience, I&apos;d love to hear about it.</p>
      <div className="contact-layout">
        <ContactForm/>
        <aside className="contact-aside"><p className="eyebrow">PREFER EMAIL?</p><h2>Let&apos;s keep<br/><span>in touch.</span></h2><a href="mailto:bloom.creativesss@gmail.com"><Mail size={17}/> bloom.creativesss@gmail.com <ArrowUpRight size={15}/></a><a href="https://www.instagram.com/bloom.creativess/" target="_blank" rel="noreferrer"><Camera size={17}/> @bloom.creativess <ArrowUpRight size={15}/></a><p>For project enquiries, include the service you are interested in and any deadline you have in mind.</p></aside>
      </div>
    </section>
    <SiteFooter/>
  </main>;
}
