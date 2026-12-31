import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const services = [
  { no: "01", title: "Brand identity & logo design", text: "Build a recognisable visual identity with logo design and a considered direction for your brand.", includes: "Logo design · Brand visuals · Identity direction" },
  { no: "02", title: "Posters & campaign visuals", text: "Create expressive visuals for events, music, promotions and campaigns that deserve to be noticed.", includes: "Posters · Event artwork · Campaign graphics" },
  { no: "03", title: "Social media design", text: "Keep your social presence consistent with clear, engaging visuals made for your platforms.", includes: "Stories · Posts · Social media graphics" },
  { no: "04", title: "Print & marketing design", text: "Communicate your message with polished layouts for both everyday and promotional use.", includes: "Flyers · Banners · Business cards · CVs" },
  { no: "05", title: "Web design & digital experiences", text: "Plan modern, responsive digital experiences with a focus on clarity, usability and visual detail.", includes: "Website layouts · UI design · Digital visuals" },
  { no: "06", title: "Clothing & merchandise graphics", text: "Give apparel and merchandise a distinct look through original graphics and visual direction.", includes: "Apparel graphics · Clothing brand visuals" }
];

export const metadata = { title: "Creative Design Services", description: "Explore BLOOM CREATIVES services including brand identity, posters, social media, print, website and clothing design." };

export default function ServicesPage() {
  return <main className="inner-page">
    <SiteHeader/>
    <section className="section-wrap service-page">
      <p className="eyebrow">WHAT BLOOM CAN CREATE WITH YOU</p>
      <h1>Thoughtful work.<br/><span>Made with purpose.</span></h1>
      <p className="page-lead">From the first idea to the final visual, every project is shaped with care, clarity and attention to detail. Explore the creative services available for your next idea.</p>
      <div className="service-catalog">
        {services.map(service => <article className="service-entry" key={service.no}>
          <span>{service.no}</span>
          <div><h2>{service.title}</h2><p>{service.text}</p><small>{service.includes}</small></div>
          <ArrowUpRight size={19} aria-hidden="true"/>
        </article>)}
      </div>
      <div className="service-bottom">
        <div><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let&apos;s shape<br/>your next idea.</h2></div>
        <div className="service-actions"><Link className="footer-cta" href="/pricing">EXPLORE PRICING <ArrowUpRight size={18}/></Link><Link className="text-link" href="/contact">TELL ME ABOUT YOUR PROJECT <ArrowUpRight size={16}/></Link></div>
      </div>
    </section>
    <SiteFooter/>
  </main>;
}
