import Image from "next/image";
import Link from "next/link";
import { FaBehance, FaInstagram, FaUpwork } from "react-icons/fa6";
import { SiFiverr } from "react-icons/si";
import { Mail } from "lucide-react";
import "./site-footer.css";

const EMAIL = "bloom.creativesss@gmail.com";

const columns = [
  ["Studio", [["/", "Home"], ["/about", "About us"], ["/services", "Services"], ["/gallery", "Cases"]]],
  ["Resources", [["/pricing", "Pricing"], ["/store", "Store"]]],
  ["Connect", [["/feedback", "Feedback"], ["/contact", "Contact"]]],
] as const;

const socials = [
  ["Behance", "https://www.behance.net/chenithakodithu", FaBehance],
  ["Instagram", "https://www.instagram.com/bloom.creativesss/", FaInstagram],
  ["Upwork", "https://www.upwork.com/freelancers/~0109ab4d61d2de81b0", FaUpwork],
  ["Fiverr", "https://www.fiverr.com/s/qbjaReV", SiFiverr],
  ["Email", `mailto:${EMAIL}`, Mail],
] as const;

export default function SiteFooter() {
  return <footer className="of">
    <div className="of-top">
      <div className="of-brand">
        <strong><Image src="/assets/Bloom%20White%20Symbol%20Removebg.png" alt="" width={34} height={34}/>Bloom</strong>
        <p>Graphic design, visual identity and digital experiences that help brands stand out.</p>
        <div className="of-social">
          {socials.map(([name, href, Icon]) => <a key={name} href={href} aria-label={name} title={name} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}><Icon size={20} aria-hidden/></a>)}
        </div>
      </div>
      {columns.map(([title, links]) => <nav key={title} aria-label={title}>
        <h3>{title}</h3>
        {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>)}
    </div>
    <p className="of-copy">© {new Date().getFullYear()} BLOOM CREATIVES</p>

    <div className="of-scene" aria-hidden="true">
      <b>bloom</b>
      <svg viewBox="0 0 1200 260" preserveAspectRatio="none">
        <defs>
          <linearGradient id="of-far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6679fa"/><stop offset="1" stopColor="#31108a"/></linearGradient>
          <linearGradient id="of-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5c22f5"/><stop offset="1" stopColor="#1d0a58"/></linearGradient>
          <linearGradient id="of-near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4612c9"/><stop offset="1" stopColor="#07060b"/></linearGradient>
        </defs>
        <path fill="url(#of-far)" d="M0 95C120 45 230 55 350 100S600 120 760 70 1040 25 1200 80V260H0Z"/>
        <path fill="url(#of-mid)" d="M0 110C150 105 260 170 420 145S640 70 820 110s250 55 380 25V260H0Z"/>
        <path fill="url(#of-near)" d="M0 200C160 145 330 160 500 200s370 30 700-45V260H0Z"/>
      </svg>
    </div>
  </footer>;
}
