import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const prices = [
  { name: "Logo Design", detail: "A distinctive logo for your brand.", lkr: "LKR 3,000+", usd: "USD $10+" },
  { name: "Social Media Story", detail: "A designed story visual for your social platforms.", lkr: "LKR 1,500", usd: "USD $5" },
  { name: "Flyer Design", detail: "A clean and engaging promotional flyer.", lkr: "LKR 1,000", usd: "USD $4" },
  { name: "Poster Design", detail: "A creative poster for your event, campaign or idea.", lkr: "LKR 1,000", usd: "USD $4" },
  { name: "YouTube Thumbnail", detail: "A bold thumbnail designed to earn attention.", lkr: "LKR 2,500+", usd: "USD $8+" },
  { name: "Banner Design", detail: "A visual banner for digital or print use.", lkr: "LKR 1,500+", usd: "USD $5+" },
  { name: "CV Design", detail: "A polished, professional CV layout.", lkr: "LKR 1,000+", usd: "USD $4+" },
  { name: "Business Card (2 Sides)", detail: "A coordinated two-sided business card design.", lkr: "LKR 2,500+", usd: "USD $8+" },
  { name: "Clothing Brand Design", detail: "Visual direction and design for a clothing brand.", lkr: "LKR 10,000+", usd: "USD $33+" },
  { name: "Website Design", detail: "A modern website design shaped around your goals.", lkr: "LKR 9,000+", usd: "USD $30+" }
];

export const metadata = { title: "Design Services & Pricing", description: "Explore starting prices for BLOOM CREATIVES design services in LKR and USD." };

export default function PricingPage() {
  return <main className="inner-page">
    <SiteHeader/>
    <section className="section-wrap pricing-page">
      <p className="eyebrow">CLEAR STARTING POINTS. THOUGHTFUL DESIGN.</p>
      <h1>Good design<br/><span>has value.</span></h1>
      <p className="page-lead">Explore starting prices for selected creative services. Every project is different, so the final quote is confirmed after understanding your scope and requirements.</p>
      <div className="price-grid">
        {prices.map((price, index) => <article className="price-card" key={price.name}>
          <span className="price-index">{String(index + 1).padStart(2, "0")}</span>
          <h2>{price.name}</h2>
          <p>{price.detail}</p>
          <div className="price-values"><strong>{price.lkr}</strong><span>{price.usd}</span></div>
          <Link href={`/contact?service=${encodeURIComponent(price.name)}`} aria-label={`Enquire about ${price.name}`}>ENQUIRE <ArrowUpRight size={15}/></Link>
        </article>)}
      </div>
      <p className="price-note">USD amounts are approximate reference prices. Final quotations may vary according to project scope, complexity and the applicable exchange rate. Additional requirements may affect the final price.</p>
      <div className="pricing-help"><div><p className="eyebrow">NEED SOMETHING CUSTOM?</p><h2>Let&apos;s discuss<br/><span>your project.</span></h2></div><Link className="footer-cta" href="/contact">REQUEST A QUOTE <ArrowUpRight size={18}/></Link></div>
    </section>
    <SiteFooter/>
  </main>;
}
