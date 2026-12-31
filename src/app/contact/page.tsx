import { ArrowUpRight, Camera, Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import SiteFooter from "@/components/SiteFooter";

export const metadata = { title: "Contact & Project Enquiries", description: "Start a project with BLOOM CREATIVES. Send an enquiry for graphic design, brand identity or digital experiences." };

export default function ContactPage() {
  return <main className="inner-page ot">
    <PageHero kicker="HAVE A PROJECT, COLLABORATION OR CREATIVE IDEA?" title={<>Let&apos;s make<br/><span>something.</span></>} lead="Tell me a little about what you have in mind. Whether it’s a new identity, a visual project or a digital experience, I’d love to hear about it."/>
    <section className="section-wrap contact-page">
      <div className="contact-layout">
        <ContactForm/>
        <aside className="contact-aside"><p className="eyebrow">PREFER EMAIL?</p><h2>Let&apos;s keep<br/><span>in touch.</span></h2><a href="mailto:bloom.creativesss@gmail.com"><Mail size={17}/> bloom.creativesss@gmail.com <ArrowUpRight size={15}/></a><a href="https://www.instagram.com/bloom.creativesss/" target="_blank" rel="noreferrer"><Camera size={17}/> @bloom.creativesss <ArrowUpRight size={15}/></a><p>For project enquiries, include the service you are interested in and any deadline you have in mind.</p></aside>
      </div>
    </section>
    <SiteFooter/>
  </main>;
}
