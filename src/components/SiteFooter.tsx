import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./site-footer.css";

const LOGO = "/assets/Bloom%20White%20Symbol%20Removebg.png";
const EMAIL = "bloom.creativesss@gmail.com";

const columns = [
  ["Services", [["/services", "What we offer"], ["/gallery", "Case studies"], ["/pricing", "Pricing"], ["/store", "Templates"]]],
  ["Company", [["/", "Home"], ["/about", "About"], ["/feedback", "Testimonials"], ["/contact", "Contact"]]],
] as const;

const socials = [
  ["Bē", "Behance", "https://www.behance.net/chenithakodithu"],
  ["Up", "Upwork", "https://www.upwork.com/freelancers/~0109ab4d61d2de81b0"],
  ["fi", "Fiverr", "https://www.fiverr.com/s/qbjaReV"],
];

export default function SiteFooter() {
  return <footer className="of">
    <section className="of-hero">
      <span className="of-badge">Let&apos;s create together</span>
      <h2>Built for <em>brands</em><br/>that mean <em>business.</em></h2>
      <p>Have a project, collaboration or creative idea? Tell me a little about it.</p>
      <Link className="of-cta" href="/contact">Get a quote <ArrowUpRight size={18}/></Link>
    </section>

    <div className="of-main">
      <div className="of-cols">
        <div className="of-brand">
          <strong><Image src={LOGO} alt="" width={34} height={34}/>Bloom</strong>
          <p>Your creative design partner.</p>
          <div className="of-social">
            {socials.map(([mark, name, href]) => <a key={name} href={href} aria-label={name} target="_blank" rel="noreferrer">{mark}</a>)}
          </div>
        </div>
        {columns.map(([title, links]) => <nav key={title} aria-label={title}>
          <h3>{title}</h3>
          {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>)}
        <div className="of-mail">
          <h3>Get in touch</h3>
          <a className="of-field" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a className="of-send" href={`mailto:${EMAIL}`}>Send an email</a>
        </div>
      </div>

      <div className="of-word" aria-hidden="true">
        <span><Image src={LOGO} alt="" width={200} height={200}/></span>
        <b>Bloom</b>
      </div>
      <div className="of-bottom">© {new Date().getFullYear()} BLOOM CREATIVES</div>
    </div>
  </footer>;
}
