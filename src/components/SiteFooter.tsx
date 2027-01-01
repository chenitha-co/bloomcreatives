import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import "./site-footer.css";

const EMAIL = "bloom.creativesss@gmail.com";

const pages = [
  ["/", "Home"], ["/about", "About us"], ["/services", "Services"], ["/gallery", "Cases"],
  ["/pricing", "Pricing"], ["/store", "Store"], ["/feedback", "Feedback"], ["/contact", "Contact"],
];

const socials = [
  ["Behance", "https://www.behance.net/chenithakodithu"],
  ["Instagram", "https://www.instagram.com/bloom.creativesss/"],
  ["Upwork", "https://www.upwork.com/freelancers/~0109ab4d61d2de81b0"],
  ["Fiverr", "https://www.fiverr.com/s/qbjaReV"],
];

export default function SiteFooter() {
  return <footer className="of">
    <div className="of-grid">
      <section className="of-tile of-talk">
        <h2>Have an idea?<br/>Let&apos;s talk.</h2>
        <Link className="of-cta" href="/contact">Start a project <ArrowUpRight size={18}/></Link>
        <a className="of-email" href={`mailto:${EMAIL}`}><Mail size={16}/>{EMAIL}</a>
      </section>

      <nav className="of-tile of-pages" aria-label="Footer">
        <h3>Explore</h3>
        <ul>{pages.map(([href, label], i) => <li key={href}>
          <Link href={href}><small>{String(i + 1).padStart(2, "0")}</small>{label}<ArrowUpRight size={18}/></Link>
        </li>)}</ul>
      </nav>

      <nav className="of-social" aria-label="Social profiles">
        {socials.map(([name, href]) => <a key={name} className="of-tile" href={href} target="_blank" rel="noreferrer">{name}<ArrowUpRight size={18}/></a>)}
      </nav>
    </div>
    <div className="of-bottom"><span>© {new Date().getFullYear()} BLOOM CREATIVES</span><span>Sri Lanka</span></div>
  </footer>;
}
