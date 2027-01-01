import Link from "next/link";
import { ArrowUpRight, Globe, ImageIcon, PenTool, Printer, Share2, Shirt } from "lucide-react";
import "./site-footer.css";

const services = [
  { label: "Brand identity", Icon: PenTool },
  { label: "Posters & campaigns", Icon: ImageIcon },
  { label: "Social media", Icon: Share2 },
  { label: "Print & marketing", Icon: Printer },
  { label: "Web design", Icon: Globe },
  { label: "Clothing graphics", Icon: Shirt },
];

export default function SiteFooter() {
  return <footer className="of">
    <section className="of-hero">
      <h2>Unlock your brand&apos;s potential:<br/><span>let&apos;s make something.</span></h2>
      <p>Have a project, collaboration or creative idea? Tell me a little about it.</p>
      <Link className="of-cta" href="/contact">Start your project <ArrowUpRight size={18}/></Link>
    </section>
    <div className="of-strip">
      <div className="of-track">
        {[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1 || undefined}>
          {services.map(({ label, Icon }) => <li key={label}><Icon size={22} aria-hidden/>{label}</li>)}
        </ul>)}
      </div>
    </div>
    <section className="of-card">
      <h3>Explore more from BLOOM Creatives</h3>
      <p>Check starting prices or open an editable Canva template from the store.</p>
      <div>
        <Link href="/pricing">View pricing <ArrowUpRight size={16}/></Link>
        <Link href="/store">Browse the store <ArrowUpRight size={16}/></Link>
      </div>
    </section>
    <div className="of-bottom">
      <span>© {new Date().getFullYear()} BLOOM CREATIVES</span>
      <span><a href="https://www.behance.net/chenithakodithu" target="_blank" rel="noreferrer">Behance</a><a href="https://www.upwork.com/freelancers/~0109ab4d61d2de81b0" target="_blank" rel="noreferrer">Upwork</a><a href="https://www.fiverr.com/s/qbjaReV" target="_blank" rel="noreferrer">Fiverr</a></span>
    </div>
  </footer>;
}
